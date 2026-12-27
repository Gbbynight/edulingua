<#
.SYNOPSIS
  EduLingua – sao lưu cơ sở dữ liệu Supabase, kiểm tra file sao lưu, khôi phục thử trên CSDL độc lập, sao lưu file Storage.

.DESCRIPTION
  Chạy trên Windows PowerShell 5.1 (có sẵn trong Windows 10/11) hoặc PowerShell 7.
  An toàn:
   - Không có mật khẩu trong mã; mật khẩu nhập bằng ô ẩn (dấu *), chỉ nằm trong bộ nhớ của lần chạy này,
     truyền cho công cụ PostgreSQL qua biến môi trường của tiến trình và bị xóa ngay sau khi dùng.
   - Thông tin nhập bằng Read-Host KHÔNG vào lịch sử lệnh PowerShell. Không ghi chuỗi kết nối, mật khẩu ra màn hình hay báo cáo.
   - Không tải lên dịch vụ nào. Thư mục sao lưu được giới hạn quyền chỉ cho tài khoản Windows đang dùng.
   - Khôi phục thử CHỈ vào CSDL trên máy này (localhost), tên phải bắt đầu bằng edulingua_restore_test;
     từ chối mọi địa chỉ Supabase / máy chủ trùng nguồn sao lưu.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Check
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Backup
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Verify -BackupFile "D:\EduLingua-SaoLuu\edulingua-v0.12.1-20261228-2100.dump"
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode RestoreTest -BackupFile "D:\EduLingua-SaoLuu\edulingua-v0.12.1-20261228-2100.dump"
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageList
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageBackup
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageVerify -StorageDir "D:\EduLingua-SaoLuu\storage-20261228-2100"
#>
[CmdletBinding()]
param(
  [ValidateSet("Check", "Backup", "Verify", "RestoreTest", "StorageList", "StorageBackup", "StorageVerify")]
  [string]$Mode = "Check",
  # Thư mục cất bản sao lưu (nên nằm trên ổ đã bật BitLocker)
  [string]$OutDir = "",
  [string]$BackupFile = "",
  [string]$StorageDir = "",
  # Phiên bản EduLingua đang chạy trên production (đưa vào tên file)
  [string]$AppVersion = "v0.12.1",
  # Thư mục bin của PostgreSQL (bỏ trống để tự tìm trong C:\Program Files\PostgreSQL\<số>\bin)
  [string]$PgBin = "",
  # Phiên bản tối thiểu của pg_dump (phải bằng hoặc mới hơn máy chủ Supabase – hiện là PostgreSQL 17)
  [int]$MinPgMajor = 17,
  # Tên CSDL khôi phục thử (bắt buộc bắt đầu bằng edulingua_restore_test)
  [string]$RestoreDbName = "edulingua_restore_test",
  # Tên bucket Storage
  [string]$Bucket = "edulingua-files",
  # Chế độ SSL khi nối máy chủ nguồn (Supabase bắt buộc SSL – chỉ đổi khi diễn tập trên máy thử)
  [ValidateSet("require", "verify-full", "prefer", "disable")]
  [string]$SourceSslMode = "require"
)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version 2.0
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }
$OnWindows = ($env:OS -eq "Windows_NT")
$ScriptVersion = "1.0 (EduLingua v0.13)"
# Mốc migration đã biết (drizzle.__drizzle_migrations.created_at → tên migration)
$KnownMigrations = @{ "1797948810638" = "0015_hsg_explanation_detail"; "1798370162408" = "0016_smart_review"; "1798381195204" = "0017_review_legacy" }
$RestoreMarker = "EduLingua: CSDL khoi phuc thu - duoc phep xoa"

function Say([string]$msg, [string]$color = "Gray") { Write-Host $msg -ForegroundColor $color }
function Ok([string]$msg) { Write-Host ("  [OK] " + $msg) -ForegroundColor Green }
function Warn([string]$msg) { Write-Host ("  [!] " + $msg) -ForegroundColor Yellow }
function Fail([string]$msg) { Write-Host ("  [X] " + $msg) -ForegroundColor Red; throw $msg }

# ---------------- Công cụ PostgreSQL ----------------
function Find-PgBin {
  if ($PgBin) {
    if (-not (Test-Path (Join-Path $PgBin "pg_dump*"))) { Fail "Không thấy pg_dump trong thư mục $PgBin" }
    return $PgBin
  }
  $cands = @()
  if ($OnWindows) {
    foreach ($root in @("$env:ProgramFiles\PostgreSQL", "${env:ProgramFiles(x86)}\PostgreSQL")) {
      if ($root -and (Test-Path $root)) {
        Get-ChildItem $root -Directory | ForEach-Object {
          $b = Join-Path $_.FullName "bin"
          if (Test-Path (Join-Path $b "pg_dump.exe")) { $cands += $b }
        }
      }
    }
  }
  $inPath = Get-Command pg_dump -ErrorAction SilentlyContinue
  if ($inPath) { $cands += (Split-Path $inPath.Source -Parent) }
  if ($cands.Count -eq 0) { return $null }
  # Chọn bản mới nhất
  $best = $null; $bestMajor = -1
  foreach ($c in $cands) {
    $m = Get-PgMajor (Join-Path $c (Exe "pg_dump"))
    if ($m -gt $bestMajor) { $best = $c; $bestMajor = $m }
  }
  return $best
}
function Exe([string]$name) { if ($OnWindows) { return "$name.exe" } else { return $name } }
function Get-PgMajor([string]$exePath) {
  try {
    $v = (& $exePath --version) 2>$null | Select-Object -First 1
    if ($v -match "(\d+)\.(\d+)") { return [int]$Matches[1] }
  } catch { }
  return -1
}
function Get-Tools {
  $bin = Find-PgBin
  if (-not $bin) {
    Fail ("Chưa có công cụ PostgreSQL. Tải bộ cài chính thức tại https://www.postgresql.org/download/windows/ " +
      "(bản $MinPgMajor trở lên), khi cài chọn 'Command Line Tools'. Xem docs/BACKUP-RESTORE.md, bước A1.")
  }
  $t = @{ Bin = $bin; PgDump = (Join-Path $bin (Exe "pg_dump")); PgRestore = (Join-Path $bin (Exe "pg_restore")); Psql = (Join-Path $bin (Exe "psql")) }
  foreach ($k in @("PgDump", "PgRestore", "Psql")) { if (-not (Test-Path $t[$k])) { Fail "Thiếu $($t[$k])" } }
  $t.Major = Get-PgMajor $t.PgDump
  $t.Versions = @(
    ((& $t.PgDump --version) | Select-Object -First 1),
    ((& $t.PgRestore --version) | Select-Object -First 1),
    ((& $t.Psql --version) | Select-Object -First 1)
  )
  return $t
}

