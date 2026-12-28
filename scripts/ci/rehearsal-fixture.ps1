# CI: dựng bản sao lưu + CSDL khôi phục thử MẪU (dữ liệu giả lập *@edulingua.local) giống tình huống thật trước v0.13:
# nguồn ở migration 0015, file số liệu kiểu cũ (công cụ 1.1), CSDL khôi phục locale C có dấu của công cụ.
# Sau đó chạy: edulingua-backup.ps1 -Mode RehearseMigration. Chỉ dùng PostgreSQL cục bộ.
param(
  [Parameter(Mandatory = $true)][string]$PgBin,
  [string]$Port = "5432",
  [string]$User = "postgres",
  [Parameter(Mandatory = $true)][string]$WorkDir
)
$ErrorActionPreference = "Stop"
if (-not $env:EDULINGUA_LOCAL_PGPASSWORD) { throw "Thiếu EDULINGUA_LOCAL_PGPASSWORD" }
$env:PGHOST = "127.0.0.1"; $env:PGPORT = $Port; $env:PGUSER = $User; $env:PGPASSWORD = $env:EDULINGUA_LOCAL_PGPASSWORD; $env:PGSSLMODE = "disable"; $env:PGCLIENTENCODING = "UTF8"
$ext = ""; if ($env:OS -eq "Windows_NT") { $ext = ".exe" }
$psql = Join-Path $PgBin "psql$ext"; $pgdump = Join-Path $PgBin "pg_dump$ext"; $pgrestore = Join-Path $PgBin "pg_restore$ext"
New-Item -ItemType Directory -Force -Path $WorkDir | Out-Null
function Run-Sql([string]$db, [string]$sql) {
  $f = Join-Path $WorkDir ("q-" + [Guid]::NewGuid().ToString("N") + ".sql")
  [IO.File]::WriteAllText($f, $sql, (New-Object System.Text.UTF8Encoding($false)))
  $out = & $psql -X -q -A -t -v ON_ERROR_STOP=1 -d $db -f $f
  if ($LASTEXITCODE -ne 0) { throw "psql lỗi ($db)" }
  Remove-Item $f
  return $out
}
$src = "edulingua_ci_source0015"; $rst = "edulingua_restore_test_ci"
Run-Sql "postgres" "drop database if exists $src with (force);" | Out-Null
Run-Sql "postgres" "drop database if exists $rst with (force);" | Out-Null
Run-Sql "postgres" "create database $src with template = template0 encoding = 'UTF8' lc_collate = 'C' lc_ctype = 'C';" | Out-Null
$env:MIGRATE_URL = "postgres://$($User):$([uri]::EscapeDataString($env:EDULINGUA_LOCAL_PGPASSWORD))@127.0.0.1:$Port/$src"
npx tsx scripts/ci/migrate-to.ts 16
if ($LASTEXITCODE -ne 0) { throw "migrate lỗi" }
$env:MIGRATE_URL = $null
# Dữ liệu giả lập: 3 học sinh, 1 đề 6 câu, câu sai đã/chưa khắc phục, từ điển có "nhà"
Run-Sql $src @'
insert into public.users (email, password_hash, full_name, role) values
  ('hs1@edulingua.local', 'x', 'Học sinh Một', 'STUDENT'), ('hs2@edulingua.local', 'x', 'Học sinh Hai', 'STUDENT'), ('hs3@edulingua.local', 'x', 'Học sinh Ba', 'STUDENT');
insert into public.exam_sets (code, title, grade, skills, difficulty, duration_minutes, planned_questions, status)
  values ('CI1', 'Đề mẫu', 9, '{reading}', 'HSG', 45, 6, 'PUBLISHED');
insert into public.exam_questions (exam_set_id, position, section, skill, type, prompt, answer, explanation_vi)
  select s.id, g, 'A', 'reading', (enum_range(null::question_type))[1], 'Câu ' || g, '{"a":1}', 'giải thích' from public.exam_sets s, generate_series(1, 6) g;
