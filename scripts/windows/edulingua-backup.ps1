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
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode SelfTest
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Compare -Table public.dictionary_entries
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode RehearseMigration -LocalPort 55432 -RestoreDbName edulingua_restore_test_c -BackupFile "C:\EduLingua-SaoLuu\....dump" -OutDir C:\EduLingua-SaoLuu
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Backup
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode Verify -BackupFile "D:\EduLingua-SaoLuu\edulingua-v0.12.1-20261228-2100.dump"
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode RestoreTest -BackupFile "D:\EduLingua-SaoLuu\edulingua-v0.12.1-20261228-2100.dump"
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageList
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageBackup
  powershell -ExecutionPolicy Bypass -File .\edulingua-backup.ps1 -Mode StorageVerify -StorageDir "D:\EduLingua-SaoLuu\storage-20261228-2100"
#>
[CmdletBinding()]
param(
  [ValidateSet("Check", "SelfTest", "Backup", "Verify", "RestoreTest", "Compare", "RehearseMigration", "CheckRecordingKey", "StorageList", "StorageBackup", "StorageVerify")]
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
  [string]$SourceSslMode = "require",
  # Cổng PostgreSQL trên máy này (dùng cho SelfTest)
  [string]$LocalPort = "5432",
  # SelfTest: cổng máy chủ đích khôi phục (mặc định = LocalPort; CI dùng máy chủ khác phiên bản, vd 17 → 19)
  [string]$RestorePort = "",
  # Compare: bảng cần đối chiếu ("schema.bang", hoặc "*" = mọi bảng public + drizzle)
  [string]$Table = "public.dictionary_entries",
  # Compare: in khóa chính thật của dòng khác (mặc định chỉ in mã băm của khóa)
  [switch]$ShowKeys,
  # RestoreTest: locale của CSDL khôi phục thử. "C" = giống máy chủ Linux (dùng để so mã kiểu cũ của bản sao lưu tạo bằng công cụ 1.0–1.1)
  [ValidateSet("default", "C")]
  [string]$RestoreLocale = "default",
  # RehearseMigration: PostgreSQL trên máy này (dùng cùng -LocalPort), CSDL diễn tập riêng, file nâng cấp
  [string]$LocalHost = "127.0.0.1",
  [string]$LocalUser = "postgres",
  [string]$RehearsalDbName = "edulingua_restore_test_dientap",
  [string]$UpgradeSqlFile = "",
  [switch]$KeepRehearsalDb
)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version 2.0
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }
$OnWindows = ($env:OS -eq "Windows_NT")
$ScriptVersion = "1.3 (EduLingua v0.13)"
# Mốc migration đã biết (drizzle.__drizzle_migrations.created_at → tên migration)
$KnownMigrations = @{ "1797948810638" = "0015_hsg_explanation_detail"; "1798370162408" = "0016_smart_review"; "1798381195204" = "0017_review_legacy" }
$RestoreMarker = "EduLingua: CSDL khoi phuc thu - duoc phep xoa"

function Say([string]$msg, [string]$color = "Gray") { Write-Host $msg -ForegroundColor $color }
function Ok([string]$msg) { Write-Host ("  [OK] " + $msg) -ForegroundColor Green }
function Warn([string]$msg) { Write-Host ("  [!] " + $msg) -ForegroundColor Yellow }
$script:QuietFail = $false
function Fail([string]$msg) { if (-not $script:QuietFail) { Write-Host ("  [X] " + $msg) -ForegroundColor Red }; throw $msg }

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
      "(bản $MinPgMajor trở lên), khi cài chọn 'Command Line Tools'. Xem docs/BACKUP-RESTORE.md, bước A2.")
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
  foreach ($k in @("PGHOST", "PGHOSTADDR", "PGSERVICE", "PGSERVICEFILE", "PGPASSFILE", "PGPORT", "PGUSER", "PGDATABASE", "PGPASSWORD", "PGSSLMODE", "PGCONNECT_TIMEOUT", "PGCLIENTENCODING", "PGAPPNAME")) { $old[$k] = [Environment]::GetEnvironmentVariable($k, "Process") }
  try {
    # Xóa biến có thể chuyển hướng kết nối sang máy chủ khác (PGHOSTADDR vượt qua tên máy, PGSERVICE...)
    $env:PGHOSTADDR = $null; $env:PGSERVICE = $null; $env:PGSERVICEFILE = $null; $env:PGPASSFILE = $null
    $env:PGHOST = $conn.Host; $env:PGPORT = $conn.Port; $env:PGUSER = $conn.User
    if ($dbOverride) { $env:PGDATABASE = $dbOverride } else { $env:PGDATABASE = $conn.Db }
    $env:PGPASSWORD = $plain; $env:PGSSLMODE = $sslmode; $env:PGCONNECT_TIMEOUT = "20"; $env:PGCLIENTENCODING = "UTF8"; $env:PGAPPNAME = "edulingua-backup"
    # Đọc kết quả của công cụ PostgreSQL đúng UTF-8 (Windows PowerShell 5.1 mặc định dùng bảng mã của cửa sổ lệnh)
    $prevOutEnc = $null
    try { $prevOutEnc = [Console]::OutputEncoding; [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false) } catch { $prevOutEnc = $null }
    $prevEap = $ErrorActionPreference; $ErrorActionPreference = "Continue"
    try {
      $out = & $exe @arguments 2>&1
      $code = $LASTEXITCODE
    } finally {
      $ErrorActionPreference = $prevEap
      if ($prevOutEnc) { try { [Console]::OutputEncoding = $prevOutEnc } catch { } }
    }
    return @{ Code = $code; Out = @($out | ForEach-Object { "$_" }) }
  } finally {
    $plain = $null
    foreach ($k in $old.Keys) { [Environment]::SetEnvironmentVariable($k, $old[$k], "Process") }
  }
}
# Thư mục tạm có chữ có dấu (tên tài khoản Windows có dấu) → psql không mở được; dùng thư mục không dấu
function Get-AsciiTempDir {
  $d = [IO.Path]::GetTempPath()
  if ($d -match '[^\x20-\x7E]') {
    $d = Join-Path $env:SystemDrive "EduLingua-Tmp"
    if (-not (Test-Path -LiteralPath $d)) { New-Item -ItemType Directory -Path $d | Out-Null }
  }
  return $d
}
function Invoke-Sql([hashtable]$t, [hashtable]$conn, [string]$sql, [string]$sslmode = $SourceSslMode, [string]$db = "") {
  # Lệnh SQL đi qua file UTF-8 (không BOM), không qua dòng lệnh: Windows PowerShell 5.1 làm vỡ tham số có dấu "
  # và dòng lệnh Windows đổi chữ tiếng Việt sang bảng mã ANSI. File chỉ chứa câu lệnh, không có mật khẩu; xóa ngay sau khi chạy.
  $sqlFile = Join-Path (Get-AsciiTempDir) ("edulingua-sql-" + [Guid]::NewGuid().ToString("N") + ".sql")
  [IO.File]::WriteAllText($sqlFile, $sql, (New-Object System.Text.UTF8Encoding($false)))
  try {
    $r = Invoke-Pg $conn $t.Psql @("-X", "-q", "-A", "-t", "-F", "`t", "-v", "ON_ERROR_STOP=1", "-f", $sqlFile) $sslmode $db
  } finally { Remove-Item -LiteralPath $sqlFile -Force -ErrorAction SilentlyContinue }
  if ($r.Code -ne 0) { Fail ("Lệnh SQL lỗi: " + (($r.Out | Select-Object -First 3) -join " ")) }
  # Dấu phẩy: giữ nguyên dạng mảng kể cả khi chỉ có một dòng (PowerShell tự "mở" mảng một phần tử)
  return , @($r.Out | Where-Object { $_ -ne "" })
}

# Số dòng + mã kiểm tra từng bảng (public, drizzle).
# v2 ("json-v2", từ công cụ 1.2): mỗi dòng → row_to_json (đủ mọi cột, đúng thứ tự, NULL khác chuỗi "null"; không phụ thuộc
# ngôn ngữ/locale của máy chủ) → md5 từng dòng → ghép các md5 đã sắp xếp → md5 của bảng.
# v1 ("record-text", công cụ 1.0–1.1): dùng x::text. Khi in bản ghi, PostgreSQL thêm dấu ngoặc kép quanh một ô nếu hàm
# isspace() theo LOCALE MÁY CHỦ coi một byte trong ô là khoảng trắng. Trên Windows (bảng mã 1252/1258…) byte 0xA0 (dấu cách
# không ngắt trong bảng mã đó) nằm trong chữ UTF-8 như "à" (C3 A0), "Ơ", "Ạ" bị coi là khoảng trắng; trên Linux (locale C
# hoặc UTF-8) thì không → cùng dữ liệu nhưng mã khác.
# Chỉ giữ v1 để đọc file số liệu của bản sao lưu cũ.
$CountsSqlPrefix = "set timezone = 'UTC'; set datestyle = 'ISO, YMD'; set intervalstyle = 'postgres'; set extra_float_digits = 1; set bytea_output = 'hex';"
$CountsSqlV2 = $CountsSqlPrefix + @'

select t.table_schema || '.' || t.table_name, (xpath('/row/n/text()', x))[1]::text, (xpath('/row/h/text()', x))[1]::text
from information_schema.tables t,
lateral query_to_xml(format('select count(*) as n, md5(coalesce(string_agg(h, '''' order by h collate "C"), '''')) as h from (select md5(row_to_json(x)::text) as h from %I.%I x) s', t.table_schema, t.table_name), false, true, '') x
where t.table_schema in ('public', 'drizzle') and t.table_type = 'BASE TABLE'
order by 1;
'@
$CountsSqlV1 = $CountsSqlPrefix + @'