# ---------------- Thông tin kết nối (không lưu, không in) ----------------
function ConvertTo-Plain([Security.SecureString]$s) {
  $p = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($p) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($p) }
}
function Read-Connection([string]$title, [string]$defHost, [string]$defPort, [string]$defUser, [string]$defDb, [switch]$AllowUri) {
  Say ""
  Say "== $title ==" "Cyan"
  $c = @{ Host = ""; Port = $defPort; User = $defUser; Db = $defDb; Password = $null }
  if ($AllowUri) {
    Say "Dán chuỗi kết nối 'Session pooler' từ Supabase (nút Connect), có thể để nguyên chữ [YOUR-PASSWORD]."
    Say "Ô này ẩn nội dung (hiện dấu *): bấm chuột phải hoặc Ctrl+V để dán rồi Enter. Không lưu vào lịch sử lệnh."
    $uriSecure = Read-Host "Chuỗi kết nối (Enter bỏ trống để nhập từng ô)" -AsSecureString
    $uri = ConvertTo-Plain $uriSecure
    $uriSecure = $null
    if ($uri) {
      $m = [regex]::Match($uri.Trim(), '^postgres(?:ql)?://([^:@/]+)(?::([^@]*))?@([^:/?]+)(?::(\d+))?/([^?\s]+)')
      if (-not $m.Success) { Fail "Chuỗi kết nối không đúng dạng postgresql://người_dùng:mật_khẩu@máy_chủ:cổng/tên_csdl" }
      $c.User = [uri]::UnescapeDataString($m.Groups[1].Value)
      $pw = $m.Groups[2].Value
      $c.Host = $m.Groups[3].Value
      if ($m.Groups[4].Success -and $m.Groups[4].Value) { $c.Port = $m.Groups[4].Value }
      $c.Db = $m.Groups[5].Value
      if ($pw -and $pw -ne "[YOUR-PASSWORD]") {
        $c.Password = ConvertTo-SecureString ([uri]::UnescapeDataString($pw)) -AsPlainText -Force
      }
      $uri = $null; $pw = $null
      Ok "Đã đọc chuỗi kết nối: máy chủ $(Mask-Host $c.Host), cổng $($c.Port), tài khoản $(Mask-User $c.User), CSDL $($c.Db)."
    }
  }
  if (-not $c.Host) {
    $h = Read-Host "Máy chủ (host) [$defHost]"; if ($h) { $c.Host = $h.Trim() } else { $c.Host = $defHost }
    $p = Read-Host "Cổng (port) [$defPort]"; if ($p) { $c.Port = $p.Trim() }
    $u = Read-Host "Tên đăng nhập (user) [$defUser]"; if ($u) { $c.User = $u.Trim() }
    $d = Read-Host "Tên cơ sở dữ liệu [$defDb]"; if ($d) { $c.Db = $d.Trim() }
  }
  if (-not $c.Password) { $c.Password = Read-Host "Mật khẩu CSDL (gõ sẽ hiện dấu *)" -AsSecureString }
  if (-not $c.Host) { Fail "Chưa nhập máy chủ." }
  return $c
}
function Mask-Host([string]$h) {
  # Ẩn mã dự án nếu có (vd db.<mã>.supabase.co)
  return ($h -replace '^db\.[a-z0-9]{10,}\.', 'db.***.')
}
function Mask-User([string]$u) { return ($u -replace '\.[a-z0-9]{10,}$', '.***') }
# Chạy công cụ PostgreSQL với thông tin kết nối qua biến môi trường của TIẾN TRÌNH NÀY (không qua dòng lệnh)
function Invoke-Pg([hashtable]$conn, [string]$exe, [string[]]$arguments, [string]$sslmode = $SourceSslMode, [string]$dbOverride = "") {
  $plain = ConvertTo-Plain $conn.Password
  $old = @{}
  foreach ($k in @("PGHOST", "PGPORT", "PGUSER", "PGDATABASE", "PGPASSWORD", "PGSSLMODE", "PGCONNECT_TIMEOUT", "PGCLIENTENCODING", "PGAPPNAME")) { $old[$k] = [Environment]::GetEnvironmentVariable($k, "Process") }
  try {
    $env:PGHOST = $conn.Host; $env:PGPORT = $conn.Port; $env:PGUSER = $conn.User
    if ($dbOverride) { $env:PGDATABASE = $dbOverride } else { $env:PGDATABASE = $conn.Db }
    $env:PGPASSWORD = $plain; $env:PGSSLMODE = $sslmode; $env:PGCONNECT_TIMEOUT = "20"; $env:PGCLIENTENCODING = "UTF8"; $env:PGAPPNAME = "edulingua-backup"
    $prevEap = $ErrorActionPreference; $ErrorActionPreference = "Continue"
    $out = & $exe @arguments 2>&1
    $code = $LASTEXITCODE
    $ErrorActionPreference = $prevEap
    return @{ Code = $code; Out = @($out | ForEach-Object { "$_" }) }
  } finally {
    $plain = $null
    foreach ($k in $old.Keys) { [Environment]::SetEnvironmentVariable($k, $old[$k], "Process") }
  }
}
function Invoke-Sql([hashtable]$t, [hashtable]$conn, [string]$sql, [string]$sslmode = $SourceSslMode, [string]$db = "") {
  $r = Invoke-Pg $conn $t.Psql @("-X", "-q", "-A", "-t", "-F", "`t", "-v", "ON_ERROR_STOP=1", "-c", $sql) $sslmode $db
  if ($r.Code -ne 0) { Fail ("Lệnh SQL lỗi: " + (($r.Out | Select-Object -First 3) -join " ")) }
  # Dấu phẩy: giữ nguyên dạng mảng kể cả khi chỉ có một dòng (PowerShell tự "mở" mảng một phần tử)
  return , @($r.Out | Where-Object { $_ -ne "" })
}