insert into public.mistake_entries (user_id, question_id, wrong_count, last_given, resolved, updated_at)
  select u.id, q.id, 1 + q.position % 3, 'sai', (q.position + length(u.email)) % 3 = 0, '2026-12-20 10:00+07'::timestamptz + (q.position || ' hours')::interval
  from public.users u, public.exam_questions q where q.position <= 5;
insert into public.dictionary_entries (headword, part_of_speech, ipa_uk, ipa_us, meaning_vi, grade) values
  ('house', 'noun', '/haʊs/', '/haʊs/', 'nhà', 6), ('easy', 'adjective', '/ˈiː.zi/', null, 'dễ', 6);
'@ | Out-Null
$dump = Join-Path $WorkDir "edulingua-ci-0015.dump"
& $pgdump --format=custom --no-owner --no-privileges --schema=public --schema=drizzle "--file=$dump" -d $src
if ($LASTEXITCODE -ne 0) { throw "pg_dump lỗi" }
$h = (Get-FileHash -Algorithm SHA256 -LiteralPath $dump).Hash.ToLower()
"$h  edulingua-ci-0015.dump" | Out-File -Encoding ascii -FilePath "$dump.sha256"
# File số liệu KIỂU CŨ (công cụ 1.1: x::text, không có cột Algo), tính trên nguồn locale C
$rows = Run-Sql $src @'
set timezone = 'UTC'; set datestyle = 'ISO, YMD'; set intervalstyle = 'postgres'; set extra_float_digits = 1; set bytea_output = 'hex';
select t.table_schema || '.' || t.table_name || chr(9) || (xpath('/row/n/text()', x))[1]::text || chr(9) || (xpath('/row/h/text()', x))[1]::text
from information_schema.tables t,
lateral query_to_xml(format('select count(*) as n, md5(coalesce(string_agg(r, ''|'' order by r collate "C"), '''')) as h from (select x::text as r from %I.%I x) s', t.table_schema, t.table_name), false, true, '') x
where t.table_schema in ('public', 'drizzle') and t.table_type = 'BASE TABLE' order by 1;
'@
$list = @(); foreach ($l in $rows) { if ($l) { $p = $l -split "`t"; $list += [pscustomobject]@{ Table = $p[0]; Rows = [int64]$p[1]; Md5 = $p[2] } } }
$list | Export-Csv -NoTypeInformation -Encoding UTF8 -Path ([IO.Path]::ChangeExtension($dump, ".counts.csv"))
[pscustomobject]@{ createdAt = (Get-Date).ToString("o"); appVersion = "ci"; sourceHost = "ci-nguon"; serverVersion = "17"; migrations = 16; lastMigration = "0015_hsg_explanation_detail" } | ConvertTo-Json | Out-File -Encoding utf8 -FilePath ([IO.Path]::ChangeExtension($dump, ".meta.json"))
Run-Sql "postgres" "create database $rst with template = template0 encoding = 'UTF8' lc_collate = 'C' lc_ctype = 'C'; comment on database $rst is 'EduLingua: CSDL khoi phuc thu - duoc phep xoa';" | Out-Null
$prev = $ErrorActionPreference; $ErrorActionPreference = "Continue"
$ro = @(& $pgrestore --no-owner --no-privileges -d $rst $dump 2>&1 | ForEach-Object { "$_" })
$code = $LASTEXITCODE; $ErrorActionPreference = $prev
# Lỗi vô hại duy nhất được phép: schema public đã có sẵn trong CSDL mới (giống công cụ chính)
$errs = @($ro | Where-Object { $_ -match 'error:' -and $_ -notmatch 'schema "public" already exists' -and $_ -notmatch 'errors ignored on restore: 1$' })
if ($errs.Count -or ($code -ne 0 -and -not ($ro -match 'errors ignored on restore: 1$'))) { $ro | Write-Host; throw "pg_restore lỗi" }
Run-Sql "postgres" "drop database $src with (force);" | Out-Null
Write-Host "Đã dựng: $dump (+ .sha256, .counts.csv, .meta.json) và CSDL $rst ($($list.Count) bảng)."
