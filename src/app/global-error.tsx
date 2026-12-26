"use client";

/** Lỗi ở khung ngoài cùng (hiếm gặp). Không dùng CSS của trang vì khung có thể chưa tải được. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f3f5f0", color: "#1b2a4a" }}>
        <main style={{ maxWidth: 420, margin: "15vh auto", padding: 24, textAlign: "center" }} role="alert">
          <h1 style={{ fontSize: 24 }}>EduLingua chưa tải được</h1>
          <p style={{ fontSize: 16, lineHeight: 1.6 }}>Hệ thống đang gặp trục trặc. Tiến độ đã lưu không bị mất. Vui lòng thử lại sau ít phút.</p>
          <button type="button" onClick={reset} style={{ minHeight: 48, padding: "0 24px", border: 0, borderRadius: 16, background: "#e0823a", color: "#1b2a4a", fontSize: 16, fontWeight: 800, cursor: "pointer" }}>
            Thử lại
          </button>
        </main>
      </body>
    </html>
  );
}
