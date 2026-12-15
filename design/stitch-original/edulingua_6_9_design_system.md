---
name: "EduLingua 6–9"
description: "Hệ thống thiết kế sáng, hiện đại và chuẩn mực sư phạm dành cho nền tảng Học Tiếng Anh & Ôn luyện Học sinh giỏi THCS (Lớp 6–9)."
---

## Overview

EduLingua 6–9 theo phong cách **Adventure Path — Modern EdTech + Gamification + Interactive Learning + 3D Illustration**, biến việc học tiếng Anh & ôn luyện HSG lớp 6–9 thành hành trình khám phá và chinh phục thử thách. Giao diện kết hợp dải màu cực quang (Aurora Navy `#1E1B4B` → Blue `#1D4ED8` → Teal `#0F766E`) ở khu vực dẫn dắt, nền trắng sáng thoáng đãng (`#F8FAFC`), hình minh họa 3D cách điệu (nhân vật học sinh THCS 11–15 tuổi & trợ lý AI) và màu nhận diện riêng cho 4 phân hệ.

Phân biệt phong cách theo đối tượng sử dụng:
- **Học sinh (11–15 tuổi):** Sinh động, nhiều hình minh họa 3D, thanh lộ trình, chuỗi ngày học (Streak), điểm XP và huy hiệu tạo động lực.
- **Giáo viên:** Chuyên nghiệp, rõ ràng, thuận tiện quản lý lớp và hiệu chỉnh điểm AI.
- **Quản trị viên:** Tối giản, khoa học, tập trung vào dữ liệu và phân quyền RBAC.

## Colors

Bảng màu ưu tiên xanh dương hiện đại (`#1D4ED8`), tím công nghệ (`#6D28D9`), xanh ngọc (`#0F766E`) cùng điểm nhấn cam (`#C2410C`), vàng (`#F59E0B`) và xanh lá (`#15803D`), bảo đảm độ tương phản WCAG AA (>= 4.5:1):

- **Primary (Aurora Blue `#1D4ED8` / Navy `#1E1B4B`):** Dùng cho điều hướng chính, nút hành động, phân hệ Ôn luyện HSG và thanh cực quang.
- **Secondary (Adventure Teal `#0F766E`):** Dùng cho tiến độ lộ trình, kết quả phát âm chuẩn và phân hệ Kho đọc truyện Phiêu lưu.
- **Tertiary (Quest Amber `#B45309` / `#F59E0B`):** Dùng cho điểm XP, chuỗi ngày học (Streak) và huy hiệu thành tích.
- **Module Accents:** Tím công nghệ (`#6D28D9`) cho Luyện nói AI; Cam năng động (`#C2410C`) cho Từ điển & Gia sư IPA.
- **Semantic Status:** `success`, `warning`, `error` chỉ mang ý nghĩa trạng thái, không dùng trang trí.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  info: "#0369A1"
  on-info: "#FFFFFF"
  info-container: "#E0F2FE"
  on-info-container: "#0C4A6E"
  light:
    primary: "#1D4ED8"
    on-primary: "#FFFFFF"
    primary-container: "#1E1B4B"
    on-primary-container: "#E0E7FF"
    secondary: "#0F766E"
    on-secondary: "#FFFFFF"
    secondary-container: "#CCFBF1"
    on-secondary-container: "#115E59"
    tertiary: "#B45309"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FEF3C7"
    on-tertiary-container: "#78350F"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#F8FAFC"
    surface-dim: "#E2E8F0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E8EEF5"
    surface-container-high: "#DCE5F0"
    surface-container-highest: "#CBD5E1"
    on-surface: "#0F172A"
    surface-variant: "#E1E7F0"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
    inverse-surface: "#1E293B"
    inverse-on-surface: "#F1F5F9"
    inverse-primary: "#B8C4FF"
  dark:
    primary: "#B8C4FF"
    on-primary: "#002584"
    primary-container: "#1E40AF"
    on-primary-container: "#DDE1FF"
    secondary: "#6BD8CB"
    on-secondary: "#003732"
    secondary-container: "#005049"
    on-secondary-container: "#B3FFF3"
    tertiary: "#FFBA46"
    on-tertiary: "#442C00"
    tertiary-container: "#614000"
    on-tertiary-container: "#FFDDB0"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0F172A"
    on-background: "#E2E8F0"
    surface: "#0F172A"
    surface-dim: "#0B1120"
    surface-bright: "#1E293B"
    surface-container-lowest: "#0B1120"
    surface-container-low: "#162032"
    surface-container: "#1E293B"
    surface-container-high: "#283548"
    surface-container-highest: "#334155"
    on-surface: "#E2E8F0"
    surface-variant: "#334155"
    on-surface-variant: "#CBD5E1"
    outline: "#94A3B8"
    outline-variant: "#334155"
    inverse-surface: "#E2E8F0"
    inverse-on-surface: "#1E293B"
    inverse-primary: "#3755C3"
