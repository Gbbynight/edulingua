import { cache } from "react";
import { randomBytes } from "node:crypto";
import { and, asc, count, desc, eq, gt, inArray, sql } from "drizzle-orm";
import type { z } from "zod";
import type { DB } from "../db/client";
import { assignments, classes, classMembers, lessons, users } from "../db/schema";
import { ApiError } from "../http";
import { generateJoinCode } from "@/lib/learning";
import type { createAssignmentSchema, createClassSchema } from "@/lib/validation";
import { audit } from "./audit";

export async function createClass(db: DB, teacherId: string, input: z.infer<typeof createClassSchema>) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const joinCode = generateJoinCode(randomBytes(8));
    try {
      const [row] = await db
        .insert(classes)
        .values({ ...input, joinCode, teacherId })
        .returning();
      await audit(db, { actorId: teacherId, action: "class.create", subject: row.id });
      return row;
    } catch (e) {
      if (String((e as { code?: string }).code ?? (e as { cause?: { code?: string } }).cause?.code) !== "23505") throw e;
    }
  }
  throw new ApiError(500, "JOIN_CODE", "Không tạo được mã lớp, vui lòng thử lại.");
}

export async function listTeacherClasses(db: DB, teacherId: string) {
  const rows = await db
    .select({
      id: classes.id,
      name: classes.name,
      grade: classes.grade,
      type: classes.type,
      schoolYear: classes.schoolYear,
      joinCode: classes.joinCode,
      memberCount: sql<number>`(select count(*)::int from ${classMembers} cm where cm.class_id = "classes"."id")`,
      openAssignments: sql<number>`(select count(*)::int from ${assignments} a where a.class_id = "classes"."id" and a.due_at > now())`,
    })
    .from(classes)
    .where(and(eq(classes.teacherId, teacherId), eq(classes.archived, false)))
    .orderBy(asc(classes.grade), asc(classes.name));
  return rows;
}

/**
 * Lấy lớp trong phạm vi giáo viên. Lớp không tồn tại HOẶC thuộc giáo viên khác
 * đều trả 404 để không làm lộ thông tin lớp của người khác.
 */
/**
 * Lớp của giáo viên (404 nếu không phải lớp mình). 3 truy vấn chạy song song (1 lượt đi–về);
 * dữ liệu chỉ được trả về SAU khi đã xác nhận quyền sở hữu lớp. Dùng chung trong một lượt tải trang (React cache).
 */
export const getTeacherClass = cache(async function getTeacherClass(db: DB, teacherId: string, classId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(classId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy lớp.");
  const [[cls], members, tasks] = await Promise.all([
    db
      .select()
      .from(classes)
      .where(and(eq(classes.id, classId), eq(classes.teacherId, teacherId)))
      .limit(1),
    db
      .select({ id: users.id, fullName: users.fullName, email: users.email, grade: users.grade, level: users.level, joinedAt: classMembers.joinedAt })
      .from(classMembers)
      .innerJoin(users, eq(users.id, classMembers.studentId))
      .where(eq(classMembers.classId, classId))
      .orderBy(asc(users.fullName)),
    db.select().from(assignments).where(eq(assignments.classId, classId)).orderBy(desc(assignments.dueAt)),
  ]);
  if (!cls) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy lớp.");

  return { cls, members, assignments: tasks };
});

export async function joinClassByCode(db: DB, studentId: string, code: string) {
  const [cls] = await db
    .select({ id: classes.id, name: classes.name, archived: classes.archived })
    .from(classes)
    .where(eq(classes.joinCode, code.toUpperCase()))
    .limit(1);
  if (!cls || cls.archived) throw new ApiError(404, "CLASS_NOT_FOUND", "Mã lớp không đúng hoặc lớp đã đóng.", { code: "Mã lớp không đúng" });
  await db.insert(classMembers).values({ classId: cls.id, studentId }).onConflictDoNothing();
  await audit(db, { actorId: studentId, action: "class.join", subject: cls.id });
  return { classId: cls.id, className: cls.name };
}

export async function createAssignment(db: DB, teacherId: string, classId: string, input: z.infer<typeof createAssignmentSchema>) {
  await getTeacherClass(db, teacherId, classId); // kiểm tra phạm vi lớp
  if (input.module === "LESSONS") {
    // Chỉ giao bài học ĐÃ XUẤT BẢN của chính giáo viên
    const ok = input.resourceRef && /^[0-9a-f-]{36}$/i.test(input.resourceRef)
      ? (await db.select({ id: lessons.id }).from(lessons).where(and(eq(lessons.id, input.resourceRef), eq(lessons.createdBy, teacherId), eq(lessons.status, "PUBLISHED"))).limit(1)).length > 0
      : false;
    if (!ok) throw new ApiError(422, "VALIDATION", "Hãy chọn một bài học đã xuất bản của thầy cô.", { resourceRef: "Chọn bài học đã xuất bản" });
  }
  const [row] = await db
    .insert(assignments)
    .values({
      classId,
      createdBy: teacherId,
      title: input.title,
      instructions: input.instructions || null,
      module: input.module,
      resourceRef: input.resourceRef || null,
      dueAt: input.dueAt,
    })
    .returning();
  await audit(db, { actorId: teacherId, action: "assignment.create", subject: row.id, meta: { classId } });
  return row;
}

export async function listStudentClasses(db: DB, studentId: string) {
  return db
    .select({ id: classes.id, name: classes.name, grade: classes.grade, type: classes.type, teacherName: users.fullName })
    .from(classMembers)
    .innerJoin(classes, eq(classes.id, classMembers.classId))
    .innerJoin(users, eq(users.id, classes.teacherId))
    .where(and(eq(classMembers.studentId, studentId), eq(classes.archived, false)))
    .orderBy(asc(classes.name));
}

export async function listStudentAssignments(db: DB, studentId: string, opts: { upcomingOnly?: boolean; limit?: number } = {}) {
  const classIds = (
    await db.select({ id: classMembers.classId }).from(classMembers).where(eq(classMembers.studentId, studentId))
  ).map((r) => r.id);
  if (classIds.length === 0) return [];
  const conds = [inArray(assignments.classId, classIds)];
  if (opts.upcomingOnly) conds.push(gt(assignments.dueAt, new Date()));
  return db
    .select({
      id: assignments.id,
      title: assignments.title,
      module: assignments.module,
      resourceRef: assignments.resourceRef,
      instructions: assignments.instructions,
      dueAt: assignments.dueAt,
      className: classes.name,
      teacherName: users.fullName,
    })
    .from(assignments)
    .innerJoin(classes, eq(classes.id, assignments.classId))
    .innerJoin(users, eq(users.id, assignments.createdBy))
    .where(and(...conds))
    .orderBy(asc(assignments.dueAt))
    .limit(opts.limit ?? 20);
}

export async function teacherOverview(db: DB, teacherId: string) {
  const [row] = await db
    .select({
      classCount: count(classes.id),
    })
    .from(classes)
    .where(and(eq(classes.teacherId, teacherId), eq(classes.archived, false)));
  return { classCount: Number(row?.classCount ?? 0) };
}