select t.table_schema || '.' || t.table_name, (xpath('/row/n/text()', x))[1]::text, (xpath('/row/h/text()', x))[1]::text
from information_schema.tables t,
lateral query_to_xml(format('select count(*) as n, md5(coalesce(string_agg(r, ''|'' order by r collate "C"), '''')) as h from (select x::text as r from %I.%I x) s', t.table_schema, t.table_name), false, true, '') x
where t.table_schema in ('public', 'drizzle') and t.table_type = 'BASE TABLE'
order by 1;
'@
$CountsAlgo = "json-v2"
$InfoSql = @'
select current_setting('server_version'), (select count(*) from drizzle.__drizzle_migrations), (select max(created_at) from drizzle.__drizzle_migrations), pg_size_pretty(pg_database_size(current_database()));
'@
function Get-Counts([hashtable]$t, [hashtable]$conn, [string]$sslmode = $SourceSslMode, [string]$db = "", [string]$algo = $CountsAlgo) {
  $q = $CountsSqlV2; if ($algo -eq "record-text") { $q = $CountsSqlV1 }
  $rows = Invoke-Sql $t $conn $q $sslmode $db
  $list = @()
  foreach ($line in $rows) {
    $p = $line -split "`t"
    if ($p.Count -ge 3) { $list += [pscustomobject]@{ Table = $p[0]; Rows = [int64]$p[1]; Md5 = $p[2]; Algo = $algo } }
  }
  return $list
}
# Bảng có số dòng hoặc mã khác nhau giữa hai lần đếm
function Compare-CountSets($a, $b) {
  $diff = @()
  foreach ($x in $a) {
    $y = $b | Where-Object { $_.Table -eq $x.Table } | Select-Object -First 1
    if (-not $y -or [string]$y.Rows -ne [string]$x.Rows -or $y.Md5 -ne $x.Md5) { $diff += $x.Table }
  }
  foreach ($y in $b) { if (-not ($a | Where-Object { $_.Table -eq $y.Table })) { $diff += $y.Table } }
  return , @($diff | Select-Object -Unique)
}
$LocaleSql = "select pg_encoding_to_char(encoding) || chr(9) || datcollate || chr(9) || datctype || chr(9) || current_setting('server_version') from pg_database where datname = current_database()"
function Get-Info([hashtable]$t, [hashtable]$conn, [string]$sslmode = $SourceSslMode, [string]$db = "") {
  $p = (Invoke-Sql $t $conn $InfoSql $sslmode $db)[0] -split "`t"
  $last = $p[2]; $tag = $KnownMigrations[$last]; if (-not $tag) { $tag = "không rõ" }
  return [pscustomobject]@{ ServerVersion = $p[0]; Migrations = [int]$p[1]; LastMigrationAt = $last; LastMigrationTag = $tag; Size = $p[3] }
}

# ---------------- Thư mục an toàn ----------------
# Đường dẫn đưa cho pg_dump/pg_restore đi qua dòng lệnh Windows (bảng mã ANSI): chữ có dấu sẽ hỏng → chặn sớm, báo rõ
function Assert-AsciiPath([string]$path, [string]$what) {
  if ($path -match '[^\x20-\x7E]') { Fail "$what có chữ có dấu/ký tự đặc biệt ('$path') – công cụ PostgreSQL trên Windows không đọc được. Dùng thư mục tên không dấu, vd C:\EduLingua-SaoLuu hoặc E:\EduLingua-SaoLuu." }
}
function Get-OutDir {
  $d = $OutDir
  if (-not $d) {
    $def = Join-Path $HOME "EduLingua-SaoLuu"
    $in = Read-Host "Thư mục cất bản sao lưu (nên ở ổ đã bật BitLocker, KHÔNG ở OneDrive/Google Drive) [$def]"
    if ($in) { $d = $in.Trim('"', ' ') } else { $d = $def }
  }
  if ($d -match '(?i)onedrive|google ?drive|dropbox|icloud') { Fail "Thư mục '$d' là thư mục đồng bộ đám mây. Chọn thư mục khác (không tự đồng bộ lên mạng)." }
  Assert-AsciiPath $d "Thư mục sao lưu"
  if (-not (Test-Path -LiteralPath $d)) { New-Item -ItemType Directory -Path $d | Out-Null }
  Protect-Folder $d
  return (Resolve-Path -LiteralPath $d).Path
}
function Protect-Folder([string]$d) {
  if (-not $OnWindows) { Warn "Không phải Windows – bỏ qua đặt quyền thư mục (chỉ dùng khi chạy thử)."; return }
  # Chỉ tài khoản Windows đang dùng (và SYSTEM) được mở thư mục sao lưu. Không đặt được → DỪNG, không sao lưu.
  $sid = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value
  $prev = $ErrorActionPreference; $ErrorActionPreference = "Continue"
  $null = & icacls $d /inheritance:r /grant:r "*${sid}:(OI)(CI)F" "*S-1-5-18:(OI)(CI)F" 2>&1
  $code = $LASTEXITCODE
  $ErrorActionPreference = $prev
  if ($code -ne 0) { Fail "Không đặt được quyền riêng cho thư mục '$d' (ổ exFAT/FAT32 hoặc ổ mạng không hỗ trợ phân quyền). Dừng, chưa sao lưu. Chọn thư mục trên ổ NTFS đã bật BitLocker." }
  # /inheritance:r chỉ bỏ quyền kế thừa; quyền gán trực tiếp cho người khác (vd Administrators, Users) phải gỡ riêng
  $acl0 = Get-Acl -LiteralPath $d
  foreach ($rule in $acl0.Access) {
    $rsid = $null
    try { $rsid = $rule.IdentityReference.Translate([Security.Principal.SecurityIdentifier]).Value } catch { $rsid = $null }
    if ($rsid -and $rsid -ne $sid -and $rsid -ne "S-1-5-18") {
      $prev = $ErrorActionPreference; $ErrorActionPreference = "Continue"
      $null = & icacls $d /remove "*$rsid" 2>&1
      $c2 = $LASTEXITCODE
      $ErrorActionPreference = $prev
      if ($c2 -ne 0) { Fail "Không gỡ được quyền của '$($rule.IdentityReference)' trên thư mục '$d'. Dừng, chưa sao lưu." }
    }
  }
  # Kiểm tra lại: không kế thừa quyền, chỉ còn đúng 2 chủ thể được phép
  $acl = Get-Acl -LiteralPath $d
  $allowed = @($sid, "S-1-5-18")
  $others = @()
  foreach ($rule in $acl.Access) {
    $rsid = $null
    try { $rsid = $rule.IdentityReference.Translate([Security.Principal.SecurityIdentifier]).Value } catch { $rsid = "$($rule.IdentityReference)" }
    if ($allowed -notcontains $rsid) { $others += "$($rule.IdentityReference)" }
  }
  if (-not $acl.AreAccessRulesProtected -or $others.Count -gt 0) { Fail ("Quyền thư mục chưa riêng tư (còn: " + (($others | Select-Object -Unique) -join ", ") + "). Dừng, chưa sao lưu.") }
  Ok "Đã giới hạn và kiểm tra quyền thư mục: chỉ tài khoản Windows của bạn (và SYSTEM)."
}

# Bắt buộc trước khi dùng file sao lưu: có file .sha256 và mã khớp
function Assert-BackupIntegrity([string]$file) {
  if (-not (Test-Path -LiteralPath $file)) { Fail "Không thấy file sao lưu $file" }
  $hf = "$file.sha256"
  if (-not (Test-Path -LiteralPath $hf)) { Fail "Thiếu file $(Split-Path $hf -Leaf) – không xác minh được toàn vẹn. Không dùng file này." }
  $expected = ((Get-Content -LiteralPath $hf -TotalCount 1) -split '\s+')[0].ToLower()
  if ($expected -notmatch '^[0-9a-f]{64}$') { Fail "File $(Split-Path $hf -Leaf) không hợp lệ." }
  $actual = (Get-FileHash -Algorithm SHA256 -LiteralPath $file).Hash.ToLower()
  if ($expected -ne $actual) { Fail "SHA-256 KHÔNG khớp – file đã bị thay đổi hoặc hỏng. Không dùng file này." }
  Ok "SHA-256 khớp – file nguyên vẹn."
}
function Assert-SourcePort([string]$port) {
  if ($port -eq "6543") { Fail "Cổng 6543 là Transaction pooler – không dùng để sao lưu. Chọn 'Session pooler' (cổng 5432)." }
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
  $null = Invoke-Backup $t $src $dir
}

# Lõi sao lưu (dùng cho -Mode Backup và SelfTest). Trả về đường dẫn file .dump.
function Invoke-Backup([hashtable]$t, [hashtable]$src, [string]$dir) {
  Assert-SourcePort $src.Port
  Assert-AsciiPath $dir "Thư mục sao lưu"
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
  if (@($counts).Count -eq 0) { Fail "Không đọc được danh sách bảng của CSDL nguồn – dừng." }
  $counts | Export-Csv -NoTypeInformation -Encoding UTF8 -Path (Join-Path $dir "$base.counts.csv")
  $srcLocale = (Invoke-Sql $t $src $LocaleSql)[0] -split "`t"
  Ok "$($counts.Count) bảng, $((($counts | Measure-Object Rows -Sum).Sum)) dòng."

  Say "Đang sao lưu (pg_dump: schema public + drizzle, gồm lịch sử migration)…"
  $sw = [Diagnostics.Stopwatch]::StartNew()
  $r = Invoke-Pg $src $t.PgDump @("--format=custom", "--no-owner", "--no-privileges", "--schema=public", "--schema=drizzle", "--file=$file")
  $sw.Stop()
  if ($r.Code -ne 0 -or -not (Test-Path $file)) { Fail ("pg_dump lỗi: " + (($r.Out | Select-Object -First 5) -join " | ")) }
  Ok "Đã tạo $(Split-Path $file -Leaf) ($([math]::Round((Get-Item $file).Length / 1KB)) KB) trong $([math]::Round($sw.Elapsed.TotalSeconds,1)) giây."
  # Đếm lại SAU pg_dump: bảng nào đổi trong lúc sao lưu thì số liệu "trước" không chắc khớp với file → không dùng bản này
  Say "Đang đếm lại sau khi sao lưu để chắc dữ liệu không đổi trong lúc chạy…"
  $countsAfter = Get-Counts $t $src
  $changed = Compare-CountSets $counts $countsAfter

  $ver = Test-BackupFile $t $file $counts
  $hash = (Get-FileHash -Algorithm SHA256 -Path $file).Hash.ToLower()
  "$hash  $(Split-Path $file -Leaf)" | Out-File -Encoding ascii -FilePath "$file.sha256"
  Ok "Mã SHA-256: $hash (lưu ở $(Split-Path "$file.sha256" -Leaf))"

  $meta = [pscustomobject]@{ createdAt = (Get-Date).ToString("o"); appVersion = $AppVersion; toolVersion = $ScriptVersion; checksumAlgo = $CountsAlgo; sourceHost = (Mask-Host $src.Host); sourcePort = $src.Port; sourceDb = $src.Db; serverVersion = $info.ServerVersion; sourceEncoding = $srcLocale[0]; sourceCollate = $srcLocale[1]; sourceCtype = $srcLocale[2]; migrations = $info.Migrations; lastMigration = $info.LastMigrationTag; changedDuringBackup = @($changed) }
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
  $report += "Mã kiểm tra: $CountsAlgo | Nguồn: mã hóa $($srcLocale[0]), LC_CTYPE $($srcLocale[2])"
  if ($changed.Count) { $report += "DỮ LIỆU THAY ĐỔI TRONG LÚC SAO LƯU ở bảng: $($changed -join ', ') – bản sao lưu này KHÔNG đạt, sao lưu lại lúc vắng người dùng." } else { $report += "Đếm lại sau khi sao lưu: mọi bảng không đổi." }
  $report += ""
  $report += "Số dòng từng bảng (nguồn, ngay trước khi sao lưu):"
  foreach ($c in $counts) { $report += ("  {0,-40} {1,10}" -f $c.Table, $c.Rows) }
  $report += ""
  $report += "Không chứa: mật khẩu, chuỗi kết nối, nội dung dữ liệu."
  $report | Out-File -Encoding utf8 -FilePath (Join-Path $dir "$base.report.txt")
  Ok "Báo cáo: $base.report.txt"
  Say ""
  if ($changed.Count) {
    Fail "Dữ liệu ở bảng $($changed -join ', ') thay đổi trong lúc sao lưu – số liệu kiểm tra không chắc khớp với file. Sao lưu lại vào lúc vắng người dùng (file này giữ lại, không dùng để khôi phục)."
  }
  if ($ver.Readable -and $ver.HasMigrations -and $ver.DataEntries -ge $counts.Count) {
    Say "SAO LƯU ĐẠT. Bước tiếp theo: khôi phục thử (-Mode RestoreTest -BackupFile `"$file`")." "Green"
  } else {
    Fail "File sao lưu chưa đạt kiểm tra – xem báo cáo, KHÔNG dùng file này."
  }
  return $file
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
  Assert-BackupIntegrity $BackupFile
  Assert-AsciiPath $BackupFile "Đường dẫn file sao lưu"
  $countsFile = [IO.Path]::ChangeExtension($BackupFile, ".counts.csv")
  $counts = $null; if (Test-Path $countsFile) { $counts = Import-Csv $countsFile }
  $r = Test-BackupFile $t $BackupFile $counts
  if ($r.Readable -and $r.HasMigrations) { Say "FILE ĐẠT." "Green" } else { Fail "File chưa đạt." }
}

function Assert-SafeTarget([hashtable]$target, $meta, [string]$dbName) {
  $h = $target.Host.ToLower()
  if ($h -match 'supabase\.(co|com)|pooler|neon\.tech|rds\.amazonaws|azure|render\.com|vercel') { Fail "Đích khôi phục '$h' là máy chủ trên mạng (có thể là production). Chỉ khôi phục thử vào PostgreSQL trên máy này." }
  if (@("localhost", "127.0.0.1", "::1") -notcontains $h) { Fail "Đích khôi phục phải là máy này (localhost). '$h' bị từ chối." }
  if ($dbName -cnotmatch '^edulingua_restore_test[a-z0-9_]*$') { Fail "Tên CSDL khôi phục thử phải bắt đầu bằng 'edulingua_restore_test' (chỉ chữ thường, số, _)." }
  if ($meta -and $meta.sourceHost -and $meta.sourceHost.ToLower() -eq (Mask-Host $h)) { Fail "Đích trùng máy chủ nguồn của bản sao lưu – từ chối." }
}

function Do-RestoreTest {
  if (-not $BackupFile -or -not (Test-Path $BackupFile)) { Fail "Chỉ ra file sao lưu: -BackupFile `"đường\dẫn\file.dump`"" }
  $t = Get-Tools
  Say "== Khôi phục thử $(Split-Path $BackupFile -Leaf) vào CSDL độc lập trên máy này ==" "Cyan"
  # Kiểm tra toàn vẹn TRƯỚC khi hỏi thông tin hay đụng tới CSDL nào
  Assert-BackupIntegrity $BackupFile
  Say "Cần PostgreSQL Server cài trên máy này (xem docs/BACKUP-RESTORE.md, bước A2). KHÔNG dùng địa chỉ Supabase."
  $target = Read-Connection "PostgreSQL trên máy này (đích khôi phục thử)" "localhost" "5432" "postgres" "postgres"
  $null = Invoke-RestoreTest $t $target $BackupFile $RestoreDbName -Locale $RestoreLocale
}

# Lõi khôi phục thử (dùng cho -Mode RestoreTest và SelfTest). Trả về số bảng khác (0 = đạt).
function Invoke-RestoreTest([hashtable]$t, [hashtable]$target, [string]$BackupFile, [string]$RestoreDbName, [switch]$AutoConfirm, [string]$Locale = "default") {
  Assert-BackupIntegrity $BackupFile
  Assert-AsciiPath $BackupFile "Đường dẫn file sao lưu"
  $metaFile = [IO.Path]::ChangeExtension($BackupFile, ".meta.json")
  $countsFile = [IO.Path]::ChangeExtension($BackupFile, ".counts.csv")
  $meta = $null; if (Test-Path $metaFile) { $meta = Get-Content $metaFile -Raw -Encoding UTF8 | ConvertFrom-Json }
  if (-not (Test-Path $countsFile)) { Fail "Thiếu file số liệu nguồn $(Split-Path $countsFile -Leaf) (tạo cùng lúc sao lưu)." }
  if (-not $meta) { Warn "Thiếu file $(Split-Path $metaFile -Leaf) – sẽ không đối chiếu được số bản ghi migration." }
  if ($meta -and ($meta.PSObject.Properties.Name -contains "changedDuringBackup") -and @($meta.changedDuringBackup).Count) { Fail "Bản sao lưu này đã KHÔNG đạt khi tạo (dữ liệu thay đổi trong lúc sao lưu ở: $(@($meta.changedDuringBackup) -join ', ')). Không dùng để khôi phục thử; sao lưu lại." }
  $srcCounts = Import-Csv $countsFile
  Assert-SafeTarget $target $meta $RestoreDbName
  $tinfoVer = (Invoke-Sql $t $target "select current_setting('server_version_num')" "disable" "postgres")[0]
  $tMajor = [int]([math]::Floor([int]$tinfoVer / 10000))
  Ok "Kết nối PostgreSQL máy này: bản $tMajor."
  # Chặn trường hợp "localhost" thật ra là đường hầm/chuyển cổng tới máy chủ khác (vd Supabase)
  Assert-LocalServer $t $target
  if ($meta) {
    $sMajor = [int](($meta.serverVersion -split '\.')[0])
    if ($tMajor -lt $sMajor) { Fail "PostgreSQL máy này (bản $tMajor) cũ hơn nguồn (bản $sMajor). Cài PostgreSQL $sMajor trở lên." }
  }
  $exists = (Invoke-Sql $t $target "select count(*) from pg_database where datname = '$RestoreDbName'" "disable" "postgres")[0]
  if ($exists -ne "0") {
    $desc = (Invoke-Sql $t $target "select coalesce(shobj_description(oid, 'pg_database'), '') from pg_database where datname = '$RestoreDbName'" "disable" "postgres")
    if (-not $desc -or $desc[0] -ne $RestoreMarker) { Fail "CSDL '$RestoreDbName' đã có trên máy này nhưng KHÔNG do công cụ này tạo – không xóa. Chọn tên khác bằng -RestoreDbName edulingua_restore_test2." }
    if (-not $AutoConfirm) {
      $ans = Read-Host "CSDL khôi phục thử '$RestoreDbName' (do công cụ này tạo lần trước) sẽ bị xóa và tạo lại. Gõ đúng tên CSDL để đồng ý"
      if ($ans -ne $RestoreDbName) { Fail "Không xác nhận – dừng, không thay đổi gì." }
    }
    # WITH (FORCE): đóng các kết nối còn mở (vd pgAdmin) tới CSDL thử
    $null = Invoke-Sql $t $target "drop database `"$RestoreDbName`" with (force)" "disable" "postgres"
  }
  # template0 + UTF8: giữ đúng tiếng Việt/biểu tượng bất kể ngôn ngữ cài đặt của Windows
  $loc = ""; if ($Locale -eq "C") { $loc = " lc_collate = 'C' lc_ctype = 'C'" }
  $null = Invoke-Sql $t $target "create database `"$RestoreDbName`" with template = template0 encoding = 'UTF8'$loc" "disable" "postgres"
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

  # File số liệu của bản sao lưu cũ (công cụ 1.0–1.1) không có cột Algo → mã kiểu cũ "record-text"
  $srcAlgo = "record-text"
  if (@($srcCounts).Count -and ($srcCounts[0].PSObject.Properties.Name -contains "Algo") -and $srcCounts[0].Algo) { $srcAlgo = $srcCounts[0].Algo }
  if (@("record-text", "json-v2") -notcontains $srcAlgo) { Fail "File số liệu dùng cách tính mã '$srcAlgo' mà công cụ này không biết – dùng công cụ mới hơn." }
  $tLocale = (Invoke-Sql $t $target $LocaleSql "disable" $RestoreDbName)[0] -split "`t"
  Say "Đang so sánh số dòng và mã kiểm tra từng bảng (cách tính: $srcAlgo)…"
  if ($srcAlgo -eq "record-text" -and $Locale -ne "C") { Warn "Bản sao lưu tạo bằng công cụ cũ: mã kiểm tra kiểu cũ phụ thuộc ngôn ngữ (locale) của máy chủ, có thể báo KHÁC dù dữ liệu giống. Nếu có bảng KHÁC, dùng -Mode Compare để đối chiếu từng dòng, hoặc sao lưu lại bằng công cụ 1.2." }
  $after = Get-Counts $t $target "disable" $RestoreDbName $srcAlgo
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
  $lines = @("BÁO CÁO KHÔI PHỤC THỬ EDULINGUA", "Thời điểm: $((Get-Date).ToString('dd/MM/yyyy HH:mm:ss'))", "File: $(Split-Path $BackupFile -Leaf)", "Đích: $($target.Host) / $RestoreDbName (PostgreSQL $tMajor) – CSDL độc lập trên máy này", "Sổ migration sau khôi phục: $($tinfo.Migrations) bản ghi, cuối: $($tinfo.LastMigrationTag)", "Mã kiểm tra: $srcAlgo | Đích: mã hóa $($tLocale[0]), LC_CTYPE $($tLocale[2]) (-RestoreLocale $Locale)", "Bảng: $($srcCounts.Count) nguồn; khác: $bad", "")
  $lines += ($rows | Format-Table -AutoSize | Out-String -Width 200)
  $lines | Out-File -Encoding utf8 -FilePath $rep
  Ok "Báo cáo: $(Split-Path $rep -Leaf)"
  if ($bad -eq 0 -and $meta -and $tinfo.Migrations -eq [int]$meta.migrations) {
    Say "KHÔI PHỤC THỬ ĐẠT: $($srcCounts.Count)/$($srcCounts.Count) bảng giống hệt nguồn (số dòng + mã kiểm tra); sổ migration đủ $($tinfo.Migrations) bản ghi." "Green"
  } elseif ($bad -eq 0) {
    Say "KHÔI PHỤC THỬ ĐẠT: $($srcCounts.Count)/$($srcCounts.Count) bảng giống hệt nguồn." "Green"
  } else {
    if ($srcAlgo -eq "record-text") {
      $hint = "chạy lại với -RestoreLocale C (CSDL thử dùng locale C như máy chủ Linux) để so đúng mã kiểu cũ"
      if ($Locale -eq "C") { $hint = "đã dùng locale C – khác biệt này không do locale; chạy -Mode Compare để xác định dòng khác thật" }
      Fail "KHÔI PHỤC THỬ CHƯA ĐẠT: $bad bảng khác theo mã kiểm tra kiểu cũ (phụ thuộc locale của máy chủ). Hãy $hint; hoặc sao lưu lại bằng công cụ 1.2."
    }
    Fail "KHÔI PHỤC THỬ CHƯA ĐẠT: $bad bảng khác. Nếu có người dùng website trong lúc sao lưu, hãy sao lưu lại vào lúc vắng người rồi thử lại."
  }
  Say "Có thể xóa CSDL thử sau khi xong: chạy lại -Mode RestoreTest sẽ tự xóa/tạo lại, hoặc dùng pgAdmin."
  return $bad
}

# ---------------- Đối chiếu từng dòng (Compare) – CHỈ ĐỌC cả hai phía ----------------
# Nguồn (Supabase) và bản khôi phục thử (máy này). Mỗi dòng được nhận diện theo khóa chính và so bằng biểu diễn thống
# nhất row_to_json (đủ mọi cột, không phụ thuộc locale), kèm mã từng cột. Song song tính mã kiểu cũ x::text để chỉ ra
# dòng nào "chỉ khác cách in" chứ dữ liệu giống. Không in nội dung dữ liệu: chỉ số đếm, tên cột, mã băm của khóa.
$TableListSql = @'
select n.nspname || '.' || c.relname || chr(9) || format('%I.%I', n.nspname, c.relname) || chr(9) ||
  coalesce((select string_agg(format('x.%I::text', a.attname), ' || chr(31) || ' order by k.ord)
            from pg_index i cross join lateral unnest(i.indkey) with ordinality k(attnum, ord)
            join pg_attribute a on a.attrelid = i.indrelid and a.attnum = k.attnum
            where i.indrelid = c.oid and i.indisprimary), '')
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname in ('public', 'drizzle') and c.relkind in ('r', 'p')
order by 1;
'@
# Chuỗi mẫu cố định (không phải dữ liệu): "nhà" (C3 A0), "Ơ" (C6 A0), "a<dấu cách không ngắt>b" (C2 A0)
$ProbeSql = "select row('nh' || chr(224))::text || chr(9) || row(chr(416))::text || chr(9) || row('a' || chr(160) || 'b')::text"

function Get-TableList([hashtable]$t, [hashtable]$conn, [string]$ssl, [string]$db) {
  $list = @()
  foreach ($line in (Invoke-Sql $t $conn $TableListSql $ssl $db)) {
    $p = $line -split "`t"
    $pk = ""; if ($p.Count -ge 3) { $pk = $p[2] }
    $list += [pscustomobject]@{ Name = $p[0]; Qualified = $p[1]; PkExpr = $pk }
  }
  return , $list
}

function Get-RowPrints([hashtable]$t, [hashtable]$conn, [string]$ssl, [string]$db, $tbl, [bool]$withKeys) {
  $key = "md5(row_to_json(x)::text)"; if ($tbl.PkExpr) { $key = "md5(" + $tbl.PkExpr + ")" }
  $raw = "''"; if ($withKeys -and $tbl.PkExpr) { $raw = "replace(" + $tbl.PkExpr + ", chr(31), '|')" }
  $sql = "set session characteristics as transaction read only;`n" + $CountsSqlPrefix + "`n" +
    "select $key || chr(9) || md5(row_to_json(x)::text) || chr(9) || md5(x::text) || chr(9) || (length(x::text) - length(replace(x::text, '`"', '')))::text || chr(9) || coalesce(row_to_json(x)->>'updated_at', '') || chr(9) || " +
    "coalesce((select string_agg(e.key || chr(30) || md5(e.value::text), chr(31) order by e.key collate `"C`") from json_each(row_to_json(x)) e), '') || chr(9) || $raw from $($tbl.Qualified) x;"
  $map = @{}
  foreach ($line in (Invoke-Sql $t $conn $sql $ssl $db)) {
    $p = $line -split "`t"
    $k = $p[0]
    if (-not $tbl.PkExpr) { $n = 1; while ($map.ContainsKey("$k#$n")) { $n++ }; $k = "$k#$n" }
    $cols = @{}
    if ($p[5]) { foreach ($c in ($p[5] -split [char]31)) { $kv = $c -split [char]30; $cols[$kv[0]] = $kv[1] } }
    $map[$k] = [pscustomobject]@{ J = $p[1]; T = $p[2]; Q = [int]$p[3]; Upd = $p[4]; Cols = $cols; Raw = $p[6] }
  }
  return $map
}

# Trả về tổng số dòng khác thật (gồm dòng chỉ có ở một phía)
function Invoke-Compare([hashtable]$t, [hashtable]$src, [string]$srcSsl, [string]$srcDb, [hashtable]$dst, [string]$dstDb, [string]$tableArg, $backupAt, [bool]$withKeys, [ref]$reportLines) {
  $lines = New-Object System.Collections.ArrayList
  foreach ($side in @(@{ N = "Nguồn"; C = $src; S = $srcSsl; D = $srcDb }, @{ N = "Khôi phục"; C = $dst; S = "disable"; D = $dstDb })) {
    $l = (Invoke-Sql $t $side.C $LocaleSql $side.S $side.D)[0] -split "`t"
    $pr = (Invoke-Sql $t $side.C $ProbeSql $side.S $side.D)[0] -split "`t"
    $qc = @($pr | Where-Object { $_.StartsWith('("') }).Count
    $msg = "$($side.N): PostgreSQL $($l[3]) | mã hóa $($l[0]) | LC_COLLATE $($l[1]) | LC_CTYPE $($l[2]) | phép thử in bản ghi (chuỗi mẫu cố định, không phải dữ liệu): $qc/3 mẫu bị thêm ngoặc kép"
    [void]$lines.Add($msg)
  }
  $srcTables = Get-TableList $t $src $srcSsl $srcDb
  $dstTables = Get-TableList $t $dst "disable" $dstDb
  if (-not @($srcTables).Count) { Fail "CSDL nguồn không có bảng nào trong public/drizzle – kiểm tra lại tên CSDL nguồn." }
  if ($tableArg -eq "*") {
    $sel = $srcTables
    foreach ($dt0 in $dstTables) { if (-not ($srcTables | Where-Object { $_.Name -eq $dt0.Name })) { [void]$lines.Add("$($dt0.Name): CHỈ có ở bản khôi phục, không có ở nguồn."); $script:extraOnlyDst++ } }
  } else {
    $sel = @($srcTables | Where-Object { $_.Name -eq $tableArg })
    if (-not $sel.Count) { Fail "Không có bảng '$tableArg' ở nguồn (viết dạng schema.bang, vd public.dictionary_entries, hoặc * cho mọi bảng)." }
  }
  $summary = @(); $totalReal = $script:extraOnlyDst; $script:extraOnlyDst = 0
  foreach ($tb in $sel) {
    $dt = $dstTables | Where-Object { $_.Name -eq $tb.Name } | Select-Object -First 1
    if (-not $dt) { $summary += [pscustomobject]@{ Bang = $tb.Name; Nguon = "?"; KhoiPhuc = "THIẾU BẢNG"; ChiONguon = ""; ChiOKhoiPhuc = ""; KhacThat = ""; ChiKhacCachIn = ""; GiongHet = "" }; $totalReal++; continue }
    if ($dt.PkExpr -ne $tb.PkExpr) { Warn "$($tb.Name): khóa chính hai phía khác nhau – so theo khóa của nguồn." }
    $a = Get-RowPrints $t $src $srcSsl $srcDb $tb $withKeys
    $b = Get-RowPrints $t $dst "disable" $dstDb $tb $withKeys
    $onlyA = @(); $onlyB = @(); $real = @(); $textOnly = 0; $moreQuotes = 0; $same = 0
    $colDiff = @{}
    foreach ($k in $a.Keys) {
      if (-not $b.ContainsKey($k)) { $onlyA += $k; continue }
      $x = $a[$k]; $y = $b[$k]
      if ($x.J -ne $y.J) {
        $cols = @()
        foreach ($c in (@($x.Cols.Keys) + @($y.Cols.Keys) | Select-Object -Unique)) { if ($x.Cols[$c] -ne $y.Cols[$c]) { $cols += $c; $colDiff[$c] = 1 + [int]$colDiff[$c] } }
        $real += [pscustomobject]@{ Key = $k; Cols = ($cols -join ","); SrcUpd = $x.Upd; Raw = $x.Raw }
      } elseif ($x.T -ne $y.T) { $textOnly++; if ($y.Q -ne $x.Q) { $moreQuotes++ } }
      else { $same++ }
    }
    foreach ($k in $b.Keys) { if (-not $a.ContainsKey($k)) { $onlyB += $k } }
    # Mã từng cột trên toàn bảng
    $colAgg = @()
    $allCols = @(); foreach ($v in @($a.Values) + @($b.Values)) { $allCols += $v.Cols.Keys }; $allCols = @($allCols | Select-Object -Unique | Sort-Object)
    foreach ($c in $allCols) {
      $ha = (@($a.Keys | Sort-Object | ForEach-Object { "$_=" + $a[$_].Cols[$c] }) -join ";")
      $hb = (@($b.Keys | Sort-Object | ForEach-Object { "$_=" + $b[$_].Cols[$c] }) -join ";")
      if ($ha -ne $hb) { $colAgg += $c }
    }
    $nReal = $real.Count + $onlyA.Count + $onlyB.Count
    $totalReal += $nReal
    if (-not $tb.PkExpr) {
      # Không có khóa chính: ghép theo nguyên dòng – một dòng bị sửa hiện thành 1 "chỉ ở nguồn" + 1 "chỉ ở khôi phục"; không quy được ra cột
      $summary += [pscustomobject]@{ Bang = "$($tb.Name) (không khóa chính)"; Nguon = $a.Count; KhoiPhuc = $b.Count; ChiONguon = $onlyA.Count; ChiOKhoiPhuc = $onlyB.Count; KhacThat = "-"; ChiKhacCachIn = $textOnly; GiongHet = $same }
      [void]$lines.Add("$($tb.Name): không có khóa chính – so theo nguyên dòng; dòng bị sửa được đếm ở cả 'chỉ ở nguồn' và 'chỉ ở khôi phục', không xác định được cột.")
      continue
    }
    $summary += [pscustomobject]@{ Bang = $tb.Name; Nguon = $a.Count; KhoiPhuc = $b.Count; ChiONguon = $onlyA.Count; ChiOKhoiPhuc = $onlyB.Count; KhacThat = $real.Count; ChiKhacCachIn = $textOnly; GiongHet = $same }
    if ($textOnly) { [void]$lines.Add("$($tb.Name): $textOnly dòng chỉ khác cách in bản ghi kiểu cũ (x::text), dữ liệu từng cột giống hệt; $moreQuotes dòng trong đó có số dấu ngoặc kép khác nhau.") }
    if ($colAgg.Count) { [void]$lines.Add("$($tb.Name): cột có mã toàn cột khác nhau: $($colAgg -join ', ')") } else { [void]$lines.Add("$($tb.Name): mã toàn cột: mọi cột giống hệt.") }
    if ($nReal) {
      [void]$lines.Add("$($tb.Name): số dòng khác theo cột: " + ((@($colDiff.Keys | Sort-Object | ForEach-Object { "$_=" + $colDiff[$_] })) -join ", "))
      if ($backupAt) {
        $late = @($real | Where-Object { $_.SrcUpd -and ([DateTimeOffset]::Parse($_.SrcUpd, [Globalization.CultureInfo]::InvariantCulture) -gt $backupAt) }).Count
        [void]$lines.Add("$($tb.Name): trong $($real.Count) dòng khác thật, $late dòng có updated_at ở nguồn SAU thời điểm sao lưu (nguồn đã được sửa sau khi sao lưu).")
      }
      foreach ($r in ($real | Select-Object -First 20)) {
        $id = $r.Key.Substring(0, 12); if ($withKeys -and $r.Raw) { $id = $r.Raw }
        [void]$lines.Add("  khác: khóa $id | cột: $($r.Cols)")
      }
      foreach ($k in ($onlyA | Select-Object -First 10)) { [void]$lines.Add("  chỉ có ở nguồn: khóa $($k.Substring(0, 12))") }
      foreach ($k in ($onlyB | Select-Object -First 10)) { [void]$lines.Add("  chỉ có ở khôi phục: khóa $($k.Substring(0, 12))") }
    }
  }
  $tableText = ($summary | Format-Table -AutoSize | Out-String -Width 220)
  Write-Host $tableText
  foreach ($l in $lines) { Write-Host "  $l" }
  $reportLines.Value = @($lines) + @("") + @($tableText)
  return $totalReal
}

function Assert-LocalServer([hashtable]$t, [hashtable]$conn) {
  $probe = (Invoke-Sql $t $conn "select coalesce(host(inet_server_addr()), 'socket') || chr(9) || (select count(*) from pg_namespace where nspname in ('auth','storage','supabase_functions','extensions','graphql','realtime'))" "disable" "postgres")[0] -split "`t"
  if (@("socket", "127.0.0.1", "::1") -notcontains $probe[0]) { Fail "Máy chủ trả lời từ địa chỉ $($probe[0]) – không phải PostgreSQL cài trên máy này. Từ chối." }
  if ($probe[1] -ne "0") { Fail "Máy chủ đích có các schema hệ thống của Supabase – có thể là máy chủ thật. Từ chối." }
}

function Do-Compare {
  $t = Get-Tools
  Say "== Đối chiếu từng dòng: CSDL nguồn ↔ bản khôi phục thử '$RestoreDbName' (CHỈ ĐỌC cả hai phía) ==" "Cyan"
  Say "Bảng: $Table. Không in nội dung dữ liệu – chỉ số đếm, tên cột và mã băm của khóa."
  $meta = $null; $backupAt = $null
  if ($BackupFile) {
    $mf = [IO.Path]::ChangeExtension($BackupFile, ".meta.json")
    if (Test-Path -LiteralPath $mf) {
      $meta = Get-Content -LiteralPath $mf -Raw -Encoding UTF8 | ConvertFrom-Json
      # PowerShell 7 tự đổi chuỗi ngày ISO thành DateTime; PowerShell 5.1 giữ chuỗi → đọc theo chuẩn ISO, không theo ngôn ngữ máy
      if ($meta.createdAt -is [datetime]) { $backupAt = [DateTimeOffset]$meta.createdAt }
      else { $backupAt = [DateTimeOffset]::Parse([string]$meta.createdAt, [Globalization.CultureInfo]::InvariantCulture, [Globalization.DateTimeStyles]::RoundtripKind) }
    }
  }
  $src = Read-Connection "Kết nối CSDL NGUỒN (Supabase) – chỉ đọc" "" "5432" "postgres" "postgres" -AllowUri
  Assert-SourcePort $src.Port
  Say "Bản khôi phục thử trên máy này (cùng thông tin đã dùng ở -Mode RestoreTest):"
  $dst = Read-Connection "PostgreSQL trên máy này (bản khôi phục thử)" "localhost" "5432" "postgres" "postgres"
  Assert-SafeTarget $dst $meta $RestoreDbName
  Assert-LocalServer $t $dst
  $desc = Invoke-Sql $t $dst "select coalesce(shobj_description(oid, 'pg_database'), '') from pg_database where datname = '$RestoreDbName'" "disable" "postgres"
  if (-not $desc -or $desc[0] -ne $RestoreMarker) { Fail "Không thấy CSDL khôi phục thử '$RestoreDbName' do công cụ tạo trên máy này." }
  $rl = $null
  $n = Invoke-Compare $t $src $SourceSslMode $src.Db $dst $RestoreDbName $Table $backupAt ([bool]$ShowKeys) ([ref]$rl)
  $stamp = Get-Date -Format "yyyyMMdd-HHmm"
  $repDir = $PSScriptRoot; if ($BackupFile) { $repDir = Split-Path $BackupFile -Parent }
  $rep = Join-Path $repDir "compare-$stamp.report.txt"
  $head = @("ĐỐI CHIẾU TỪNG DÒNG EDULINGUA (chỉ đọc)", "Thời điểm: $((Get-Date).ToString('dd/MM/yyyy HH:mm:ss'))", "Công cụ: $ScriptVersion", "Nguồn: $(Mask-Host $src.Host) | Khôi phục: $($dst.Host) / $RestoreDbName | Bảng: $Table", "")
  if ($meta) { $head += "Bản sao lưu: $(Split-Path $BackupFile -Leaf), tạo lúc $($backupAt.ToString('o'))"; $head += "" }
  ($head + $rl + @("", "Không chứa: mật khẩu, chuỗi kết nối, nội dung dữ liệu (khóa chỉ in dạng mã băm trừ khi dùng -ShowKeys).")) | Out-File -Encoding utf8 -FilePath $rep
  Say "Báo cáo: $rep"
  if ($n -eq 0) { Say "KHÔNG có dòng khác về dữ liệu giữa nguồn HIỆN TẠI và bản khôi phục. (Đây là kết quả chẩn đoán, không thay cho -Mode RestoreTest.)" "Green" }
  else { Say "Có $n dòng khác về dữ liệu (xem báo cáo). Nếu updated_at ở nguồn sau thời điểm sao lưu thì đó là dữ liệu sửa sau khi sao lưu." "Yellow"; exit 1 }
}

# ---------------- Diễn tập migration trên bản khôi phục (RehearseMigration) – CHỈ PostgreSQL trên máy này ----------------
# Tạo CSDL diễn tập RIÊNG (sao từ CSDL khôi phục thử đã xác minh, không sửa CSDL đó, không sửa file sao lưu), mô phỏng quyền như
# production (bảng thuộc edulingua_app; người chạy giống tài khoản postgres của Supabase: CREATEROLE, đọc mọi dữ liệu qua
# pg_read_all_data, với edulingua_app chỉ có quyền quản trị – không SET, không kế thừa), rồi chạy ĐÚNG file nâng cấp sẽ dùng
# trên production và kiểm tra trước/sau. Không kết nối Supabase.
$RehearsalMarker = "EduLingua: CSDL dien tap migration - duoc phep xoa"
$RoleMarker = "EduLingua: vai tro dien tap - duoc phep xoa"
$RunnerRole = "edulingua_dientap_postgres"
$UpgradeSqlSha256 = "49123c60d32453ed2c8f407aad66aa093548310ce3a32f3e3020fbcf132297ca"
$DataCheckSql = @'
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
'@
$PostCheckSql = @'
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
'@
$PermSnapshotSql = @'
select 'bang ' || n.nspname || '.' || c.relname || ' (' || c.relkind::text || ')' || chr(9) || pg_get_userbyid(c.relowner) || ' ' || coalesce(c.relacl::text, '-')
from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname in ('public', 'drizzle') and c.relkind in ('r', 'p', 'S', 'v', 'm')
union all select 'kieu ' || t.typname || chr(9) || pg_get_userbyid(t.typowner) || ' ' || coalesce(t.typacl::text, '-')
from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typtype = 'e'
union all select 'schema ' || nspname || chr(9) || pg_get_userbyid(nspowner) || ' ' || coalesce(nspacl::text, '-') from pg_namespace where nspname in ('public', 'drizzle')
union all select 'csdl' || chr(9) || coalesce(datacl::text, '-') from pg_database where datname = current_database()
union all select 'mac dinh ' || pg_get_userbyid(defaclrole) || '/' || coalesce(n.nspname, '*') || '/' || defaclobjtype::text || chr(9) || defaclacl::text
from pg_default_acl d left join pg_namespace n on n.oid = d.defaclnamespace
union all select 'thanh vien ' || u.rolname || ' -> ' || g.rolname || chr(9) || 'admin=' || m.admin_option || ' inherit=' || m.inherit_option || ' set=' || m.set_option || ' cap_boi=' || pg_get_userbyid(m.grantor)
from pg_auth_members m join pg_roles g on g.oid = m.roleid join pg_roles u on u.oid = m.member
where u.rolname in ('edulingua_app', '__RUNNER__') or g.rolname = 'edulingua_app';
'@

function ConvertTo-KeyMap($lines) {
  $map = @{}
  foreach ($l in $lines) { $p = $l -split "`t", 2; if ($p.Count -eq 2) { $map[$p[0]] = $p[1] } }
  return $map
}

# Chạy lệnh với danh nghĩa tài khoản mô phỏng (SET SESSION AUTHORIZATION – như đăng nhập bằng tài khoản đó)
function Invoke-AsRole([hashtable]$t, [hashtable]$conn, [string]$db, [string]$role, [string]$sql) {
  # Thông báo lỗi bằng tiếng Anh (không phụ thuộc ngôn ngữ cài đặt máy) để nhận đúng lỗi "lock timeout"
  return Invoke-Sql $t $conn ("set lc_messages to 'C';`nset session authorization $role;`n" + $sql) "disable" $db
}

function Do-RehearseMigration {
  Say "== DIỄN TẬP MIGRATION 0016 + 0017 TRÊN BẢN KHÔI PHỤC (chỉ PostgreSQL trên máy này) ==" "Cyan"
  Say "Không kết nối Supabase. Không sửa file sao lưu và CSDL khôi phục thử đã xác minh – diễn tập trên một CSDL sao riêng."
  $t = Get-Tools
  $results = New-Object System.Collections.ArrayList
  $script:rhStop = $false
  function RStep([string]$name, [scriptblock]$body, [switch]$Critical) {
    if ($script:rhStop) { [void]$results.Add([pscustomobject]@{ Buoc = $name; KetQua = "BỎ QUA"; GhiChu = "dừng do bước trước lỗi" }); return }
    $script:QuietFail = $true
    try { $note = & $body; $script:QuietFail = $false; [void]$results.Add([pscustomobject]@{ Buoc = $name; KetQua = "ĐẠT"; GhiChu = "$note" }); Ok "$name – $note" }
    catch { $script:QuietFail = $false; [void]$results.Add([pscustomobject]@{ Buoc = $name; KetQua = "KHÔNG ĐẠT"; GhiChu = $_.Exception.Message }); Write-Host ("  [X] $name – " + $_.Exception.Message) -ForegroundColor Red; if ($Critical) { $script:rhStop = $true } }
  }
  if (-not $BackupFile) { Fail "Chỉ ra file sao lưu đã khôi phục thử đạt: -BackupFile `"C:\EduLingua-SaoLuu\....dump`"" }
  $sqlFile = $UpgradeSqlFile; if (-not $sqlFile) { $sqlFile = Join-Path $PSScriptRoot "nang-cap-0016-0017.sql" }
  $srcDb = $RestoreDbName
  $dtDb = $RehearsalDbName
  if ($srcDb -cnotmatch '^edulingua_restore_test[a-z0-9_]*$') { Fail "Tên CSDL khôi phục thử phải bắt đầu bằng 'edulingua_restore_test' (chữ thường, số, _)." }
  if ($dtDb -cnotmatch '^edulingua_restore_test[a-z0-9_]*$' -or $dtDb -eq $srcDb) { Fail "Tên CSDL diễn tập phải bắt đầu bằng 'edulingua_restore_test' (chữ thường) và khác CSDL khôi phục thử." }
  $dir = Get-OutDir
  $pw = $null
  if ($env:EDULINGUA_LOCAL_PGPASSWORD) { $pw = ConvertTo-SecureString $env:EDULINGUA_LOCAL_PGPASSWORD -AsPlainText -Force }
  else { $pw = Read-Host "Mật khẩu tài khoản '$LocalUser' của PostgreSQL trên MÁY NÀY (cổng $LocalPort) – không phải mật khẩu Supabase" -AsSecureString }
  $L = @{ Host = $LocalHost; Port = $LocalPort; User = $LocalUser; Db = "postgres"; Password = $pw }
  $created = @{ Db = $false }
  $before = @{}; $after = @{}
  $sw = $null
  try {
    RStep "Máy chủ là PostgreSQL trên máy này, tài khoản quản trị" {
      Assert-SafeTarget $L $null $dtDb
      Assert-LocalServer $t $L
      $r = (Invoke-Sql $t $L "select current_setting('server_version') || chr(9) || (select rolsuper::text from pg_roles where rolname = current_user)" "disable" "postgres")[0] -split "`t"
      if ($r[1] -ne "true") { throw "tài khoản '$LocalUser' không phải quản trị (superuser) của PostgreSQL máy này – cần để mô phỏng quyền" }
      if ([int](($r[0] -split '\.')[0]) -lt 16) { throw "cần PostgreSQL 16 trở lên trên máy này để mô phỏng quyền như Supabase (đang là $($r[0]))" }
      "PostgreSQL $($r[0]) tại $($LocalHost):$LocalPort"
    } -Critical
    RStep "File sao lưu nguyên vẹn (SHA-256) – chỉ đọc" { $script:QuietFail = $true; Assert-BackupIntegrity $BackupFile; "khớp" } -Critical
    RStep "File nâng cấp đúng bản đã kiểm duyệt (SHA-256)" {
      if (-not (Test-Path -LiteralPath $sqlFile)) { throw "không thấy $sqlFile – tải nang-cap-0016-0017.sql vào cùng thư mục với công cụ" }
      $h = (Get-FileHash -Algorithm SHA256 -LiteralPath $sqlFile).Hash.ToLower()
      if ($h -ne $UpgradeSqlSha256) { throw "SHA-256 của file nâng cấp ($h) khác bản đã kiểm duyệt ($UpgradeSqlSha256) – tải lại đúng file" }
      $c = [IO.File]::ReadAllText($sqlFile)
      if ($c -notmatch "SET LOCAL lock_timeout = '5s';") { throw "file không có lock_timeout" }
      "$($h.Substring(0,16))… có lock_timeout 5 giây"
    } -Critical
    RStep "CSDL khôi phục thử '$srcDb' (do công cụ tạo) có trên máy" {
      $d = Invoke-Sql $t $L "select coalesce(shobj_description(oid, 'pg_database'), '') || chr(9) || datctype from pg_database where datname = '$srcDb'" "disable" "postgres"
      if (-not $d -or ($d[0] -split "`t")[0] -ne $RestoreMarker) { throw "không thấy CSDL khôi phục thử '$srcDb' do công cụ tạo" }
      "LC_CTYPE " + ($d[0] -split "`t")[1]
    } -Critical
    RStep "Tạo CSDL diễn tập riêng '$dtDb' sao từ '$srcDb'" {
      $ex = Invoke-Sql $t $L "select coalesce(shobj_description(oid, 'pg_database'), '') from pg_database where datname = '$dtDb'" "disable" "postgres"
      if ($ex) {
        if ($ex[0] -ne $RehearsalMarker) { throw "CSDL '$dtDb' đã có nhưng không do công cụ diễn tập tạo – không xóa; chọn tên khác bằng -RehearsalDbName" }
        $null = Invoke-Sql $t $L "drop database `"$dtDb`" with (force)" "disable" "postgres"
      }
      # Vai trò mô phỏng còn lại từ lần trước (do công cụ tạo) → xóa để làm lại từ trạng thái sạch
      foreach ($rn in @($RunnerRole, "edulingua_app")) {
        $rc = Invoke-Sql $t $L "select coalesce(shobj_description(oid, 'pg_authid'), '') from pg_roles where rolname = '$rn'" "disable" "postgres"
        if ($rc -and $rc[0] -eq $RoleMarker) { try { $null = Invoke-Sql $t $L "drop role `"$rn`"" "disable" "postgres" } catch { } }
      }
      $busy = (Invoke-Sql $t $L "select count(*) from pg_stat_activity where datname = '$srcDb' and backend_type = 'client backend'" "disable" "postgres")[0]
      if ($busy -ne "0") { throw "đang có $busy kết nối tới '$srcDb' (vd pgAdmin) – đóng lại rồi chạy lại; công cụ không ngắt kết nối của bạn" }
      $null = Invoke-Sql $t $L "create database `"$dtDb`" with template = `"$srcDb`"" "disable" "postgres"
      $created.Db = $true
      $null = Invoke-Sql $t $L "comment on database `"$dtDb`" is '$RehearsalMarker'" "disable" "postgres"
      "đã tạo (CSDL '$srcDb' không bị sửa)"
    } -Critical
    RStep "CSDL diễn tập giống hệt số liệu lúc sao lưu" {
      $cf = [IO.Path]::ChangeExtension($BackupFile, ".counts.csv")
      if (-not (Test-Path -LiteralPath $cf)) { throw "thiếu $(Split-Path $cf -Leaf)" }
      $sc = @(Import-Csv -LiteralPath $cf)
      $algo = "record-text"; if (($sc[0].PSObject.Properties.Name -contains "Algo") -and $sc[0].Algo) { $algo = $sc[0].Algo }
      $now = Get-Counts $t $L "disable" $dtDb $algo
      $d = Compare-CountSets $sc $now
      if ($d.Count) { throw "khác ở: $($d -join ', ')" }
      "$($sc.Count)/$($sc.Count) bảng, $((($sc | Measure-Object Rows -Sum).Sum)) dòng (mã $algo)"
    } -Critical
    RStep "Trạng thái trước: 16 migration, cuối là 0015, chưa có bảng mới" {
      $r = (Invoke-Sql $t $L "select count(*) || chr(9) || max(created_at) || chr(9) || (to_regclass('public.review_events') is null)::text from drizzle.__drizzle_migrations" "disable" $dtDb)[0] -split "`t"
      if ($r[0] -ne "16" -or $r[1] -ne "1797948810638" -or $r[2] -ne "true") { throw "trạng thái không như production: $($r -join ' | ')" }
      "16 migration, cuối 0015"
    } -Critical
    RStep "Mô phỏng quyền production" {
      # Vai trò trùng tên có sẵn mà không do công cụ tạo: không dùng (tránh cấp quyền lên vai trò của bạn); edulingua_app có sẵn phải giống production
      $rr = Invoke-Sql $t $L "select coalesce(shobj_description(oid, 'pg_authid'), '') from pg_roles where rolname = '$RunnerRole'" "disable" "postgres"
      if ($rr -and $rr[0] -ne $RoleMarker) { throw "đã có vai trò '$RunnerRole' không do công cụ tạo – không dùng; đổi tên hoặc xóa vai trò đó rồi chạy lại" }
      $ea = Invoke-Sql $t $L "select rolsuper::text || chr(9) || rolbypassrls::text || chr(9) || rolcreaterole::text from pg_roles where rolname = 'edulingua_app'" "disable" "postgres"
      if ($ea -and $ea[0] -ne "false`tfalse`tfalse") { throw "vai trò edulingua_app có sẵn trên máy này có quyền khác production (superuser/bypassrls/createrole) – kết quả diễn tập sẽ không đáng tin" }
      $setup = @'
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'edulingua_app') then
    create role edulingua_app nologin; comment on role edulingua_app is '__ROLE_MARKER__';
  end if;
  if not exists (select 1 from pg_roles where rolname = '__RUNNER__') then
    create role __RUNNER__ nologin createrole; comment on role __RUNNER__ is '__ROLE_MARKER__';
  end if;
end $$;
grant pg_read_all_data to __RUNNER__;
grant edulingua_app to __RUNNER__ with admin true, inherit false, set false;
alter schema drizzle owner to edulingua_app;
grant usage, create on schema public to edulingua_app;
grant create on database "__DB__" to edulingua_app;
do $$ declare r record; begin
  for r in select format('%I.%I', n.nspname, c.relname) q from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname in ('public', 'drizzle') and c.relkind in ('r', 'p') loop
    execute 'alter table ' || r.q || ' owner to edulingua_app';
  end loop;
  for r in select format('%I.%I', n.nspname, t.typname) q from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typtype = 'e' loop
    execute 'alter type ' || r.q || ' owner to edulingua_app';
  end loop;
end $$;
'@
      $setup = $setup.Replace("__RUNNER__", $RunnerRole).Replace("__ROLE_MARKER__", $RoleMarker).Replace("__DB__", $dtDb)
      $null = Invoke-Sql $t $L $setup "disable" $dtDb
      $chk = (Invoke-Sql $t $L "select (select count(*) from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname in ('public','drizzle') and c.relkind = 'r' and pg_get_userbyid(c.relowner) <> 'edulingua_app') || chr(9) || pg_has_role('$RunnerRole', 'edulingua_app', 'SET')::text || chr(9) || pg_has_role('$RunnerRole', 'edulingua_app', 'USAGE')::text || chr(9) || (select rolsuper::text from pg_roles where rolname = '$RunnerRole')" "disable" $dtDb)[0] -split "`t"
      if ($chk[0] -ne "0" -or $chk[1] -ne "false" -or $chk[2] -ne "false" -or $chk[3] -ne "false") { throw "mô phỏng chưa đúng: $($chk -join ' | ')" }
      "mọi bảng thuộc edulingua_app; người chạy '$RunnerRole' không phải quản trị, không SET/không kế thừa edulingua_app, đọc dữ liệu qua pg_read_all_data"
    } -Critical
    RStep "Ghi nhận trước: quyền, dấu vân tay dữ liệu, câu sai đã/chưa khắc phục" {
      $before.Perm = ConvertTo-KeyMap (Invoke-Sql $t $L $PermSnapshotSql.Replace("__RUNNER__", $RunnerRole) "disable" $dtDb)
      $before.Data = ConvertTo-KeyMap ((Invoke-Sql $t $L $DataCheckSql "disable" $dtDb) | ForEach-Object { ($_ -split "`t", 2) -join "`t" })
      $m = (Invoke-Sql $t $L "select count(*) || chr(9) || count(*) filter (where resolved) || chr(9) || count(*) filter (where not resolved) from public.mistake_entries" "disable" $dtDb)[0] -split "`t"
      $before.Total = [int]$m[0]; $before.Resolved = [int]$m[1]; $before.Open = [int]$m[2]
      $before.OldMig = (Invoke-Sql $t $L "select md5(string_agg(id || ':' || hash || ':' || created_at, '|' order by id)) from drizzle.__drizzle_migrations where created_at <= 1797948810638" "disable" $dtDb)[0]
      if ($before.Data.Count -lt 2 -or $before.Perm.Count -lt 5) { throw "ảnh chụp trước quá ít mục ($($before.Data.Count) bảng, $($before.Perm.Count) quyền) – không đáng tin" }
      "$($before.Perm.Count) mục quyền, $($before.Data.Count) bảng; câu sai: $($m[0]) (đã khắc phục $($m[1]), chưa $($m[2]))"
    } -Critical
    RStep "lock_timeout: bảng đang bị giữ khóa → file nâng cấp dừng sạch, không đổi gì" {
      $holdSql = Join-Path (Get-AsciiTempDir) ("edulingua-khoa-" + [Guid]::NewGuid().ToString("N") + ".sql")
      [IO.File]::WriteAllText($holdSql, "set application_name = 'edulingua-dientap-khoa';`nbegin;`nlock table public.mistake_entries in access share mode;`nselect pg_sleep(45);`nrollback;`n", (New-Object System.Text.UTF8Encoding($false)))
      # Phiên giữ khóa: tiến trình psql riêng; biến môi trường chỉ gán cho tiến trình con (không đổi môi trường của công cụ)
      $psi = New-Object System.Diagnostics.ProcessStartInfo
      $psi.FileName = $t.Psql
      $psi.Arguments = "-X -q -f `"$holdSql`""
      $psi.UseShellExecute = $false; $psi.CreateNoWindow = $true; $psi.RedirectStandardError = $true; $psi.RedirectStandardOutput = $true
      foreach ($k in @("PGHOSTADDR", "PGSERVICE", "PGSERVICEFILE", "PGPASSFILE")) { if ($psi.EnvironmentVariables.ContainsKey($k)) { $psi.EnvironmentVariables.Remove($k) } }
      $psi.EnvironmentVariables["PGHOST"] = $L.Host; $psi.EnvironmentVariables["PGPORT"] = $L.Port; $psi.EnvironmentVariables["PGUSER"] = $L.User
      $psi.EnvironmentVariables["PGDATABASE"] = $dtDb; $psi.EnvironmentVariables["PGSSLMODE"] = "disable"; $psi.EnvironmentVariables["PGCONNECT_TIMEOUT"] = "20"
      $psi.EnvironmentVariables["PGPASSWORD"] = ConvertTo-Plain $L.Password
      $proc = [System.Diagnostics.Process]::Start($psi)
      $psi.EnvironmentVariables["PGPASSWORD"] = ""
      $errTask = $proc.StandardError.ReadToEndAsync(); $null = $proc.StandardOutput.ReadToEndAsync()
      try {
        $held = $false
        for ($i = 0; $i -lt 30 -and -not $held; $i++) {
          Start-Sleep -Milliseconds 500
          $n = (Invoke-Sql $t $L "select count(*) from pg_locks l join pg_stat_activity a on a.pid = l.pid where a.application_name = 'edulingua-dientap-khoa' and l.relation = 'public.mistake_entries'::regclass and l.granted" "disable" $dtDb)[0]
          $held = ($n -ne "0")
        }
        if (-not $held) {
          $why = ""; if ($proc.HasExited) { $why = " (psql đã thoát, mã $($proc.ExitCode): " + (($errTask.Result -split "`n" | Select-Object -First 2) -join " ") + ")" }
          throw "không tạo được phiên giữ khóa để thử$why"
        }
        $refused = $false; $msg = ""
        $sw0 = [Diagnostics.Stopwatch]::StartNew()
        try { $null = Invoke-AsRole $t $L $dtDb $RunnerRole ([IO.File]::ReadAllText($sqlFile)) } catch { $refused = $true; $msg = $_.Exception.Message }
        $sw0.Stop()
        if (-not $refused) { throw "file nâng cấp KHÔNG dừng dù bảng đang bị giữ khóa" }
        if ($msg -notmatch 'lock timeout|khóa') { throw "dừng nhưng không do lock_timeout: $msg" }
      } finally {
        try { $null = Invoke-Sql $t $L "select pg_terminate_backend(pid) from pg_stat_activity where application_name = 'edulingua-dientap-khoa'" "disable" "postgres" } catch { }
        if ($proc -and -not $proc.HasExited) { try { $proc.Kill() } catch { } }
        Remove-Item -LiteralPath $holdSql -Force -ErrorAction SilentlyContinue
      }
      $r = (Invoke-Sql $t $L "select count(*) || chr(9) || (to_regclass('public.review_events') is null)::text from drizzle.__drizzle_migrations" "disable" $dtDb)[0] -split "`t"
      $p = ConvertTo-KeyMap (Invoke-Sql $t $L $PermSnapshotSql.Replace("__RUNNER__", $RunnerRole) "disable" $dtDb)
      $permSame = ($p.Count -eq $before.Perm.Count) -and -not (@($before.Perm.Keys | Where-Object { $p[$_] -ne $before.Perm[$_] }).Count)
      if ($r[0] -ne "16" -or $r[1] -ne "true" -or -not $permSame) { throw "sau khi dừng vẫn có thay đổi: $($r -join ' | '), quyền giữ nguyên: $permSame" }
      "dừng sau $([math]::Round($sw0.Elapsed.TotalSeconds,1)) giây do lock timeout; vẫn 16 migration, quyền không đổi"
    } -Critical
    RStep "Chạy file nâng cấp (người chạy mô phỏng tài khoản postgres của Supabase)" {
      $script:rhSw = [Diagnostics.Stopwatch]::StartNew()
      $out = Invoke-AsRole $t $L $dtDb $RunnerRole ([IO.File]::ReadAllText($sqlFile))
      $script:rhSw.Stop()
      if (-not (@($out) -match 'Xong: đã nâng cấp 0016_smart_review, 0017_review_legacy').Count) { throw "không thấy thông báo hoàn tất: $(@($out) -join ' ')" }
      "xong trong $([math]::Round($script:rhSw.Elapsed.TotalSeconds,2)) giây"
    } -Critical
    RStep "Sổ migration 16 → 18, cuối là 0017" {
      $r = (Invoke-Sql $t $L "select count(*) || chr(9) || max(created_at) from drizzle.__drizzle_migrations" "disable" $dtDb)[0] -split "`t"
      if ($r[0] -ne "18" -or $r[1] -ne "1798381195204") { throw "$($r -join ' | ')" }
      "18 migration"
    }
    RStep "Dữ liệu cũ bảo toàn: mọi bảng cùng số dòng và dấu vân tay" {
      $after.Data = ConvertTo-KeyMap ((Invoke-Sql $t $L $DataCheckSql "disable" $dtDb) | ForEach-Object { ($_ -split "`t", 2) -join "`t" })
      $diff = @()
      foreach ($k in $before.Data.Keys) { if ($k -ne "drizzle.__drizzle_migrations" -and $after.Data[$k] -ne $before.Data[$k]) { $diff += $k } }
      $oldMig = (Invoke-Sql $t $L "select md5(string_agg(id || ':' || hash || ':' || created_at, '|' order by id)) from drizzle.__drizzle_migrations where created_at <= 1797948810638" "disable" $dtDb)[0]
      if ($oldMig -ne $before.OldMig) { $diff += "16 bản ghi migration cũ" }
      foreach ($k in $after.Data.Keys) { if (-not $before.Data.ContainsKey($k) -and $k -notlike "public.review_events*") { $diff += "$k (mới)" } }
      if ($diff.Count) { throw "khác ở: $($diff -join ', ')" }
      $re = @($after.Data.Keys | Where-Object { $_ -like "public.review_events*" })
      if ($re.Count -ne 1 -or ($after.Data[$re[0]] -split "`t")[0] -ne "0") { throw "bảng review_events không như mong đợi" }
      "$($before.Data.Count - 1)/$($before.Data.Count - 1) bảng cũ giống hệt; thêm review_events (0 dòng)"
    }
    RStep "Kiểm tra sau (kiem-tra-sau-0016-0017.sql, chạy như tài khoản postgres)" {
      $rows = Invoke-AsRole $t $L $dtDb $RunnerRole $PostCheckSql
      $bad = @($rows | Where-Object { ($_ -split "`t")[1] -ne "DAT" })
      if ($bad.Count -or $rows.Count -lt 8) { throw ("không đạt: " + (($bad | ForEach-Object { ($_ -split "`t")[0] }) -join "; ")) }
      "$($rows.Count)/$($rows.Count) DAT"
    }
    RStep "Câu đã/chưa khắc phục theo số liệu thật" {
      $m = (Invoke-Sql $t $L "select count(*) filter (where review_origin = 'LEGACY') || chr(9) || count(*) filter (where review_enrolled_at is null) || chr(9) || count(*) filter (where review_enrolled_at is not null) || chr(9) || count(*) filter (where next_review_at is distinct from updated_at) || chr(9) || count(*) filter (where resolved and review_enrolled_at is not null) || chr(9) || count(*) filter (where not resolved and review_enrolled_at is null) from public.mistake_entries" "disable" $dtDb)[0] -split "`t"
      if ([int]$m[0] -ne $before.Total -or [int]$m[1] -ne $before.Resolved -or [int]$m[2] -ne $before.Open -or $m[3] -ne "0" -or $m[4] -ne "0" -or $m[5] -ne "0") { throw "không khớp: LEGACY $($m[0])/$($before.Total), ngoài lịch $($m[1])/$($before.Resolved), vào lịch $($m[2])/$($before.Open), lệch next_review $($m[3])" }
      "$($before.Total) câu LEGACY; $($before.Resolved) câu đã khắc phục ở ngoài lịch ôn; $($before.Open) câu chưa khắc phục vào lịch ôn ngay"
    }
    RStep "Quyền đã có trước được giữ nguyên; quyền tạm đã thu hồi" {
      $after.Perm = ConvertTo-KeyMap (Invoke-Sql $t $L $PermSnapshotSql.Replace("__RUNNER__", $RunnerRole) "disable" $dtDb)
      $chg = @($before.Perm.Keys | Where-Object { $after.Perm[$_] -ne $before.Perm[$_] })
      $new = @($after.Perm.Keys | Where-Object { -not $before.Perm.ContainsKey($_) })
      $badNew = @($new | Where-Object { $_ -ne "bang public.review_events (r)" })
      if ($chg.Count -or $badNew.Count) { throw ("đổi: " + ($chg -join ', ') + " | mới ngoài dự kiến: " + ($badNew -join ', ')) }
      if ($after.Perm["bang public.review_events (r)"] -ne "edulingua_app -") { throw "review_events: $($after.Perm['bang public.review_events (r)'])" }
      if ((Invoke-Sql $t $L "select pg_has_role('$RunnerRole', 'edulingua_app', 'SET')::text" "disable" $dtDb)[0] -ne "false") { throw "quyền tạm SET chưa thu hồi" }
      "$($before.Perm.Count) mục giữ nguyên; review_events thuộc edulingua_app; người chạy không còn SET"
    }
    RStep "Chạy lại lần hai bị từ chối, không đổi gì" {
      $refused = $false; $msg = ""
      try { $null = Invoke-AsRole $t $L $dtDb $RunnerRole ([IO.File]::ReadAllText($sqlFile)) } catch { $refused = $true; $msg = $_.Exception.Message }
      if (-not $refused -or $msg -notmatch '0015_hsg_explanation_detail') { throw "không bị từ chối đúng cách: $msg" }
      $d2 = ConvertTo-KeyMap ((Invoke-Sql $t $L $DataCheckSql "disable" $dtDb) | ForEach-Object { ($_ -split "`t", 2) -join "`t" })
      $p2 = ConvertTo-KeyMap (Invoke-Sql $t $L $PermSnapshotSql.Replace("__RUNNER__", $RunnerRole) "disable" $dtDb)
      if (@($after.Data.Keys | Where-Object { $d2[$_] -ne $after.Data[$_] }).Count -or @($after.Perm.Keys | Where-Object { $p2[$_] -ne $after.Perm[$_] }).Count) { throw "có thay đổi sau lần chạy thứ hai" }
      "từ chối, dữ liệu và quyền không đổi"
    }
    RStep "Rollback ứng dụng: v0.12.1 ghi được trên CSDL mới (thử trong giao dịch, hoàn tác)" {
      $nn = (Invoke-Sql $t $L "select count(*) from information_schema.columns where table_schema = 'public' and table_name in ('exam_questions', 'mistake_entries') and column_name in ('knowledge_group','knowledge_topic','knowledge_set_by','knowledge_set_at','review_stage','next_review_at','last_reviewed_at','correct_streak','review_count','lapse_count','best_stage','mastered_at','review_enrolled_at','review_origin','synced_wrong_count','assisted_until') and is_nullable = 'NO' and column_default is null" "disable" $dtDb)[0]
      if ($nn -ne "0") { throw "$nn cột mới bắt buộc mà không có giá trị mặc định – bản v0.12.1 sẽ không thêm được dòng" }
      $sim = @'
begin;
with u as (
  update public.mistake_entries set wrong_count = wrong_count + 1, resolved = false, updated_at = now()
  where (user_id, question_id) in (select user_id, question_id from public.mistake_entries limit 1) returning 1
), i as (
  insert into public.mistake_entries (user_id, question_id, wrong_count, last_given, resolved)
  select us.id, q.id, 1, 'x', false from public.users us cross join public.exam_questions q
  where not exists (select 1 from public.mistake_entries m where m.user_id = us.id and m.question_id = q.id) limit 1
  returning review_origin, review_enrolled_at, next_review_at, review_stage
)
select (select count(*) from u) || chr(9) || (select count(*) from i) || chr(9) || (select count(*) from public.users us cross join public.exam_questions q where not exists (select 1 from public.mistake_entries m where m.user_id = us.id and m.question_id = q.id))::text || chr(9) ||
  coalesce((select string_agg(review_origin || ',' || (review_enrolled_at is not null)::text || ',' || (next_review_at is not null)::text || ',' || review_stage::text, ';') from i), '-');
rollback;
'@
      $r = (Invoke-AsRole $t $L $dtDb "edulingua_app" $sim)[0] -split "`t"
      if ($before.Total -gt 0 -and $r[0] -ne "1") { throw "bản cũ không cập nhật được câu sai ($($r[0]) dòng)" }
      $free = [int64]$r[2]
      if ($free -gt 0 -and $r[1] -ne "1") { throw "bản cũ không thêm được câu sai mới" }
      if ($r[1] -eq "1" -and $r[3] -ne "LIVE,true,true,0") { throw "dòng do bản cũ thêm có giá trị mặc định sai: $($r[3])" }
      $d3 = ConvertTo-KeyMap ((Invoke-Sql $t $L $DataCheckSql "disable" $dtDb) | ForEach-Object { ($_ -split "`t", 2) -join "`t" })
      if (@($after.Data.Keys | Where-Object { $d3[$_] -ne $after.Data[$_] }).Count) { throw "giao dịch thử chưa được hoàn tác" }
      "mọi cột mới có giá trị mặc định/cho phép trống; bản cũ cập nhật $($r[0]) và thêm $($r[1]) câu sai được (câu mới: LIVE, vào lịch ôn); đã hoàn tác. Chạy thật 2 bản build: CI (compat-rollback-v013)"
    }
  } finally {
    if ($created.Db -and -not $KeepRehearsalDb) {
      try { $null = Invoke-Sql $t $L "drop database if exists `"$dtDb`" with (force)" "disable" "postgres" } catch { Warn "Không xóa được CSDL diễn tập $dtDb" }
      foreach ($rn in @($RunnerRole, "edulingua_app")) {
        try {
          $rc = Invoke-Sql $t $L "select coalesce(shobj_description(oid, 'pg_authid'), '') from pg_roles where rolname = '$rn'" "disable" "postgres"
          if ($rc -and $rc[0] -eq $RoleMarker) { $null = Invoke-Sql $t $L "drop role `"$rn`"" "disable" "postgres" }
        } catch { Warn "Không xóa được vai trò mô phỏng $rn (có thể đang dùng ở CSDL khác) – vô hại, có thể để lại." }
      }
    }
    try {
      $still = (Invoke-Sql $t $L "select count(*) from pg_database where datname = '$srcDb'" "disable" "postgres")[0]
      if ($still -eq "1") { [void]$results.Add([pscustomobject]@{ Buoc = "CSDL khôi phục thử '$srcDb' còn nguyên (chỉ dùng làm mẫu)"; KetQua = "ĐẠT"; GhiChu = "" }) }
      else { [void]$results.Add([pscustomobject]@{ Buoc = "CSDL khôi phục thử '$srcDb' còn nguyên"; KetQua = "KHÔNG ĐẠT"; GhiChu = "không thấy" }) }
    } catch { }
  }
  $fail = @($results | Where-Object { $_.KetQua -ne "ĐẠT" }).Count
  $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
  $rep = Join-Path $dir "dien-tap-migration-$stamp-ps$($PSVersionTable.PSVersion.Major).report.txt"
  $lines = @("DIỄN TẬP MIGRATION 0016 + 0017 TRÊN BẢN KHÔI PHỤC – EDULINGUA", "Thời điểm: $((Get-Date).ToString('dd/MM/yyyy HH:mm:ss'))", "Công cụ: $ScriptVersion", "Máy chủ: PostgreSQL trên máy này ($($LocalHost):$LocalPort) – không kết nối Supabase", "Bản sao lưu: $(Split-Path $BackupFile -Leaf) | CSDL mẫu: $srcDb | CSDL diễn tập: $dtDb" + $(if ($KeepRehearsalDb) { " (giữ lại)" } else { " (đã xóa sau khi xong)" }), "File nâng cấp: $(Split-Path $sqlFile -Leaf) SHA-256 $UpgradeSqlSha256", "Kết quả: $($results.Count - $fail)/$($results.Count) bước đạt", "")
  $lines += ($results | Format-Table -AutoSize -Wrap | Out-String -Width 250)
  $lines += "Giới hạn mô phỏng: tài khoản postgres của Supabase còn là chủ CSDL/schema public và có event trigger, supautils – không tái tạo được trên máy; người chạy mô phỏng có ÍT quyền hơn (theo hướng an toàn)."
  $lines += "Không chứa: mật khẩu, chuỗi kết nối, nội dung dữ liệu (chỉ số đếm và mã băm)."
  $lines | Out-File -Encoding utf8 -FilePath $rep
  Say ""
  $results | Format-Table -AutoSize -Wrap | Out-String -Width 250 | Write-Host
  Say "Báo cáo: $rep"
  if ($fail -eq 0) { Say "DIỄN TẬP ĐẠT: $($results.Count)/$($results.Count) bước. Gửi file báo cáo cho người phụ trách kỹ thuật." "Green" }
  else { Say "DIỄN TẬP CHƯA ĐẠT: $fail bước – gửi file báo cáo cho người phụ trách kỹ thuật. KHÔNG chạy migration production." "Red"; exit 1 }
}

# ---------------- Kiểm tra khóa mã hóa bản ghi âm (CheckRecordingKey) – không hiển thị khóa, không ghi bản giải mã ----------------
# Bản ghi âm: "ELR1" + IV 12 byte + thẻ xác thực 16 byte + dữ liệu (AES-256-GCM, giống src/server/storage.ts).
# Khóa đúng ⇔ giải mã được và thẻ xác thực khớp. Khóa sai → luôn báo lỗi thẻ (không thể "giải mã nhầm").
$GcmNativeSrc = @'
using System;
using System.Runtime.InteropServices;
public static class EduGcm {
  [DllImport("bcrypt.dll")] static extern uint BCryptOpenAlgorithmProvider(out IntPtr h, [MarshalAs(UnmanagedType.LPWStr)] string alg, [MarshalAs(UnmanagedType.LPWStr)] string impl, uint flags);
  [DllImport("bcrypt.dll")] static extern uint BCryptSetProperty(IntPtr h, [MarshalAs(UnmanagedType.LPWStr)] string prop, byte[] input, int len, int flags);
  [DllImport("bcrypt.dll")] static extern uint BCryptGenerateSymmetricKey(IntPtr alg, out IntPtr key, IntPtr obj, int objLen, byte[] secret, int secretLen, uint flags);
  [DllImport("bcrypt.dll")] static extern uint BCryptDecrypt(IntPtr key, byte[] input, int inLen, ref AUTH info, byte[] iv, int ivLen, byte[] output, int outLen, out int result, int flags);
  [DllImport("bcrypt.dll")] static extern uint BCryptDestroyKey(IntPtr key);
  [DllImport("bcrypt.dll")] static extern uint BCryptCloseAlgorithmProvider(IntPtr h, uint flags);
  [StructLayout(LayoutKind.Sequential)]
  struct AUTH {
    public int cbSize; public int dwInfoVersion; public IntPtr pbNonce; public int cbNonce; public IntPtr pbAuthData; public int cbAuthData;
    public IntPtr pbTag; public int cbTag; public IntPtr pbMacContext; public int cbMacContext; public int cbAAD; public long cbData; public int dwFlags;
  }
  // true = giải mã và xác thực đúng; false = sai khóa/dữ liệu hỏng
  public static bool TryDecrypt(byte[] key, byte[] nonce, byte[] tag, byte[] cipher, byte[] plain) {
    IntPtr alg, hKey = IntPtr.Zero;
    if (BCryptOpenAlgorithmProvider(out alg, "AES", null, 0) != 0) throw new Exception("BCryptOpenAlgorithmProvider");
    GCHandle hn = default(GCHandle), ht = default(GCHandle);
    try {
      byte[] mode = System.Text.Encoding.Unicode.GetBytes("ChainingModeGCM\0");
      if (BCryptSetProperty(alg, "ChainingMode", mode, mode.Length, 0) != 0) throw new Exception("BCryptSetProperty");
      if (BCryptGenerateSymmetricKey(alg, out hKey, IntPtr.Zero, 0, key, key.Length, 0) != 0) throw new Exception("BCryptGenerateSymmetricKey");
      hn = GCHandle.Alloc(nonce, GCHandleType.Pinned); ht = GCHandle.Alloc(tag, GCHandleType.Pinned);
      AUTH a = new AUTH();
      a.cbSize = Marshal.SizeOf(typeof(AUTH)); a.dwInfoVersion = 1;
      a.pbNonce = hn.AddrOfPinnedObject(); a.cbNonce = nonce.Length; a.pbTag = ht.AddrOfPinnedObject(); a.cbTag = tag.Length;
      int res;
      uint st = BCryptDecrypt(hKey, cipher, cipher.Length, ref a, null, 0, plain, plain.Length, out res, 0);
      return st == 0;
    } finally {
      if (hn.IsAllocated) hn.Free(); if (ht.IsAllocated) ht.Free();
      if (hKey != IntPtr.Zero) BCryptDestroyKey(hKey);
      BCryptCloseAlgorithmProvider(alg, 0);
    }
  }
}
'@
function Test-RecordingBlob([byte[]]$key, [byte[]]$blob) {
  if ($blob.Length -lt 33 -or [Text.Encoding]::ASCII.GetString($blob, 0, 4) -ne "ELR1") { return "không đúng định dạng bản ghi mã hóa" }
  $nonce = New-Object byte[] 12; [Array]::Copy($blob, 4, $nonce, 0, 12)
  $tag = New-Object byte[] 16; [Array]::Copy($blob, 16, $tag, 0, 16)
  $cipher = New-Object byte[] ($blob.Length - 32); [Array]::Copy($blob, 32, $cipher, 0, $cipher.Length)
  $plain = New-Object byte[] $cipher.Length
  $ok = $false
  try {
    if ("System.Security.Cryptography.AesGcm" -as [type]) {
      $g = New-Object System.Security.Cryptography.AesGcm (, $key)
      try { $g.Decrypt($nonce, $cipher, $tag, $plain); $ok = $true } catch { $ok = $false } finally { $g.Dispose() }
    } else {
      if (-not ("EduGcm" -as [type])) { Add-Type -TypeDefinition $GcmNativeSrc -Language CSharp }
      $ok = [EduGcm]::TryDecrypt($key, $nonce, $tag, $cipher, $plain)
    }
  } finally { [Array]::Clear($plain, 0, $plain.Length) }
  if ($ok) { return "" } else { return "không mở được (sai khóa hoặc file hỏng)" }
}
function ConvertFrom-KeyHex([Security.SecureString]$sec) {
  $hex = (ConvertTo-Plain $sec).Trim()
  try {
    if ($hex -notmatch '^[0-9a-fA-F]{64}$') { Fail "Khóa phải gồm đúng 64 ký tự 0-9/a-f (như biến RECORDING_ENCRYPTION_KEY). Không hiển thị khóa." }
    $b = New-Object byte[] 32
    for ($i = 0; $i -lt 32; $i++) { $b[$i] = [Convert]::ToByte($hex.Substring($i * 2, 2), 16) }
    return , $b
  } finally { $hex = $null }
}
function Do-CheckRecordingKey {
  Say "== KIỂM TRA KHÓA MÃ HÓA BẢN GHI ÂM (không hiển thị khóa, không ghi bản giải mã) ==" "Cyan"
  if (-not $StorageDir -or -not (Test-Path -LiteralPath $StorageDir)) { Fail "Chỉ ra thư mục Storage đã sao lưu: -StorageDir `"C:\EduLingua-SaoLuu\storage-...`"" }
  $files = @(Get-ChildItem -LiteralPath $StorageDir -Recurse -File | Where-Object { $_.Name -ne "manifest-sha256.csv" -and $_.Extension -ne ".csv" })
  if (-not $files.Count) { Fail "Thư mục không có file bản ghi." }
  $sec = $null
  if ($env:EDULINGUA_TEST_RECORDING_KEY) { $sec = ConvertTo-SecureString $env:EDULINGUA_TEST_RECORDING_KEY -AsPlainText -Force }
  else { $sec = Read-Host "Dán khóa RECORDING_ENCRYPTION_KEY từ nơi bạn cất riêng (ô ẩn, không hiện trên màn hình)" -AsSecureString }
  $key = ConvertFrom-KeyHex $sec
  try {
    $sha = [Security.Cryptography.SHA256]::Create()
    $fp = (-join ($sha.ComputeHash($key)[0..3] | ForEach-Object { $_.ToString("x2") }))
    $ok = 0; $bad = @(); $plainFiles = 0
    foreach ($f in $files) {
      $blob = [IO.File]::ReadAllBytes($f.FullName)
      # Chỉ bản ghi âm được mã hóa (bắt đầu "ELR1"); audio truyện, ảnh bìa lưu không mã hóa → bỏ qua, không tính là sai khóa
      if ($blob.Length -lt 4 -or [Text.Encoding]::ASCII.GetString($blob, 0, 4) -ne "ELR1") { $plainFiles++; continue }
      $err = Test-RecordingBlob $key $blob
      if ($err) { $bad += "$($f.Name): $err" } else { $ok++ }
    }
  } finally { [Array]::Clear($key, 0, $key.Length) }
  Say "Dấu vân tay khóa (8 ký tự đầu của SHA-256, KHÔNG phải khóa): $fp – dùng để so các bản cất khác nhau của cùng một khóa."
  if ($plainFiles) { Say "Bỏ qua $plainFiles file không mã hóa (audio truyện, ảnh bìa)." }
  if (($ok + $bad.Count) -eq 0) { Fail "Không có bản ghi âm mã hóa nào trong thư mục để kiểm tra khóa." }
  foreach ($b in $bad) { Warn $b }
  if ($bad.Count -eq 0) { Say "KHÓA ĐÚNG: mở được $ok/$ok bản ghi âm mã hóa đã sao lưu (chỉ kiểm tra, không lưu bản giải mã)." "Green" }
  else { Fail "KHÓA CHƯA ĐÚNG hoặc bản ghi hỏng: mở được $ok/$($ok + $bad.Count) bản ghi mã hóa. Không đổi khóa trên Vercel; xem docs/BACKUP-RESTORE.md Phần F3." }
}

# ---------------- Storage ----------------
# Danh sách file CSDL tham chiếu + kích thước và MD5 (eTag) do Supabase Storage lưu, để đối chiếu bản tải về (chỉ đọc)
$StorageKeysSql = @'
select k.kind || chr(9) || k.key || chr(9) || coalesce((o.metadata->>'size'), '') || chr(9) || coalesce(lower(replace(o.metadata->>'eTag', '"', '')), '')
from (
  select 'story-audio' kind, audio_path key from public.stories where audio_path is not null
  union all select 'reading', file_path from public.story_recordings
  union all select 'word', file_path from public.word_recordings
  union all select 'retell', retell_audio_path from public.story_exercise_attempts where retell_audio_path is not null
  union all select 'tour-guide', file_path from public.tour_guide_talks
  union all select 'discover-cover', cover_path from public.local_lessons where cover_path is not null
) k left join storage.objects o on o.bucket_id = '__BUCKET__' and o.name = k.key
order by k.kind, k.key;
'@
function Get-StorageList([hashtable]$t, [hashtable]$src, [string]$dir) {
  if ($Bucket -notmatch '^[a-z0-9][a-z0-9._-]{0,62}$') { Fail "Tên bucket không hợp lệ." }
  $rows = Invoke-Sql $t $src $StorageKeysSql.Replace("__BUCKET__", $Bucket)
  # Md5 = eTag của Supabase (MD5 nội dung khi tải lên một lần; dạng "…-n" là tải nhiều phần → không dùng để so)
  $list = @($rows | ForEach-Object { $p = $_ -split "`t"; $m = ""; if ($p.Count -ge 4 -and $p[3] -match '^[0-9a-f]{32}$') { $m = $p[3] }; $b = ""; if ($p.Count -ge 3) { $b = $p[2] }; [pscustomobject]@{ Kind = $p[0]; Key = $p[1]; Bytes = $b; Md5 = $m } })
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
  $exp = @(Import-Csv -LiteralPath $csv)
  $hasSrc = ($exp.Count -and ($exp[0].PSObject.Properties.Name -contains "Md5"))
  $man = @(); $missing = @(); $mism = @(); $checked = 0
  foreach ($e in $exp) {
    $p = Join-Path $dir ($e.Key -replace '/', [IO.Path]::DirectorySeparatorChar)
    if (Test-Path -LiteralPath $p) {
      $len = (Get-Item -LiteralPath $p).Length
      $md5 = (Get-FileHash -Algorithm MD5 -LiteralPath $p).Hash.ToLower()
      $man += [pscustomobject]@{ Kind = $e.Kind; Key = $e.Key; Bytes = $len; Sha256 = (Get-FileHash -Algorithm SHA256 -LiteralPath $p).Hash.ToLower(); Md5 = $md5 }
      if ($hasSrc -and $e.Md5) {
        $checked++
        if ([string]$len -ne [string]$e.Bytes -or $md5 -ne $e.Md5) { $mism += $e.Key }
      }
    } else { $missing += $e.Key }
  }
  $man | Export-Csv -NoTypeInformation -Encoding UTF8 -Path (Join-Path $dir "manifest-sha256.csv")
  Ok "$($man.Count)/$($exp.Count) file có trong thư mục; mã SHA-256 lưu ở manifest-sha256.csv."
  if ($missing.Count) { Warn "$($missing.Count) file chưa có: $((($missing | Select-Object -First 5) -join ', '))"; Fail "Sao lưu Storage CHƯA ĐỦ." }
  if (-not $hasSrc) { Warn "Danh sách tạo bằng công cụ cũ – chưa có kích thước/MD5 của nguồn. Chạy lại -Mode StorageList để đối chiếu nội dung với Supabase." }
  else {
    if ($mism.Count) { Fail "$($mism.Count) file KHÁC NGUỒN (kích thước hoặc MD5 khác Supabase): tải lại các file đó." }
    Ok "Đối chiếu nguồn: $checked/$($exp.Count) file khớp kích thước + MD5 với Supabase Storage$(if ($checked -lt $exp.Count) { ' (file còn lại nguồn không có MD5 một phần)' })."
  }
  Say "SAO LƯU STORAGE ĐẠT. Nhớ: bản ghi âm vẫn mã hóa – khóa RECORDING_ENCRYPTION_KEY phải được cất RIÊNG (xem Phần F)." "Green"
}
function Do-StorageVerify {
  if (-not $StorageDir -or -not (Test-Path $StorageDir)) { Fail "Chỉ ra thư mục: -StorageDir `"đường\dẫn`"" }
  Verify-StorageDir (Resolve-Path $StorageDir).Path ""
}

# ---------------- Tự kiểm tra (SelfTest) ----------------
# Chạy toàn bộ quy trình trên PostgreSQL CỦA MÁY NÀY với dữ liệu mẫu tự tạo (không kết nối Supabase, không đụng dữ liệu thật):
# công cụ, mã hóa file, quyền thư mục, sao lưu, SHA-256, file bị sửa/thiếu mã, khôi phục thử + so từng bảng, các lớp chặn nhầm production,
# Storage, không lộ mật khẩu. Dọn sạch CSDL mẫu và thư mục tạm khi xong.
$SelfTestSeedSql = @'
create schema if not exists drizzle;
create table drizzle.__drizzle_migrations (id serial primary key, hash text not null, created_at bigint);
insert into drizzle.__drizzle_migrations (hash, created_at) values ('selftest-a', 1797948810638), ('selftest-b', 1798370162408);
create type public.user_role as enum ('STUDENT', 'TEACHER', 'ADMIN');
create table public.users (id uuid primary key default gen_random_uuid(), full_name text not null, role public.user_role not null, created_at timestamptz not null default now(), score numeric(6,2), meta jsonb, avatar bytea, ratio real);
insert into public.users (full_name, role, score, meta, avatar, ratio, created_at) values
  ('Nguyễn Thị Ánh Dương', 'STUDENT', 8.75, '{"lop": "8A1", "ghi_chu": "Học sinh mẫu – dữ liệu tự tạo 😀"}', '\x00ff10', 0.1, '2026-12-31 23:59:59+07'),
  ('Trần Văn Bảo Khang', 'STUDENT', 6.5, '{"lop": "9A2"}', null, 1.0/3, '2027-01-01 00:00:00+07'),
  ('Lê Thị Lan Anh', 'TEACHER', null, null, null, null, now());
create table public.mistake_entries (id serial primary key, user_id uuid references public.users(id), prompt text, wrong_count int not null default 1, resolved boolean not null default false);
insert into public.mistake_entries (user_id, prompt, wrong_count, resolved) select id, 'Câu ' || g || ': She ___ to school every day.', g, g % 2 = 0 from public.users, generate_series(1, 4) g where role = 'STUDENT';
create table public.empty_table (id int);
-- Mục từ điển: ô một từ KHÔNG có dấu cách chứa byte 0xA0 trong UTF-8 ("nhà"), chữ có dấu khác ("dễ"), IPA, NBSP, chuỗi "null" khác NULL,
-- chuỗi rỗng, dấu ngoặc kép và gạch chéo ngược – đúng loại dữ liệu làm mã kiểu cũ (x::text) lệch giữa Linux và Windows
create table public.dictionary_entries (id uuid primary key default gen_random_uuid(), headword varchar(80) not null, ipa_uk varchar(120) not null, ipa_us varchar(120), meaning_vi text not null, example text, grade smallint, reviewed boolean not null default false, updated_at timestamptz not null default '2026-12-28 10:00:00+00');
insert into public.dictionary_entries (headword, ipa_uk, ipa_us, meaning_vi, example, grade, reviewed) values
  ('house', '/haʊs/', '/haʊs/', 'nhà', null, 6, true),
  ('easy', '/ˈiː.zi/', null, 'dễ', 'It is easy.', 6, false),
  ('apple', '/ˈæp.əl/', '/ˈæp.əl/', 'táo', 'An apple a day.', 6, true),
  ('space', '/speɪs/', 'a' || chr(160) || 'b', 'khoảng' || chr(160) || 'trống', '', 7, false),
  ('null', '/nʌl/', null, 'null', '', 7, false),
  ('quote', '/kwəʊt/', null, 'trích "dẫn"', E'a\\b', 8, true);
'@

function Do-SelfTest {
  Say "== TỰ KIỂM TRA CÔNG CỤ SAO LƯU EDULINGUA ($ScriptVersion) ==" "Cyan"
  Say "Chỉ dùng PostgreSQL cài trên máy này và dữ liệu mẫu tự tạo. Không kết nối Supabase, không đụng dữ liệu thật."
  $results = New-Object System.Collections.ArrayList
  $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
  $rand = -join ((48..57) + (97..122) | Get-Random -Count 6 | ForEach-Object { [char]$_ })
  $srcDb = "edulingua_selftest_src_$rand"
  $restoreDb = "edulingua_restore_test_selftest_$rand"
  $foreignDb = "edulingua_restore_test_foreign_$rand"
  $tmpBase = [IO.Path]::GetTempPath()
  if ($tmpBase -match '[^\x20-\x7E]') { $tmpBase = $PSScriptRoot }
  $tmp = Join-Path $tmpBase "edulingua-selftest-$stamp-$rand"
  $created = @()
  $plainForScan = $null
  $script:SourceSslMode = "disable"
  $script:t = $null; $script:file = $null; $script:createdDbs = @()

  function Step([string]$name, [scriptblock]$body) {
    $script:QuietFail = $true
    try { $note = & $body; $script:QuietFail = $false; [void]$results.Add([pscustomobject]@{ Buoc = $name; KetQua = "ĐẠT"; GhiChu = "$note" }); Ok "$name" }
    catch { $script:QuietFail = $false; [void]$results.Add([pscustomobject]@{ Buoc = $name; KetQua = "KHÔNG ĐẠT"; GhiChu = $_.Exception.Message }); Write-Host ("  [X] $name – " + $_.Exception.Message) -ForegroundColor Red }
  }
  # Bước mong đợi bị TỪ CHỐI: đạt khi lệnh báo lỗi (và lời báo chứa $expect nếu có)
  function ExpectRefused([string]$name, [scriptblock]$body, [string]$expect = "") {
    $script:QuietFail = $true
    $refused = $false; $msg = ""
    try { & $body | Out-Null } catch { $refused = $true; $msg = $_.Exception.Message }
    $script:QuietFail = $false
    if ($refused -and $expect -and ($msg.IndexOf($expect, [StringComparison]::Ordinal) -lt 0)) {
      [void]$results.Add([pscustomobject]@{ Buoc = $name; KetQua = "KHÔNG ĐẠT"; GhiChu = "từ chối sai lý do: $msg" }); Write-Host "  [X] $name – từ chối sai lý do: $msg" -ForegroundColor Red
    } elseif ($refused) { [void]$results.Add([pscustomobject]@{ Buoc = $name; KetQua = "ĐẠT"; GhiChu = "đã từ chối: $msg" }); Ok "$name (đã từ chối)" }
    else { [void]$results.Add([pscustomobject]@{ Buoc = $name; KetQua = "KHÔNG ĐẠT"; GhiChu = "KHÔNG bị từ chối" }); Write-Host "  [X] $name – KHÔNG bị từ chối" -ForegroundColor Red }
  }

  $t = $null
  Step "Công cụ PostgreSQL" {
    $script:t = Get-Tools
    "$($script:t.Versions -join ' | ')"
  }
  $t = $script:t
  if (-not $t) { Say "Không có công cụ PostgreSQL – dừng tự kiểm tra." "Red"; exit 1 }
  Step "pg_dump đủ mới cho Supabase (≥ $MinPgMajor)" { if ($t.Major -lt $MinPgMajor) { throw "pg_dump bản $($t.Major) < $MinPgMajor" }; "bản $($t.Major)" }
  Step "PowerShell" { "$($PSVersionTable.PSEdition) $($PSVersionTable.PSVersion)" }
  Step "File công cụ lưu UTF-8 có BOM (tiếng Việt đúng trong PowerShell 5.1)" {
    $b = [IO.File]::ReadAllBytes($PSCommandPath)
    if ($b.Length -lt 3 -or $b[0] -ne 0xEF -or $b[1] -ne 0xBB -or $b[2] -ne 0xBF) { throw "thiếu BOM – tải lại nguyên file, không sao chép–dán" }
    "có BOM"
  }

  # Mật khẩu tài khoản postgres của PostgreSQL trên máy này (CI đặt qua biến môi trường riêng của SelfTest)
  $pw = $null
  if ($env:EDULINGUA_SELFTEST_PGPASSWORD) { $pw = ConvertTo-SecureString $env:EDULINGUA_SELFTEST_PGPASSWORD -AsPlainText -Force }
  else { $pw = Read-Host "Mật khẩu tài khoản 'postgres' của PostgreSQL trên MÁY NÀY (đặt khi cài, bước A2)" -AsSecureString }
  $localUser = "postgres"; if ($env:EDULINGUA_SELFTEST_PGUSER) { $localUser = $env:EDULINGUA_SELFTEST_PGUSER }
  $local = @{ Host = "localhost"; Port = $LocalPort; User = $localUser; Db = "postgres"; Password = $pw }
  # Máy chủ đích khôi phục: mặc định cùng máy chủ; CI dùng máy chủ khác phiên bản (vd nguồn 17 → đích 19)
  $rp = $LocalPort; if ($RestorePort) { $rp = $RestorePort }
  $rlocal = @{ Host = "127.0.0.1"; Port = $rp; User = $localUser; Db = "postgres"; Password = $pw }
  $plainForScan = ConvertTo-Plain $pw

  try {
    New-Item -ItemType Directory -Path $tmp | Out-Null
    Step "Quyền thư mục sao lưu riêng tư (bắt buộc trên Windows)" { Protect-Folder $tmp; if ($OnWindows) { "đã đặt và kiểm tra" } else { "không phải Windows – bỏ qua" } }
    if ($OnWindows) {
      ExpectRefused "Dừng sao lưu khi không đặt được quyền thư mục" {
        # Thư mục không tồn tại → icacls lỗi → Protect-Folder phải dừng
        Protect-Folder (Join-Path $tmp "khong-ton-tai\x")
      } "Không đặt được quyền"
      Step "Gỡ quyền gán thêm cho nhóm khác (Users) rồi kiểm tra lại" {
        $sub = Join-Path $tmp "acl-test"; New-Item -ItemType Directory -Path $sub | Out-Null
        $prev = $ErrorActionPreference; $ErrorActionPreference = "Continue"
        $null = & icacls $sub /grant "*S-1-5-32-545:(OI)(CI)R" 2>&1
        $ErrorActionPreference = $prev
        Protect-Folder $sub
        $left = @((Get-Acl -LiteralPath $sub).Access | Where-Object { $_.IdentityReference.Translate([Security.Principal.SecurityIdentifier]).Value -eq "S-1-5-32-545" })
        if ($left.Count) { throw "nhóm Users vẫn còn quyền" }
        "đã gỡ"
      }
    }
    Step "Kết nối PostgreSQL trên máy này (không phải Supabase)" {
      $r = Invoke-Sql $t $local "select coalesce(host(inet_server_addr()), 'socket') || chr(9) || current_setting('server_version') || chr(9) || (select count(*) from pg_namespace where nspname in ('auth', 'storage', 'supabase_functions', 'realtime', 'graphql'))" "disable" "postgres"
      $f = $r[0] -split "`t"
      if ($f[0] -ne "socket" -and $f[0] -ne "127.0.0.1" -and $f[0] -ne "::1") { throw "máy chủ trả lời từ $($f[0]) – không phải máy này" }
      if ($f[2] -ne "0") { throw "máy chủ có schema hệ thống Supabase – không chạy tự kiểm tra ở đây" }
      if ($rp -ne $LocalPort) {
        Assert-LocalServer $t $rlocal
        $v2 = (Invoke-Sql $t $rlocal "select current_setting('server_version')" "disable" "postgres")[0]
        return "nguồn PostgreSQL $($f[1]) (cổng $LocalPort) → đích PostgreSQL $v2 (cổng $rp)"
      }
      "PostgreSQL $($f[1])"
    }
    Step "Tạo CSDL mẫu (dữ liệu tự tạo, có tiếng Việt, jsonb, bytea, thời gian)" {
      # Nguồn dùng locale C (như máy chủ Linux/Supabase: byte ≥ 0x80 không phải khoảng trắng); đích dùng locale mặc định của máy
      $null = Invoke-Sql $t $local "create database `"$srcDb`" with template = template0 encoding = 'UTF8' lc_collate = 'C' lc_ctype = 'C'" "disable" "postgres"
      $script:createdDbs += $srcDb
      $null = Invoke-Sql $t $local $SelfTestSeedSql "disable" $srcDb
      $chk = (Invoke-Sql $t $local "select (select full_name from public.users order by full_name limit 1) || chr(9) || (select count(*) from public.users) || chr(9) || (select count(*) from public.mistake_entries) || chr(9) || (select meta->>'ghi_chu' from public.users where meta ? 'ghi_chu')" "disable" $srcDb)[0] -split "`t"
      if ($chk[0] -ne "Lê Thị Lan Anh" -or $chk[1] -ne "3" -or $chk[2] -ne "8" -or $chk[3] -notlike "*mẫu*😀") { throw "dữ liệu mẫu sai (tiếng Việt/emoji hỏng?): $($chk -join ' | ')" }
      $dn = (Invoke-Sql $t $local "select count(*) from public.dictionary_entries where meaning_vi in ('nhà', 'dễ')" "disable" $srcDb)[0]
      if ($dn -ne "2") { throw "mục từ điển mẫu sai ($dn)" }
      "$srcDb – 3 người dùng, 8 câu sai, 6 mục từ điển; tiếng Việt + emoji + IPA đúng"
    }
    $src = @{ Host = "localhost"; Port = $LocalPort; User = $localUser; Db = $srcDb; Password = $pw }
    $file = $null
    Step "Sao lưu (pg_dump public + drizzle, SHA-256, báo cáo)" { $script:file = Invoke-Backup $t $src $tmp; Split-Path $script:file -Leaf }
    $file = $script:file
    if ($file) {
      Step "Kiểm tra file sao lưu (SHA-256 + đọc được)" { Assert-BackupIntegrity $file; $r = Test-BackupFile $t $file $null; if (-not ($r.Readable -and $r.HasMigrations -and $r.DataEntries -ge 3)) { throw "file không đạt ($($r.DataEntries) bảng có dữ liệu)" }; "$($r.DataEntries) bảng có dữ liệu" }
      Step "Khôi phục thử vào CSDL độc lập + so từng bảng" {
        $target = $rlocal
        $script:createdDbs += $restoreDb
        $bad = Invoke-RestoreTest $t $target $file $restoreDb -AutoConfirm
        if ($bad -ne 0) { throw "$bad bảng khác" }
        $n = (Invoke-Sql $t $rlocal "select count(*) from public.mistake_entries" "disable" $restoreDb)[0]
        if ($n -ne "8") { throw "CSDL khôi phục có $n câu sai, cần 8" }
        $l1 = (Invoke-Sql $t $local $LocaleSql "disable" $srcDb)[0] -split "`t"; $l2 = (Invoke-Sql $t $rlocal $LocaleSql "disable" $restoreDb)[0] -split "`t"
        "mọi bảng giống hệt theo json-v2 (nguồn LC_CTYPE $($l1[2]) → đích LC_CTYPE $($l2[2]))"
      }
      # Hồi quy lỗi công cụ 1.0–1.1: bản sao lưu có file số liệu kiểu cũ (x::text) tính trên nguồn locale C
      $legacy = Join-Path $tmp "kieu-cu.dump"
      Copy-Item $file $legacy
      "$((Get-FileHash -Algorithm SHA256 -LiteralPath $legacy).Hash.ToLower())  kieu-cu.dump" | Out-File -Encoding ascii -FilePath "$legacy.sha256"
      Copy-Item ([IO.Path]::ChangeExtension($file, ".meta.json")) ([IO.Path]::ChangeExtension($legacy, ".meta.json"))
      Get-Counts $t $local "disable" $srcDb "record-text" | Select-Object Table, Rows, Md5 | Export-Csv -NoTypeInformation -Encoding UTF8 -Path ([IO.Path]::ChangeExtension($legacy, ".counts.csv"))
      $legacyDb = "edulingua_restore_test_legacy_$rand"
      $script:createdDbs += $legacyDb
      $defCtype = (Invoke-Sql $t $rlocal "select datctype from pg_database where datname = 'template0'" "disable" "postgres")[0]
      # Chọn nhánh theo hành vi thật (phép thử in bản ghi trên CSDL locale mặc định), không theo tên locale
      $codePage = (@((Invoke-Sql $t $rlocal $ProbeSql "disable" "postgres")[0] -split "`t" | Where-Object { $_.StartsWith('("') }).Count -gt 0)
      if ($codePage) {
        ExpectRefused "Tái hiện lỗi cũ: file số liệu kiểu cũ + đích locale Windows ($defCtype) báo KHÁC" {
          Invoke-RestoreTest $t $rlocal $legacy $legacyDb -AutoConfirm
        } "mã kiểm tra kiểu cũ"
      } else {
        Step "Mã kiểu cũ trên đích locale mặc định ($defCtype)" { $bad = Invoke-RestoreTest $t $rlocal $legacy $legacyDb -AutoConfirm; if ($bad -ne 0) { throw "$bad bảng khác" }; "khớp (locale này không gây lỗi)" }
      }
      Step "File số liệu kiểu cũ + đích -RestoreLocale C: khôi phục thử đạt" {
        $bad = Invoke-RestoreTest $t $rlocal $legacy $legacyDb -AutoConfirm -Locale "C"
        if ($bad -ne 0) { throw "$bad bảng khác" }
        "mọi bảng giống hệt theo mã kiểu cũ"
      }
      Step "Đối chiếu từng dòng (Compare) nguồn ↔ khôi phục, mọi bảng: không có dòng khác thật" {
        $rl = $null
        $srcConn = @{ Host = "localhost"; Port = $LocalPort; User = $localUser; Db = $srcDb; Password = $pw }
        $n = Invoke-Compare $t $srcConn "disable" $srcDb $rlocal $restoreDb "*" $null $false ([ref]$rl)
        if ($n -ne 0) { throw "$n dòng khác" }
        "0 dòng khác"
      }
      Step "Compare phát hiện đúng 1 dòng sửa và đúng cột (sửa trên bản khôi phục mẫu)" {
        $null = Invoke-Sql $t $rlocal "update public.dictionary_entries set meaning_vi = meaning_vi || '.' where headword = 'apple'" "disable" $restoreDb
        $rl = $null
        $srcConn = @{ Host = "localhost"; Port = $LocalPort; User = $localUser; Db = $srcDb; Password = $pw }
        $n = Invoke-Compare $t $srcConn "disable" $srcDb $rlocal $restoreDb "public.dictionary_entries" $null $false ([ref]$rl)
        $hit = @($rl | Where-Object { "$_" -like "*số dòng khác theo cột: meaning_vi=1*" }).Count
        if ($n -ne 1 -or $hit -ne 1) { throw "phát hiện $n dòng, đúng cột: $hit" }
        "1 dòng, cột meaning_vi"
      }
      Step "Phát hiện bảng thay đổi giữa hai lần đếm (trước/sau pg_dump)" {
        $c1 = @([pscustomobject]@{ Table = "public.a"; Rows = 1; Md5 = "x" }, [pscustomobject]@{ Table = "public.b"; Rows = 2; Md5 = "y" })
        $c2 = @([pscustomobject]@{ Table = "public.a"; Rows = 1; Md5 = "x" }, [pscustomobject]@{ Table = "public.b"; Rows = 2; Md5 = "z" })
        $d = Compare-CountSets $c1 $c2
        if ($d.Count -ne 1 -or $d[0] -ne "public.b") { throw "kết quả sai: $($d -join ',')" }
        "phát hiện public.b"
      }
      # File bị sửa 1 byte
      $tampered = Join-Path $tmp "bi-sua.dump"
      Copy-Item $file $tampered
      "$((Get-Content "$file.sha256" -TotalCount 1).Split(' ')[0])  bi-sua.dump" | Out-File -Encoding ascii -FilePath "$tampered.sha256"
      Copy-Item ([IO.Path]::ChangeExtension($file, ".counts.csv")) ([IO.Path]::ChangeExtension($tampered, ".counts.csv"))
      Copy-Item ([IO.Path]::ChangeExtension($file, ".meta.json")) ([IO.Path]::ChangeExtension($tampered, ".meta.json"))
      $fs = [IO.File]::Open($tampered, "Open", "ReadWrite"); $fs.Seek(200, "Begin") | Out-Null; $byte = $fs.ReadByte(); $fs.Seek(200, "Begin") | Out-Null; $fs.WriteByte(($byte + 1) % 256); $fs.Close()
      ExpectRefused "File bị sửa 1 byte: kiểm tra SHA-256 báo hỏng" { Assert-BackupIntegrity $tampered } "SHA-256 KHÔNG khớp"
      $tamperDb = "edulingua_restore_test_tamper_$rand"
      ExpectRefused "File bị sửa: khôi phục thử bị chặn TRƯỚC khi tạo CSDL" {
        $target = $rlocal
        Invoke-RestoreTest $t $target $tampered $tamperDb -AutoConfirm
      } "SHA-256 KHÔNG khớp"
      Step "  … và không có CSDL nào được tạo" { $n = (Invoke-Sql $t $rlocal "select count(*) from pg_database where datname = '$tamperDb'" "disable" "postgres")[0]; if ($n -ne "0") { $script:createdDbs += $tamperDb; throw "CSDL đã bị tạo" }; "không tạo" }
      # Bản sao lưu NGUYÊN VẸN nhưng thiếu .sha256 → vẫn phải bị chặn, và không tạo CSDL
      $nohash = Join-Path $tmp "thieu-ma.dump"
      Copy-Item $file $nohash
      Copy-Item ([IO.Path]::ChangeExtension($file, ".counts.csv")) ([IO.Path]::ChangeExtension($nohash, ".counts.csv"))
      Copy-Item ([IO.Path]::ChangeExtension($file, ".meta.json")) ([IO.Path]::ChangeExtension($nohash, ".meta.json"))
      $nohashDb = "edulingua_restore_test_tamper_$rand"
      ExpectRefused "Thiếu file .sha256 (file nguyên vẹn): khôi phục thử bị chặn" {
        $target = $rlocal
        Invoke-RestoreTest $t $target $nohash $nohashDb -AutoConfirm
      } "Thiếu file"
      ExpectRefused "Thiếu file .sha256: kiểm tra file (-Mode Verify) báo lỗi" { Assert-BackupIntegrity $nohash } "Thiếu file"
      Step "  … và không có CSDL nào được tạo" { $n = (Invoke-Sql $t $rlocal "select count(*) from pg_database where datname = '$nohashDb'" "disable" "postgres")[0]; if ($n -ne "0") { $script:createdDbs += $nohashDb; throw "CSDL đã bị tạo" }; "không tạo" }
      ExpectRefused "Chặn đích khôi phục là Supabase (pooler)" { Assert-SafeTarget @{ Host = "aws-0-ap-southeast-1.pooler.supabase.com" } $null "edulingua_restore_test" }
      ExpectRefused "Chặn đích khôi phục là máy chủ mạng khác" { Assert-SafeTarget @{ Host = "10.0.0.5" } $null "edulingua_restore_test" }
      ExpectRefused "Chặn đích trùng máy chủ nguồn của bản sao lưu" { Assert-SafeTarget @{ Host = "localhost" } ([pscustomobject]@{ sourceHost = "localhost" }) "edulingua_restore_test" }
      ExpectRefused "Chặn tên CSDL sai quy ước (postgres)" { Assert-SafeTarget @{ Host = "localhost" } $null "postgres" }
      ExpectRefused "Chặn tên CSDL viết hoa (EDULINGUA_RESTORE_TEST)" { Assert-SafeTarget @{ Host = "localhost" } $null "EDULINGUA_RESTORE_TEST" }
      ExpectRefused "Chặn cổng 6543 (Transaction pooler) khi sao lưu" { Assert-SourcePort "6543" }
      Step "Chuẩn bị CSDL có sẵn không do công cụ tạo" { $null = Invoke-Sql $t $rlocal "create database `"$foreignDb`"" "disable" "postgres"; $script:createdDbs += $foreignDb; $foreignDb }
      ExpectRefused "Không xóa CSDL có sẵn không do công cụ tạo" {
        $target = $rlocal
        Invoke-RestoreTest $t $target $file $foreignDb -AutoConfirm
      }
      Step "  … CSDL đó vẫn còn nguyên" { $n = (Invoke-Sql $t $rlocal "select count(*) from pg_database where datname = '$foreignDb'" "disable" "postgres")[0]; if ($n -ne "1") { throw "CSDL đã bị xóa" }; "còn" }
    }
    # Storage: danh sách mong đợi + kiểm tra đủ file
    $sdir = Join-Path $tmp "storage-selftest"
    New-Item -ItemType Directory -Path (Join-Path $sdir "recordings\words") -Force | Out-Null
    $csv = Join-Path $tmp "storage-expected-selftest.csv"
    @([pscustomobject]@{ Kind = "word"; Key = "recordings/words/mau-1.enc" }, [pscustomobject]@{ Kind = "word"; Key = "recordings/words/mau-2.enc" }) | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $csv
    [IO.File]::WriteAllText((Join-Path $sdir "recordings\words\mau-1.enc"), "du-lieu-mau-1")
    ExpectRefused "Storage: phát hiện thiếu file" { Verify-StorageDir $sdir $csv }
    [IO.File]::WriteAllText((Join-Path $sdir "recordings\words\mau-2.enc"), "du-lieu-mau-2")
    Step "Storage: đủ file, tạo manifest SHA-256" { Verify-StorageDir $sdir $csv; "2/2 file" }
    # Đối chiếu nội dung với nguồn: danh sách có kích thước + MD5 (như eTag Supabase)
    $csv2 = Join-Path $tmp "storage-expected-nguon.csv"
    $m1 = (Get-FileHash -Algorithm MD5 -LiteralPath (Join-Path $sdir "recordings\words\mau-1.enc")).Hash.ToLower()
    @([pscustomobject]@{ Kind = "word"; Key = "recordings/words/mau-1.enc"; Bytes = "13"; Md5 = $m1 }, [pscustomobject]@{ Kind = "word"; Key = "recordings/words/mau-2.enc"; Bytes = "13"; Md5 = "00000000000000000000000000000000" }) | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $csv2
    ExpectRefused "Storage: phát hiện file khác nguồn (MD5)" { Verify-StorageDir $sdir $csv2 } "KHÁC NGUỒN"
    $m2 = (Get-FileHash -Algorithm MD5 -LiteralPath (Join-Path $sdir "recordings\words\mau-2.enc")).Hash.ToLower()
    @([pscustomobject]@{ Kind = "word"; Key = "recordings/words/mau-1.enc"; Bytes = "13"; Md5 = $m1 }, [pscustomobject]@{ Kind = "word"; Key = "recordings/words/mau-2.enc"; Bytes = "13"; Md5 = $m2 }) | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $csv2
    Step "Storage: khớp kích thước + MD5 với nguồn" { Verify-StorageDir $sdir $csv2; "2/2 file khớp" }
    # Khóa bản ghi âm: mẫu chuẩn do Node.js (giống máy chủ) tạo – AES-256-GCM, định dạng ELR1
    $vecKeyHex = "0f8f9dacd28a08d97d861fb227158ca9d230c552133aa7cbf23621ec0f251a1b"
    $vecBlobHex = "454c52310102030405060708090a0b0ce683879ddf023ce02820e5f282e6489685e8b06368d1310bb649c6d53a0d5190270b70450d2eec86d86039412d4178b629b747ba34aaacef4b33653101"
    $hexBytes = { param($h) $b = New-Object byte[] ($h.Length / 2); for ($i = 0; $i -lt $b.Length; $i++) { $b[$i] = [Convert]::ToByte($h.Substring($i * 2, 2), 16) }; , $b }
    $vk = & $hexBytes $vecKeyHex; $vb = & $hexBytes $vecBlobHex
    Step "Khóa bản ghi âm đúng → mở được bản ghi mẫu ($(if ('System.Security.Cryptography.AesGcm' -as [type]) { 'AesGcm' } else { 'Windows CNG' }))" { $e = Test-RecordingBlob $vk $vb; if ($e) { throw $e }; "mở được" }
    Step "Khóa sai → không mở được" { $wk = $vk.Clone(); $wk[0] = $wk[0] -bxor 1; $e = Test-RecordingBlob $wk $vb; if (-not $e) { throw "khóa sai vẫn mở được" }; "từ chối" }
    Step "Bản ghi bị sửa 1 byte → không mở được" { $tb = $vb.Clone(); $tb[$tb.Length - 1] = $tb[$tb.Length - 1] -bxor 1; $e = Test-RecordingBlob $vk $tb; if (-not $e) { throw "file hỏng vẫn mở được" }; "từ chối" }
    Step "Không lộ mật khẩu trong mọi file đã tạo" {
      $hits = @(Get-ChildItem -LiteralPath $tmp -Recurse -File | Where-Object { $_.Extension -ne ".dump" } | Where-Object { $c = [IO.File]::ReadAllText($_.FullName); $c.IndexOf($plainForScan, [StringComparison]::Ordinal) -ge 0 })
      if ($plainForScan.Length -lt 4) { "mật khẩu quá ngắn để quét – bỏ qua" } elseif ($hits.Count) { throw "mật khẩu xuất hiện trong: $($hits.Name -join ', ')" } else { "không có" }
    }
  } finally {
    $plainForScan = $null
    $left = @()
    $servers = @($local); if ($rp -ne $LocalPort) { $servers += $rlocal }
    foreach ($srv in $servers) {
      foreach ($db in ($script:createdDbs | Select-Object -Unique)) {
        if ($db -match '^edulingua_(selftest_src|restore_test_selftest|restore_test_foreign|restore_test_tamper|restore_test_legacy)_[a-z0-9]{6}$') {
          try { $null = Invoke-Sql $t $srv "drop database if exists `"$db`" with (force)" "disable" "postgres" } catch { }
        }
      }
    }
    $left = @()
    foreach ($srv in $servers) {
      try {
        $left += Invoke-Sql $t $srv "select datname from pg_database where datname like 'edulingua%' and datname like '%$rand'" "disable" "postgres"
      } catch { $left += "(không kiểm tra được cổng $($srv.Port))" }
    }
    if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue }
    if ($left.Count -eq 0 -and -not (Test-Path -LiteralPath $tmp)) {
      [void]$results.Add([pscustomobject]@{ Buoc = "Dọn dẹp: xóa CSDL mẫu và thư mục tạm"; KetQua = "ĐẠT"; GhiChu = "đã xóa hết" }); Ok "Dọn dẹp: đã xóa CSDL mẫu và thư mục tạm"
    } else {
      $what = @(); if ($left.Count) { $what += "CSDL còn: " + ($left -join ", ") }; if (Test-Path -LiteralPath $tmp) { $what += "thư mục còn: $tmp" }
      [void]$results.Add([pscustomobject]@{ Buoc = "Dọn dẹp: xóa CSDL mẫu và thư mục tạm"; KetQua = "KHÔNG ĐẠT"; GhiChu = ($what -join "; ") }); Write-Host ("  [X] Dọn dẹp chưa hết – " + ($what -join "; ")) -ForegroundColor Red
    }
  }

  $fail = @($results | Where-Object { $_.KetQua -ne "ĐẠT" }).Count
  # Báo cáo cạnh file công cụ (vd C:\EduLingua-CongCu); không ghi được thì ghi vào thư mục người dùng
  $repDir = $PSScriptRoot
  try { $probe = Join-Path $repDir ".ghi-thu-$rand"; [IO.File]::WriteAllText($probe, ""); Remove-Item -LiteralPath $probe -Force } catch { $repDir = $HOME }
  $rep = Join-Path $repDir "edulingua-selftest-$stamp.report.txt"
  $lines = @("TỰ KIỂM TRA CÔNG CỤ SAO LƯU EDULINGUA", "Thời điểm: $((Get-Date).ToString('dd/MM/yyyy HH:mm:ss'))", "Công cụ: $ScriptVersion", "PowerShell: $($PSVersionTable.PSEdition) $($PSVersionTable.PSVersion) | Windows: $OnWindows", "Kết quả: $($results.Count - $fail)/$($results.Count) bước đạt", "")
  $lines += ($results | Format-Table -AutoSize -Wrap | Out-String -Width 220)
  $lines += "Chỉ dùng dữ liệu mẫu tự tạo trên máy này (không kết nối Supabase). Kết quả dọn dẹp: xem bước 'Dọn dẹp'. Không chứa mật khẩu."
  $lines | Out-File -Encoding utf8 -FilePath $rep
  Say ""
  $results | Format-Table -AutoSize -Wrap | Out-String -Width 220 | Write-Host
  Say "Báo cáo: $rep"
  if ($fail -eq 0) { Say "TỰ KIỂM TRA ĐẠT: $($results.Count)/$($results.Count) bước. Công cụ sẵn sàng dùng với Supabase (-Mode Backup)." "Green" }
  else { Say "TỰ KIỂM TRA CHƯA ĐẠT: $fail bước lỗi – gửi file báo cáo cho người phụ trách kỹ thuật, chưa sao lưu production." "Red"; exit 1 }
}
$script:createdDbs = @()
$script:extraOnlyDst = 0

# ---------------- Chạy ----------------
try {
  switch ($Mode) {
    "Check" { Do-Check }
    "SelfTest" { Do-SelfTest }
    "Compare" { Do-Compare }
    "RehearseMigration" { Do-RehearseMigration }
    "CheckRecordingKey" { Do-CheckRecordingKey }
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
