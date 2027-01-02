/**
 * Linh vật của web: chú cáo đeo ba lô, quàng khăn thổ cẩm, cầm la bàn (ảnh AI do chủ dự án cung cấp, 02/01/2027).
 * Chỉ để trang trí nên ẩn với trình đọc màn hình; thông tin đúng/sai, xong/chưa xong luôn có chữ riêng.
 * Kích thước đặt bằng chiều cao trong `className` (ví dụ h-20).
 */
export function Fox({ className = "h-20", sizes = "120px", lazy = false }: { className?: string; sizes?: string; lazy?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh đã nén sẵn hai cỡ
    <img
      src="/images/student/cao-420.webp"
      srcSet="/images/student/cao-200.webp 200w, /images/student/cao-420.webp 420w"
      sizes={sizes}
      width={420}
      height={453}
      alt=""
      loading={lazy ? "lazy" : undefined}
      className={`w-auto max-w-none ${className}`}
      data-mascot
    />
  );
}
