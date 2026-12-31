/** Đường dẫn làm bài theo phân hệ của bài được giao (dùng chung trang chủ học sinh và lộ trình). */
export const MODULE_HREF: Record<string, (ref: string | null) => string> = {
  LESSONS: (ref) => (ref ? `/student/lessons/${ref}` : "/student/lessons"),
  HSG: (ref) => (ref ? `/student/hsg/${encodeURIComponent(ref)}` : "/student/hsg"),
  SPEAKING: (ref) => (ref ? `/student/speaking/${ref}` : "/student/speaking"),
  STORIES: () => "/student/stories",
  DICTIONARY: () => "/student/dictionary",
};
export function assignmentHref(module: string, ref: string | null): string {
  return (MODULE_HREF[module] ?? (() => "/student"))(ref);
}
