# Build NLTDG.exe (launcher) and NLTDG-Setup-<version>.exe (installer) with the .NET Framework compiler.
# Usage: powershell -ExecutionPolicy Bypass -File tools\build.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$ver = (Select-String -Path "$root\app\sw.js" -Pattern "const VERSION = '([^']+)'").Matches[0].Groups[1].Value
$out = Join-Path $root 'build'
New-Item -ItemType Directory -Force $out | Out-Null

Write-Host "Version $ver"
# Sync version into C# sources (AssemblyVersion + installer DisplayVersion)
$utf8 = New-Object System.Text.UTF8Encoding $false
foreach ($cs in @("$root\launcher\Launcher.cs", "$root\installer\Setup.cs")) {
  $t = [IO.File]::ReadAllText($cs, $utf8)
  $t = $t -replace 'Version\("[0-9.]+"\)', ('Version("' + $ver + '.0")')
  $t = $t -replace 'const string Version = "[0-9.]+";', ('const string Version = "' + $ver + '";')
  [IO.File]::WriteAllText($cs, $t, $utf8)
}
& $csc -nologo -target:winexe -codepage:65001 -optimize "-out:$out\NLTDG.exe" "-win32icon:$root\launcher\app.ico" `
  -r:System.Windows.Forms.dll -r:System.Drawing.dll -r:Microsoft.VisualBasic.dll -r:System.Management.dll "$root\launcher\Launcher.cs"
if ($LASTEXITCODE) { throw 'Launcher build failed' }

# Payload: NLTDG.exe + app\ (forward-slash entry names)
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zipPath = Join-Path $out 'payload.zip'
if (Test-Path $zipPath) { Remove-Item $zipPath }
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, 'Create')
try {
  [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, "$out\NLTDG.exe", 'NLTDG.exe', 'Optimal') | Out-Null
  $appDir = Join-Path $root 'app'
  Get-ChildItem $appDir -Recurse -File | Where-Object { $_.Name -notlike '_*' } | ForEach-Object {
    $rel = 'app/' + $_.FullName.Substring($appDir.Length + 1).Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, 'Optimal') | Out-Null
  }
} finally { $zip.Dispose() }

$setup = Join-Path $out "NLTDG-Setup-$ver.exe"
& $csc -nologo -target:winexe -codepage:65001 -optimize "-out:$setup" "-win32icon:$root\launcher\app.ico" "-resource:$zipPath,payload.zip" `
  -r:System.Windows.Forms.dll -r:System.Drawing.dll -r:System.IO.Compression.dll -r:System.IO.Compression.FileSystem.dll "$root\installer\Setup.cs"
if ($LASTEXITCODE) { throw 'Setup build failed' }
Remove-Item $zipPath
Get-Item $setup | Select-Object Name, @{n='MB';e={[math]::Round($_.Length/1MB,1)}}
