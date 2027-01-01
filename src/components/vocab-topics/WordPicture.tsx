/** Hình minh họa của từ (SVG nhỏ ở public/vocab). Nghĩa luôn có chữ đi kèm nên hình để trống mô tả. */
export function WordPicture({ image, size }: { image: string; size: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- SVG vài KB, không cần tối ưu ảnh
  return <img src={`/vocab/${image}.svg`} alt="" width={size} height={size} className="shrink-0" loading="lazy" />;
}
