"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { useHydrated } from "@/lib/use-hydrated";

export function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErr, setFieldErr] = useState<Record<string, string>>({});
  const hydrated = useHydrated();
  const idRef = useRef<HTMLInputElement>(null);
  const pwRef = useRef<HTMLInputElement>(null);

  // Máy chậm: em có thể gõ trước khi JS tải xong. Giữ lại chữ đã gõ thay vì xóa trắng.
  useEffect(() => {
    if (idRef.current?.value) setIdentifier(idRef.current.value);
    if (pwRef.current?.value) setPassword(pwRef.current.value);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setFieldErr({});
    try {
      const r = await apiFetch<{ redirectTo: string }>("/api/v1/auth/login", { method: "POST", json: { identifier, password, next } });
      router.replace(r.redirectTo);
      router.refresh();
    } catch (err) {
      if (err instanceof ClientApiError) {
        setError(err.message);
        setFieldErr(err.details ?? {});
      } else setError("Có lỗi xảy ra, vui lòng thử lại.");
      setBusy(false);
    }
  }

  return (
    // method="post": nếu vì lý do nào đó trình duyệt tự gửi biểu mẫu, mật khẩu KHÔNG bị đưa lên thanh địa chỉ (GET ?password=…)
    <form onSubmit={submit} method="post" className="flex flex-col gap-4" noValidate>
      {error && (
        <p role="alert" className="rounded-xl border border-error/20 bg-error-container px-3 py-2 text-sm font-semibold text-on-error-container">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="identifier" className="label">Email hoặc Tên đăng nhập • Email / Username</label>
        <input ref={idRef} id="identifier" name="identifier" type="text" autoComplete="username" inputMode="email" required value={identifier}
          onChange={(e) => setIdentifier(e.target.value)} aria-invalid={Boolean(fieldErr.identifier)} className="field" placeholder="vd: minhanh@truong.edu.vn" />
        {fieldErr.identifier && <span className="text-xs text-error">{fieldErr.identifier}</span>}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="label">Mật khẩu • Password</label>
        <div className="relative">
          <input ref={pwRef} id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required value={password}
            onChange={(e) => setPassword(e.target.value)} aria-invalid={Boolean(fieldErr.password)} className="field pr-11" />
          <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-ink-muted hover:bg-slate-100" aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}>
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {fieldErr.password && <span className="text-xs text-error">{fieldErr.password}</span>}
        <span className="text-xs text-ink-muted">Quên mật khẩu? Liên hệ giáo viên chủ nhiệm hoặc quản trị viên nhà trường để được cấp lại.</span>
      </div>
      <button type="submit" disabled={busy || !hydrated} className="btn-primary w-full">
        <LogIn className="h-4 w-4" aria-hidden />
        {busy ? "Đang đăng nhập…" : "Đăng nhập vào Hành trình • Sign In"}
      </button>
      <p className="text-center text-xs text-ink-muted">Hệ thống tự nhận diện vai trò (Học sinh / Giáo viên / Quản trị) theo tài khoản.</p>
    </form>
  );
}
