-- EduLingua: KIỂM TRA SAU nâng cấp 0016 + 0017 – CHỈ ĐỌC. Chạy ngay sau nang-cap-0016-0017.sql (và kiem-tra-du-lieu-0016-0017.sql).
-- Mọi dòng phải có ket_qua = 'DAT'. Chạy lúc vắng người dùng, NGAY sau khi nâng cấp: bản v0.12.1 vẫn chạy trong lúc này, nếu học
-- sinh làm bài thì câu sai mới/sai lại (updated_at sau giờ nâng cấp) có thể làm 3 kiểm tra synced_wrong_count / đã khắc phục /
-- chưa khắc phục báo KHONG DAT – đó là hành vi đồng bộ đã thiết kế, không phải lỗi migration: xem các dòng có updated_at sau giờ
-- nâng cấp trước khi kết luận. Nếu báo "permission denied", tài khoản đang chạy không đọc được bảng – kiểm tra này không dùng được.
with me as (select * from public.mistake_entries)
select 'So migration = 18, cuoi la 0017_review_legacy' as kiem_tra,
  case when (select count(*) from drizzle.__drizzle_migrations) = 18 and (select max(created_at) from drizzle.__drizzle_migrations) = 1798381195204 then 'DAT' else 'KHONG DAT' end as ket_qua,
  (select count(*)::text from drizzle.__drizzle_migrations) as chi_tiet
union all select 'Bang review_events thuoc edulingua_app, 0 dong',
  case when (select pg_get_userbyid(relowner) from pg_class where oid = 'public.review_events'::regclass) = 'edulingua_app' and (select count(*) from public.review_events) = 0 then 'DAT' else 'KHONG DAT' end,
  (select count(*)::text from public.review_events)
union all select 'Moi cau sai co truoc nang cap duoc danh dau LEGACY',
  case when (select count(*) from me where review_origin <> 'LEGACY') = 0 then 'DAT' else 'KIEM TRA (co cau sai moi sau nang cap?)' end,
  (select count(*) filter (where review_origin = 'LEGACY') || '/' || count(*) from me)
union all select 'synced_wrong_count = wrong_count (cau LEGACY)',
  case when (select count(*) from me where review_origin = 'LEGACY' and synced_wrong_count <> wrong_count) = 0 then 'DAT' else 'KHONG DAT' end,
  (select count(*)::text from me where review_origin = 'LEGACY' and synced_wrong_count <> wrong_count)
union all select 'Cau da khac phuc: khong tu vao lich on (review_enrolled_at rong)',
  case when (select count(*) from me where review_origin = 'LEGACY' and resolved and review_enrolled_at is not null) = 0 then 'DAT' else 'KHONG DAT' end,
  (select count(*) filter (where resolved) || ' cau da khac phuc' from me where review_origin = 'LEGACY')
union all select 'Cau chua khac phuc: vao lich tu lan sai gan nhat',
  case when (select count(*) from me where review_origin = 'LEGACY' and not resolved and (review_enrolled_at is distinct from updated_at or next_review_at is distinct from updated_at)) = 0 then 'DAT' else 'KHONG DAT' end,
  (select count(*) filter (where not resolved) || ' cau chua khac phuc' from me where review_origin = 'LEGACY')
union all select 'Moc on ban dau = 0, chua ghi nho',
  case when (select count(*) from me where review_origin = 'LEGACY' and (review_stage <> 0 or mastered_at is not null or review_count <> 0)) = 0 then 'DAT' else 'KHONG DAT' end,
  ''
union all select 'Quyen tam thoi da thu hoi (tai khoan dang chay khong SET ROLE edulingua_app)',
  case when not pg_has_role(current_user, 'edulingua_app', 'SET') then 'DAT' else 'KHONG DAT' end,
  '';
