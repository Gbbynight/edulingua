-- EduLingua: KIỂM TRA DỮ LIỆU TRƯỚC VÀ SAU nâng cấp 0016 + 0017 – CHỈ ĐỌC (không thay đổi gì).
-- Chạy trong Supabase → SQL Editor: (1) ngay TRƯỚC khi chạy nang-cap-0016-0017.sql, (2) ngay SAU. Chụp/lưu bảng kết quả.
-- Mỗi bảng: số dòng + "dấu vân tay" (md5 các dòng ở dạng JSON, BỎ RA các cột mới của 0016/0017).
-- Đúng khi: mọi bảng có số dòng và dấu vân tay GIỐNG HỆT giữa lần trước và lần sau (không mất, không sửa dữ liệu cũ),
-- trừ dòng "drizzle.__drizzle_migrations" (16 → 18) và bảng mới "review_events" (chỉ có sau, 0 dòng).
-- Nếu website có người dùng giữa hai lần chạy, bảng có hoạt động (sessions, audit_logs, …) có thể khác – chạy lúc vắng người.
set timezone = 'UTC';
with t as (
  select tb.table_schema s, tb.table_name n,
    case tb.table_name
      when 'exam_questions' then array['knowledge_group','knowledge_topic','knowledge_set_by','knowledge_set_at']
      when 'mistake_entries' then array['review_stage','next_review_at','last_reviewed_at','correct_streak','review_count','lapse_count','best_stage','mastered_at','review_enrolled_at','review_origin','synced_wrong_count','assisted_until']
      else array[]::text[] end as cot_moi
  from information_schema.tables tb
  where tb.table_schema in ('public', 'drizzle') and tb.table_type = 'BASE TABLE'
    and tb.table_name not in ('review_events', '__drizzle_migrations')
), r as (
  select s || '.' || n as bang, x
  from t, lateral query_to_xml(format(
    'select count(*) as n, md5(coalesce(string_agg(h, '''' order by h collate "C"), '''')) as h from (select md5((to_jsonb(x) - %L::text[])::text) as h from %I.%I x) q',
    cot_moi, s, n), false, true, '') x
)
select bang, (xpath('/row/n/text()', x))[1]::text::int as so_dong, (xpath('/row/h/text()', x))[1]::text as dau_van_tay
from r
union all
select 'drizzle.__drizzle_migrations', count(*)::int, 'cuối: ' || max(created_at)::text from drizzle.__drizzle_migrations
union all
select 'public.review_events (bảng mới)',
  (xpath('/row/n/text()', query_to_xml('select count(*) as n from public.review_events', false, true, '')))[1]::text::int,
  'có bảng'
where to_regclass('public.review_events') is not null
order by 1;