# Số dòng + mã kiểm tra md5 từng bảng (public, drizzle) – cố định múi giờ, định dạng ngày, thứ tự chữ để so được giữa hai máy chủ
$CountsSql = @'
set timezone = 'UTC'; set datestyle = 'ISO, YMD'; set intervalstyle = 'postgres'; set extra_float_digits = 1; set bytea_output = 'hex';
select t.table_schema || '.' || t.table_name, (xpath('/row/n/text()', x))[1]::text, (xpath('/row/h/text()', x))[1]::text
from information_schema.tables t,
lateral query_to_xml(format('select count(*) as n, md5(coalesce(string_agg(r, ''|'' order by r collate "C"), '''')) as h from (select x::text as r from %I.%I x) s', t.table_schema, t.table_name), false, true, '') x
where t.table_schema in ('public', 'drizzle') and t.table_type = 'BASE TABLE'
order by 1;
'@
$InfoSql = @'
select current_setting('server_version'), (select count(*) from drizzle.__drizzle_migrations), (select max(created_at) from drizzle.__drizzle_migrations), pg_size_pretty(pg_database_size(current_database()));
'@
function Get-Counts([hashtable]$t, [hashtable]$conn, [string]$sslmode = $SourceSslMode, [string]$db = "") {
  $rows = Invoke-Sql $t $conn $CountsSql $sslmode $db
  $list = @()
  foreach ($line in $rows) {
    $p = $line -split "`t"
    if ($p.Count -ge 3) { $list += [pscustomobject]@{ Table = $p[0]; Rows = [int64]$p[1]; Md5 = $p[2] } }
  }
  return $list
}
function Get-Info([hashtable]$t, [hashtable]$conn, [string]$sslmode = $SourceSslMode, [string]$db = "") {
  $p = (Invoke-Sql $t $conn $InfoSql $sslmode $db)[0] -split "`t"
  $last = $p[2]; $tag = $KnownMigrations[$last]; if (-not $tag) { $tag = "không rõ" }
  return [pscustomobject]@{ ServerVersion = $p[0]; Migrations = [int]$p[1]; LastMigrationAt = $last; LastMigrationTag = $tag; Size = $p[3] }
}

# ---------------- Thư mục an toàn ----------------
function Get-OutDir {
  $d = $OutDir
  if (-not $d) {
    $def = Join-Path $HOME "EduLingua-SaoLuu"
    $in = Read-Host "Thư mục cất bản sao lưu (nên ở ổ đã bật BitLocker, KHÔNG ở OneDrive/Google Drive) [$def]"
    if ($in) { $d = $in.Trim('"', ' ') } else { $d = $def }
  }
  if ($d -match '(?i)onedrive|google ?drive|dropbox|icloud') { Fail "Thư mục '$d' là thư mục đồng bộ đám mây. Chọn thư mục khác (không tự đồng bộ lên mạng)." }
  if (-not (Test-Path $d)) { New-Item -ItemType Directory -Path $d | Out-Null }
  Protect-Folder $d
  return (Resolve-Path $d).Path
}
function Protect-Folder([string]$d) {
  if (-not $OnWindows) { return }
  # Chỉ tài khoản Windows đang dùng (và hệ thống) được mở thư mục sao lưu
  $sid = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value
  $prev = $ErrorActionPreference; $ErrorActionPreference = "Continue"
  $null = & icacls $d /inheritance:r /grant:r "*${sid}:(OI)(CI)F" "*S-1-5-18:(OI)(CI)F" 2>&1
  $code = $LASTEXITCODE
  $ErrorActionPreference = $prev
  if ($code -eq 0) { Ok "Đã giới hạn quyền thư mục: chỉ tài khoản Windows của bạn (và SYSTEM)." } else { Warn "Không đặt được quyền thư mục (ổ USB định dạng exFAT/FAT32 không hỗ trợ phân quyền – dùng ổ NTFS có BitLocker)." }
}

# ---------------- Các chế độ ----------------
function Do-Check {
  Say "== Kiểm tra công cụ (EduLingua backup $ScriptVersion) ==" "Cyan"
  $t = Get-Tools
  foreach ($v in $t.Versions) { Ok $v }
  Ok "Thư mục công cụ: $($t.Bin)"
  if ($t.Major -lt $MinPgMajor) { Fail "pg_dump bản $($t.Major) cũ hơn yêu cầu ($MinPgMajor). Cài bản PostgreSQL $MinPgMajor trở lên (chỉ cần Command Line Tools)." }
  Ok "Phiên bản đạt yêu cầu (≥ $MinPgMajor)."
  $rc = Get-Command rclone -ErrorAction SilentlyContinue
  if ($rc) { Ok "Có rclone (dùng cho -Mode StorageBackup): $($rc.Source)" } else { Say "  (Tùy chọn) Chưa có rclone – chỉ cần nếu muốn tải tự động file Storage. Xem docs/BACKUP-RESTORE.md, Phần F." }
  if ($OnWindows) {
    $hist = $null
    try { $hist = (Get-PSReadLineOption).HistorySavePath } catch { }
    if ($hist) { Say "  Ghi chú: lịch sử lệnh lưu ở $hist – script này không đưa mật khẩu vào đó (mọi thông tin nhạy cảm nhập qua ô hỏi)." }
  }
  Say ""; Say "Sẵn sàng. Bước tiếp theo: -Mode Backup" "Green"
}

function Do-Backup {
  $t = Get-Tools
  if ($t.Major -lt $MinPgMajor) { Fail "pg_dump bản $($t.Major) < $MinPgMajor. Chạy -Mode Check để xem hướng dẫn." }
  $dir = Get-OutDir
  $src = Read-Connection "Kết nối CSDL Supabase cần sao lưu" "" "5432" "postgres" "postgres" -AllowUri
  if ($src.Port -eq "6543") { Fail "Cổng 6543 là Transaction pooler – không dùng để sao lưu. Chọn 'Session pooler' (cổng 5432)." }
  Say ""; Say "Đang kết nối $(Mask-Host $src.Host):$($src.Port) với tài khoản $(Mask-User $src.User)…"
  $info = Get-Info $t $src
  Ok "Máy chủ PostgreSQL $($info.ServerVersion); dung lượng $($info.Size); sổ migration: $($info.Migrations) bản ghi, cuối cùng: $($info.LastMigrationTag)"
  # Tài khoản phải đọc được MỌI bảng/sequence của EduLingua, nếu không pg_dump sẽ dừng giữa chừng
  $priv = (Invoke-Sql $t $src "select (select count(*) from pg_tables where schemaname in ('public','drizzle') and not has_table_privilege(format('%I.%I', schemaname, tablename), 'SELECT')) || chr(9) || (select count(*) from pg_sequences where schemaname in ('public','drizzle') and not has_sequence_privilege(format('%I.%I', schemaname, sequencename), 'SELECT'))")[0] -split "`t"
  if ($priv[0] -ne "0" -or $priv[1] -ne "0") { Fail "Tài khoản này không đọc được $($priv[0]) bảng và $($priv[1]) sequence của EduLingua. Dừng, chưa sao lưu. Báo người phụ trách kỹ thuật (có thể cần đăng nhập bằng tài khoản ứng dụng edulingua_app.<mã> trên Session pooler)." }
  Ok "Tài khoản đọc được mọi bảng và sequence của EduLingua."
  $srvMajor = [int](($info.ServerVersion -split '\.')[0])
  if ($t.Major -lt $srvMajor) { Fail "pg_dump bản $($t.Major) cũ hơn máy chủ ($srvMajor). Cài PostgreSQL $srvMajor trở lên." }

  $stamp = Get-Date -Format "yyyyMMdd-HHmm"
  $base = "edulingua-$AppVersion-$stamp"
  $file = Join-Path $dir "$base.dump"
  Say "Đang đếm số dòng và tính mã kiểm tra từng bảng (trước khi sao lưu)…"
  $counts = Get-Counts $t $src
  $counts | Export-Csv -NoTypeInformation -Encoding UTF8 -Path (Join-Path $dir "$base.counts.csv")
  Ok "$($counts.Count) bảng, $((($counts | Measure-Object Rows -Sum).Sum)) dòng."

  Say "Đang sao lưu (pg_dump: schema public + drizzle, gồm lịch sử migration)…"
  $sw = [Diagnostics.Stopwatch]::StartNew()
  $r = Invoke-Pg $src $t.PgDump @("--format=custom", "--no-owner", "--no-privileges", "--schema=public", "--schema=drizzle", "--file=$file")
  $sw.Stop()
  if ($r.Code -ne 0 -or -not (Test-Path $file)) { Fail ("pg_dump lỗi: " + (($r.Out | Select-Object -First 5) -join " | ")) }
  Ok "Đã tạo $(Split-Path $file -Leaf) ($([math]::Round((Get-Item $file).Length / 1KB)) KB) trong $([math]::Round($sw.Elapsed.TotalSeconds,1)) giây."

  $ver = Test-BackupFile $t $file $counts
  $hash = (Get-FileHash -Algorithm SHA256 -Path $file).Hash.ToLower()
  "$hash  $(Split-Path $file -Leaf)" | Out-File -Encoding ascii -FilePath "$file.sha256"
  Ok "Mã SHA-256: $hash (lưu ở $(Split-Path "$file.sha256" -Leaf))"

  $meta = [pscustomobject]@{ createdAt = (Get-Date).ToString("o"); appVersion = $AppVersion; sourceHost = (Mask-Host $src.Host); sourcePort = $src.Port; sourceDb = $src.Db; serverVersion = $info.ServerVersion; migrations = $info.Migrations; lastMigration = $info.LastMigrationTag }
  $meta | ConvertTo-Json | Out-File -Encoding utf8 -FilePath (Join-Path $dir "$base.meta.json")

  $report = @()
  $report += "BÁO CÁO SAO LƯU EDULINGUA"
  $report += "Thời điểm: $((Get-Date).ToString('dd/MM/yyyy HH:mm:ss')) (giờ máy tính)"
  $report += "Phiên bản EduLingua: $AppVersion | Công cụ: $ScriptVersion"
  $report += "Máy chủ nguồn: $(Mask-Host $src.Host) (PostgreSQL $($info.ServerVersion), dung lượng $($info.Size))"
  $report += "Sổ migration: $($info.Migrations) bản ghi, cuối: $($info.LastMigrationTag)"
  $report += "Công cụ: $($t.Versions -join ' | ')"
  $report += "File: $(Split-Path $file -Leaf) | $((Get-Item $file).Length) byte | SHA-256 $hash"
  $report += "Đọc được (pg_restore --list): $($ver.Readable) | Bảng có dữ liệu trong file: $($ver.DataEntries) / $($counts.Count) bảng nguồn | Có sổ migration: $($ver.HasMigrations)"
  $report += ""
  $report += "Số dòng từng bảng (nguồn, ngay trước khi sao lưu):"
  foreach ($c in $counts) { $report += ("  {0,-40} {1,10}" -f $c.Table, $c.Rows) }
  $report += ""
  $report += "Không chứa: mật khẩu, chuỗi kết nối, nội dung dữ liệu."
  $report | Out-File -Encoding utf8 -FilePath (Join-Path $dir "$base.report.txt")
  Ok "Báo cáo: $base.report.txt"
  Say ""
  if ($ver.Readable -and $ver.HasMigrations -and $ver.DataEntries -ge $counts.Count) {
    Say "SAO LƯU ĐẠT. Bước tiếp theo: khôi phục thử (-Mode RestoreTest -BackupFile `"$file`")." "Green"
  } else {
    Fail "File sao lưu chưa đạt kiểm tra – xem báo cáo, KHÔNG dùng file này."
  }
}

function Test-BackupFile([hashtable]$t, [string]$file, $counts) {
  $prev = $ErrorActionPreference; $ErrorActionPreference = "Continue"
  $toc = & $t.PgRestore --list $file 2>&1
  $code = $LASTEXITCODE
  $ErrorActionPreference = $prev
  $res = @{ Readable = ($code -eq 0); DataEntries = 0; HasMigrations = $false }
  if (-not $res.Readable) { Warn "pg_restore không đọc được file."; return $res }
  $data = @($toc | Where-Object { "$_" -match ' TABLE DATA (public|drizzle) ' })
  $res.DataEntries = $data.Count
  $res.HasMigrations = [bool]($toc | Where-Object { "$_" -match 'TABLE DATA drizzle __drizzle_migrations' })
  Ok "File đọc được: $($toc.Count) mục; $($data.Count) bảng có dữ liệu; sổ migration: $(if ($res.HasMigrations) {'có'} else {'KHÔNG'})."
  if ($counts) {
    $names = $data | ForEach-Object { $p = ("$_" -split ' TABLE DATA ')[1] -split ' '; "$($p[0]).$($p[1])" }
    $missing = @($counts | Where-Object { $names -notcontains $_.Table })
    if ($missing.Count) { Warn ("Bảng không có trong file: " + (($missing | ForEach-Object { $_.Table }) -join ", ")) } else { Ok "Mọi bảng nguồn đều có trong file." }
  }
  return $res
}

function Do-Verify {
  if (-not $BackupFile -or -not (Test-Path $BackupFile)) { Fail "Chỉ ra file sao lưu: -BackupFile `"đường\dẫn\file.dump`"" }
  $t = Get-Tools
  Say "== Kiểm tra file $(Split-Path $BackupFile -Leaf) ==" "Cyan"
  $hf = "$BackupFile.sha256"
  if (Test-Path $hf) {
    $expected = ((Get-Content $hf -TotalCount 1) -split '\s+')[0].ToLower()
    $actual = (Get-FileHash -Algorithm SHA256 -Path $BackupFile).Hash.ToLower()
    if ($expected -eq $actual) { Ok "SHA-256 khớp – file không bị hỏng/thay đổi." } else { Fail "SHA-256 KHÔNG khớp – file đã bị thay đổi hoặc hỏng." }
  } else { Warn "Không có file .sha256 đi kèm – bỏ qua kiểm tra toàn vẹn." }
  $countsFile = [IO.Path]::ChangeExtension($BackupFile, ".counts.csv")
  $counts = $null; if (Test-Path $countsFile) { $counts = Import-Csv $countsFile }
  $r = Test-BackupFile $t $BackupFile $counts
  if ($r.Readable -and $r.HasMigrations) { Say "FILE ĐẠT." "Green" } else { Fail "File chưa đạt." }
}

function Assert-SafeTarget([hashtable]$target, $meta) {
  $h = $target.Host.ToLower()
  if ($h -match 'supabase\.(co|com)|pooler|neon\.tech|rds\.amazonaws|azure|render\.com|vercel') { Fail "Đích khôi phục '$h' là máy chủ trên mạng (có thể là production). Chỉ khôi phục thử vào PostgreSQL trên máy này." }
  if (@("localhost", "127.0.0.1", "::1") -notcontains $h) { Fail "Đích khôi phục phải là máy này (localhost). '$h' bị từ chối." }
  if ($RestoreDbName -cnotmatch '^edulingua_restore_test[a-z0-9_]*$') { Fail "Tên CSDL khôi phục thử phải bắt đầu bằng 'edulingua_restore_test' (chỉ chữ thường, số, _)." }
  if ($meta -and $meta.sourceHost -and $meta.sourceHost.ToLower() -eq (Mask-Host $h)) { Fail "Đích trùng máy chủ nguồn của bản sao lưu – từ chối." }
}

function Do-RestoreTest {
  if (-not $BackupFile -or -not (Test-Path $BackupFile)) { Fail "Chỉ ra file sao lưu: -BackupFile `"đường\dẫn\file.dump`"" }
  $t = Get-Tools
  $metaFile = [IO.Path]::ChangeExtension($BackupFile, ".meta.json")
  $countsFile = [IO.Path]::ChangeExtension($BackupFile, ".counts.csv")
  $meta = $null; if (Test-Path $metaFile) { $meta = Get-Content $metaFile -Raw -Encoding UTF8 | ConvertFrom-Json }
  if (-not (Test-Path $countsFile)) { Fail "Thiếu file số liệu nguồn $(Split-Path $countsFile -Leaf) (tạo cùng lúc sao lưu)." }
  if (-not $meta) { Warn "Thiếu file $(Split-Path $metaFile -Leaf) – sẽ không đối chiếu được số bản ghi migration." }
  $srcCounts = Import-Csv $countsFile
  Say "== Khôi phục thử $(Split-Path $BackupFile -Leaf) vào CSDL độc lập trên máy này ==" "Cyan"
  Say "Cần PostgreSQL Server cài trên máy này (xem docs/BACKUP-RESTORE.md, bước A3). KHÔNG dùng địa chỉ Supabase."
  $target = Read-Connection "PostgreSQL trên máy này (đích khôi phục thử)" "localhost" "5432" "postgres" "postgres"
  Assert-SafeTarget $target $meta
  $tinfoVer = (Invoke-Sql $t $target "select current_setting('server_version_num')" "disable" "postgres")[0]
  $tMajor = [int]([math]::Floor([int]$tinfoVer / 10000))
  Ok "Kết nối PostgreSQL máy này: bản $tMajor."
  # Chặn trường hợp "localhost" thật ra là đường hầm/chuyển cổng tới máy chủ khác (vd Supabase)
  $probe = (Invoke-Sql $t $target "select coalesce(host(inet_server_addr()), 'socket') || chr(9) || (select count(*) from pg_namespace where nspname in ('auth','storage','supabase_functions','extensions','graphql','realtime'))" "disable" "postgres")[0] -split "`t"
  if (@("socket", "127.0.0.1", "::1") -notcontains $probe[0]) { Fail "Máy chủ trả lời từ địa chỉ $($probe[0]) – không phải PostgreSQL cài trên máy này. Từ chối." }
  if ($probe[1] -ne "0") { Fail "Máy chủ đích có các schema hệ thống của Supabase – có thể là máy chủ thật. Từ chối." }
  if ($meta) {
    $sMajor = [int](($meta.serverVersion -split '\.')[0])
    if ($tMajor -lt $sMajor) { Fail "PostgreSQL máy này (bản $tMajor) cũ hơn nguồn (bản $sMajor). Cài PostgreSQL $sMajor trở lên." }
  }
  $exists = (Invoke-Sql $t $target "select count(*) from pg_database where datname = '$RestoreDbName'" "disable" "postgres")[0]
  if ($exists -ne "0") {
    $desc = (Invoke-Sql $t $target "select coalesce(shobj_description(oid, 'pg_database'), '') from pg_database where datname = '$RestoreDbName'" "disable" "postgres")
    if (-not $desc -or $desc[0] -ne $RestoreMarker) { Fail "CSDL '$RestoreDbName' đã có trên máy này nhưng KHÔNG do công cụ này tạo – không xóa. Chọn tên khác bằng -RestoreDbName edulingua_restore_test2." }
    $ans = Read-Host "CSDL khôi phục thử '$RestoreDbName' (do công cụ này tạo lần trước) sẽ bị xóa và tạo lại. Gõ đúng tên CSDL để đồng ý"
    if ($ans -ne $RestoreDbName) { Fail "Không xác nhận – dừng, không thay đổi gì." }
    # WITH (FORCE): đóng các kết nối còn mở (vd pgAdmin) tới CSDL thử
    $null = Invoke-Sql $t $target "drop database `"$RestoreDbName`" with (force)" "disable" "postgres"
  }
  # template0 + UTF8: giữ đúng tiếng Việt/biểu tượng bất kể ngôn ngữ cài đặt của Windows
  $null = Invoke-Sql $t $target "create database `"$RestoreDbName`" with template = template0 encoding = 'UTF8'" "disable" "postgres"
  $null = Invoke-Sql $t $target "comment on database `"$RestoreDbName`" is '$RestoreMarker'" "disable" "postgres"
  Ok "Đã tạo CSDL trống '$RestoreDbName'."

  Say "Đang khôi phục (pg_restore)…"
  $sw = [Diagnostics.Stopwatch]::StartNew()
  $r = Invoke-Pg $target $t.PgRestore @("--no-owner", "--no-privileges", "--dbname=$RestoreDbName", $BackupFile) "disable" $RestoreDbName
  $sw.Stop()
  # Lỗi được phép bỏ qua: schema public đã có sẵn trong CSDL mới
  $benign = @($r.Out | Where-Object { $_ -match 'error:' -and $_ -match 'schema "public" already exists' }).Count
  $errs = @($r.Out | Where-Object { $_ -match 'error:' -and $_ -notmatch 'schema "public" already exists' -and $_ -notmatch 'errors ignored on restore' })
  $ignored = 0
  $sum = $r.Out | Where-Object { $_ -match 'errors ignored on restore: (\d+)' } | Select-Object -First 1
  if ($sum -and ($sum -match 'errors ignored on restore: (\d+)')) { $ignored = [int]$Matches[1] }
  if ($errs.Count -or $ignored -gt $benign -or ($r.Code -ne 0 -and $ignored -eq 0)) {
    $errs | Select-Object -First 8 | ForEach-Object { Warn $_ }
    Fail "pg_restore báo lỗi (mã $($r.Code), $ignored lỗi, trong đó $benign lỗi vô hại) – Khôi phục thử CHƯA ĐẠT."
  }
  Ok "Khôi phục xong trong $([math]::Round($sw.Elapsed.TotalSeconds,1)) giây."

  Say "Đang so sánh số dòng và mã kiểm tra từng bảng…"
  $after = Get-Counts $t $target "disable" $RestoreDbName
  $rows = @(); $bad = 0
  foreach ($s in $srcCounts) {
    $a = $after | Where-Object { $_.Table -eq $s.Table } | Select-Object -First 1
    if (-not $a) { $rows += [pscustomobject]@{ Bang = $s.Table; Nguon = $s.Rows; KhoiPhuc = "THIẾU"; KetQua = "KHÁC" }; $bad++; continue }
    $same = ([string]$a.Rows -eq [string]$s.Rows) -and ($a.Md5 -eq $s.Md5)
    if (-not $same) { $bad++ }
    $rows += [pscustomobject]@{ Bang = $s.Table; Nguon = $s.Rows; KhoiPhuc = $a.Rows; KetQua = $(if ($same) { "giống hệt" } else { "KHÁC" }) }
  }
  $rows | Format-Table -AutoSize | Out-String | Write-Host
  $tinfo = Get-Info $t $target "disable" $RestoreDbName
  $stamp = Get-Date -Format "yyyyMMdd-HHmm"
  $rep = Join-Path (Split-Path $BackupFile -Parent) ("restore-test-$stamp.report.txt")
  $lines = @("BÁO CÁO KHÔI PHỤC THỬ EDULINGUA", "Thời điểm: $((Get-Date).ToString('dd/MM/yyyy HH:mm:ss'))", "File: $(Split-Path $BackupFile -Leaf)", "Đích: $($target.Host) / $RestoreDbName (PostgreSQL $tMajor) – CSDL độc lập trên máy này", "Sổ migration sau khôi phục: $($tinfo.Migrations) bản ghi, cuối: $($tinfo.LastMigrationTag)", "Bảng: $($srcCounts.Count) nguồn; khác: $bad", "")
  $lines += ($rows | Format-Table -AutoSize | Out-String -Width 200)
  $lines | Out-File -Encoding utf8 -FilePath $rep
  Ok "Báo cáo: $(Split-Path $rep -Leaf)"
  if ($bad -eq 0 -and $meta -and $tinfo.Migrations -eq [int]$meta.migrations) {
    Say "KHÔI PHỤC THỬ ĐẠT: $($srcCounts.Count)/$($srcCounts.Count) bảng giống hệt nguồn (số dòng + mã kiểm tra); sổ migration đủ $($tinfo.Migrations) bản ghi." "Green"
  } elseif ($bad -eq 0) {
    Say "KHÔI PHỤC THỬ ĐẠT: $($srcCounts.Count)/$($srcCounts.Count) bảng giống hệt nguồn." "Green"
  } else {
    Fail "KHÔI PHỤC THỬ CHƯA ĐẠT: $bad bảng khác. Nếu có người dùng website trong lúc sao lưu, hãy sao lưu lại vào lúc vắng người rồi thử lại."
  }
  Say "Có thể xóa CSDL thử sau khi xong: chạy lại -Mode RestoreTest sẽ tự xóa/tạo lại, hoặc dùng pgAdmin."
}

# ---------------- Storage ----------------
$StorageKeysSql = @'
select 'story-audio', audio_path from public.stories where audio_path is not null
union all select 'reading', file_path from public.story_recordings
union all select 'word', file_path from public.word_recordings
union all select 'retell', retell_audio_path from public.story_exercise_attempts where retell_audio_path is not null
union all select 'tour-guide', file_path from public.tour_guide_talks
union all select 'discover-cover', cover_path from public.local_lessons where cover_path is not null
order by 1, 2;
'@
function Get-StorageList([hashtable]$t, [hashtable]$src, [string]$dir) {
  $rows = Invoke-Sql $t $src $StorageKeysSql
  $list = @($rows | ForEach-Object { $p = $_ -split "`t"; [pscustomobject]@{ Kind = $p[0]; Key = $p[1] } })
  $csv = Join-Path $dir ("storage-expected-" + (Get-Date -Format "yyyyMMdd-HHmm") + ".csv")
  $list | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $csv
  $byKind = $list | Group-Object Kind | ForEach-Object { "$($_.Name): $($_.Count)" }
  Ok "CSDL tham chiếu $($list.Count) file ($($byKind -join ', ')). Danh sách: $(Split-Path $csv -Leaf)"
  return @{ List = $list; Csv = $csv }
}
function Do-StorageList {
  $t = Get-Tools; $dir = Get-OutDir
  $src = Read-Connection "Kết nối CSDL Supabase (để lấy danh sách file cần sao lưu)" "" "5432" "postgres" "postgres" -AllowUri
  $null = Get-StorageList $t $src $dir
  Say "Tải các file trong danh sách từ Supabase → Storage → bucket '$Bucket' (giữ nguyên thư mục), rồi chạy -Mode StorageVerify." "Green"
}
function Do-StorageBackup {
  $t = Get-Tools
  $rc = Get-Command rclone -ErrorAction SilentlyContinue
  if (-not $rc) { Fail "Chưa có rclone (https://rclone.org/downloads/). Hoặc tải thủ công trên Supabase rồi dùng -Mode StorageVerify. Xem Phần F." }
  $dir = Get-OutDir
  $src = Read-Connection "Kết nối CSDL Supabase (để lấy danh sách file)" "" "5432" "postgres" "postgres" -AllowUri
  $exp = Get-StorageList $t $src $dir
  $dest = Join-Path $dir ("storage-" + (Get-Date -Format "yyyyMMdd-HHmm"))
  New-Item -ItemType Directory -Path $dest | Out-Null
  Say ""; Say "== Khóa S3 của Supabase Storage (Storage → Configuration → S3: Endpoint, Region, Access keys) ==" "Cyan"
  $endpoint = Read-Host "Endpoint (vd https://<mã-dự-án>.storage.supabase.co/storage/v1/s3)"
  $region = Read-Host "Region (vd ap-southeast-1)"
  $keyId = Read-Host "Access key ID"
  $secret = Read-Host "Secret access key (ẩn)" -AsSecureString
  $vars = @{ RCLONE_CONFIG_EDU_TYPE = "s3"; RCLONE_CONFIG_EDU_PROVIDER = "Other"; RCLONE_CONFIG_EDU_ENDPOINT = $endpoint; RCLONE_CONFIG_EDU_REGION = $region; RCLONE_CONFIG_EDU_ACCESS_KEY_ID = $keyId; RCLONE_CONFIG_EDU_SECRET_ACCESS_KEY = (ConvertTo-Plain $secret); RCLONE_CONFIG_EDU_FORCE_PATH_STYLE = "true" }
  try {
    foreach ($k in $vars.Keys) { [Environment]::SetEnvironmentVariable($k, $vars[$k], "Process") }
    $files = Join-Path $dest "_danh-sach.txt"
    $exp.List | ForEach-Object { $_.Key } | Out-File -Encoding ascii -FilePath $files
    Say "Đang tải $($exp.List.Count) file (chỉ đọc từ Storage)…"
    $prev = $ErrorActionPreference; $ErrorActionPreference = "Continue"
    & $rc.Source copy "edu:$Bucket" $dest --files-from $files --no-traverse --transfers 4 2>&1 | Select-Object -Last 5 | ForEach-Object { Say "  $_" }
    $ErrorActionPreference = $prev
    Remove-Item $files
  } finally {
    foreach ($k in $vars.Keys) { [Environment]::SetEnvironmentVariable($k, $null, "Process") }
    $vars = $null
  }
  Verify-StorageDir $dest $exp.Csv
}
function Verify-StorageDir([string]$dir, [string]$csv) {
  if (-not $csv) {
    $c = Get-ChildItem (Split-Path $dir -Parent) -Filter "storage-expected-*.csv" | Sort-Object Name -Descending | Select-Object -First 1
    if (-not $c) { Fail "Không thấy file storage-expected-*.csv (chạy -Mode StorageList trước)." }
    $csv = $c.FullName
  }
  $exp = Import-Csv $csv
  $man = @(); $missing = @()
  foreach ($e in $exp) {
    $p = Join-Path $dir ($e.Key -replace '/', [IO.Path]::DirectorySeparatorChar)
    if (Test-Path $p) { $man += [pscustomobject]@{ Kind = $e.Kind; Key = $e.Key; Bytes = (Get-Item $p).Length; Sha256 = (Get-FileHash -Algorithm SHA256 $p).Hash.ToLower() } }
    else { $missing += $e.Key }
  }
  $man | Export-Csv -NoTypeInformation -Encoding UTF8 -Path (Join-Path $dir "manifest-sha256.csv")
  Ok "$($man.Count)/$($exp.Count) file có trong thư mục; mã SHA-256 lưu ở manifest-sha256.csv."
  if ($missing.Count) { Warn "$($missing.Count) file chưa có: $((($missing | Select-Object -First 5) -join ', '))"; Fail "Sao lưu Storage CHƯA ĐỦ." }
  Say "SAO LƯU STORAGE ĐẠT. Nhớ: bản ghi âm vẫn mã hóa – khóa RECORDING_ENCRYPTION_KEY phải được cất RIÊNG (xem Phần F)." "Green"
}
function Do-StorageVerify {
  if (-not $StorageDir -or -not (Test-Path $StorageDir)) { Fail "Chỉ ra thư mục: -StorageDir `"đường\dẫn`"" }
  Verify-StorageDir (Resolve-Path $StorageDir).Path ""
}

# ---------------- Chạy ----------------
try {
  switch ($Mode) {
    "Check" { Do-Check }
    "Backup" { Do-Backup }
    "Verify" { Do-Verify }
    "RestoreTest" { Do-RestoreTest }
    "StorageList" { Do-StorageList }
    "StorageBackup" { Do-StorageBackup }
    "StorageVerify" { Do-StorageVerify }
  }
} catch {
  Say ""
  Say ("DỪNG: " + $_.Exception.Message) "Red"
  if ($env:EDULINGUA_DEBUG) { Say $_.ScriptStackTrace "DarkGray" }
  exit 1
} finally {
  foreach ($k in @("PGPASSWORD", "PGHOST", "PGUSER", "PGPORT", "PGDATABASE")) { [Environment]::SetEnvironmentVariable($k, $null, "Process") }
}