```

## Typography

Hệ thống dùng bộ 3 Google Fonts tối ưu cho cả dấu tiếng Việt và nội dung tiếng Anh song ngữ:
- **Plus Jakarta Sans (`headline`):** Dùng cho tiêu đề trang, tiêu đề thẻ bài học và số liệu nổi bật.
- **Be Vietnam Pro (`body`):** Dùng cho toàn bộ văn bản giao diện tiếng Việt, câu hỏi trắc nghiệm, đoạn văn đọc hiểu và giải thích đáp án.
- **JetBrains Mono (`mono`):** Dùng cho phiên âm IPA (`/ˈstʌd.i/`), đồng hồ đếm ngược, điểm số phần trăm (`94%`) và mã lớp học.

Mọi kích thước lớn hơn `32px` đều có biến thể `-mobile` tương ứng. Số liệu thời gian và phần trăm luôn bật `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-lg:
    fontFamily: "JetBrains Mono"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Giao diện tuân theo **Fixed-Max-Width Grid** (`max-w-7xl` / `1280px`) trên máy tính với lưới 12 cột (`gap-6`), tự động thu gọn thành 2 cột trên máy tính bảng (`md:`) và 1 cột linh hoạt trên điện thoại (`390px`). Nhịp điệu khoảng cách dựa trên bội số `4px` / `8px`.

- Khoảng cách bên trong thành phần (`gutter-sm`, `gutter-md`) tách biệt rõ với khoảng cách giữa các khối nội dung (`gutter-lg`, `section`).
- Thanh điều hướng chính luôn cố định trên cùng (Desktop/Tablet) với 4 phân hệ học tập + bộ chọn Khối lớp (6–9) & Trình độ (A1–B2), chuyển thành thanh điều hướng đáy (Bottom Bar) trên Mobile.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hệ thống ưu tiên phân tầng bằng sắc độ bề mặt (**Tonal layers**) kết hợp viền mảnh độ tương phản thấp (`1px solid outline-variant`) thay vì đổ bóng nặng:
- Nền trang dùng `surface` (`#F8FAFC`).
- Thẻ nội dung chính dùng `surface-container-lowest` (`#FFFFFF`) kết hợp viền mảnh `outline-variant`.
- Khối phụ hoặc vùng nhấn nhẹ dùng `surface-container-low` (`#F1F5F9`).
- Chỉ dùng bóng đổ nhẹ cho thanh điều hướng nổi, popup tra từ điển và modal xác nhận. Không dùng hiệu ứng kính mờ (`backdrop-blur`) gây nặng máy trên thiết bị học sinh cấu hình thấp.

## Shapes

Ngôn ngữ hình khối thân thiện, gọn gàng, không quá sắc cạnh cũng không quá tròn trẻ con:
- Thẻ bài học và khung chứa chính dùng `lg` (`12px`–`16px`).
- Nút bấm, ô nhập liệu và thẻ từ vựng dùng `md` (`10px`–`12px`) hoặc `DEFAULT` (`8px`).
- Nhãn trình độ (`A1–A2`, `B1–B2 HSG`), trạng thái và thanh tiến độ dùng `full` (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  lg: 14px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Chuyển động nhanh, dứt khoát và có mục đích sư phạm (phản hồi khi bấm thu âm, lật Flashcard, chuyển bước trong quy trình Luyện nói 5 bước):
- Phản hồi trạng thái nút, hover thẻ: `100ms`–`150ms` (`ease-out`).
- Mở popup tra từ điển, chuyển tab phân hệ: `220ms` (`cubic-bezier(0.2, 0, 0, 1)`).
- Chỉ animate `transform`, `opacity` và màu sắc; tôn trọng `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Giọng điệu:** Thân thiện, khích lệ, rõ ràng và chuẩn mực sư phạm — không dùng từ ngữ sáo rỗng hay quá trẻ con. Ví dụ khi học sinh phát âm đạt 96%: *"Tuyệt vời! Bạn phát âm chuẩn 96% — chỉ cần nhấn nhẹ âm cuối /s/."*
- **Ngôn ngữ:** Tiếng Việt là ngôn ngữ giao diện chính cho mọi nút bấm, điều hướng và hướng dẫn. Nội dung học tiếng Anh (câu hỏi, từ vựng, truyện đọc) luôn kèm phiên âm IPA hoặc dịch nghĩa tiếng Việt khi cần hỗ trợ.
- **Nhãn hành động:** Bắt đầu bằng động từ cụ thể (*"Bắt đầu luyện nói"*, *"Làm đề thi thử"*, *"Lưu vào sổ tay"*, *"Chạm để nói"*), tránh dùng *"OK"* hay *"Gửi"*.
- **Trạng thái hệ thống:** Luôn có thông báo rõ ràng và hướng xử lý cho 6 trạng thái bắt buộc: Đang tải, Đang ghi âm, Mất mạng (tự động lưu nháp), Chờ AI chấm bài, AI gặp lỗi (chuyển hàng đợi Fallback), và Đã đồng bộ dữ liệu.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
