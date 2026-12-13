# Tạo icon ứng dụng (PNG + ICO) bằng System.Drawing
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
function New-Icon([int]$size, [string]$path, [double]$pad = 0, [bool]$round = $true) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.Clear([System.Drawing.Color]::Transparent)
  $navy = [System.Drawing.ColorTranslator]::FromHtml('#16294f')
  $navy2 = [System.Drawing.ColorTranslator]::FromHtml('#2a4d8a')
  $gold = [System.Drawing.ColorTranslator]::FromHtml('#e0b465')
  $rect = New-Object System.Drawing.RectangleF 0, 0, $size, $size
  $br = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, $navy, $navy2, 45
  if ($round) {
    $r = $size * 0.22; $p = New-Object System.Drawing.Drawing2D.GraphicsPath
    $p.AddArc(0, 0, $r * 2, $r * 2, 180, 90); $p.AddArc($size - $r * 2, 0, $r * 2, $r * 2, 270, 90)
    $p.AddArc($size - $r * 2, $size - $r * 2, $r * 2, $r * 2, 0, 90); $p.AddArc(0, $size - $r * 2, $r * 2, $r * 2, 90, 90); $p.CloseFigure()
    $g.FillPath($br, $p)
  } else { $g.FillRectangle($br, $rect) }
  $s = $size * (1 - 2 * $pad); $o = $size * $pad
  # Cán cân (biểu tượng định giá)
  $pen = New-Object System.Drawing.Pen $gold, ([float]($s * 0.045)); $pen.StartCap = 'Round'; $pen.EndCap = 'Round'
  $cx = $o + $s / 2
  $g.DrawLine($pen, [float]$cx, [float]($o + $s * 0.18), [float]$cx, [float]($o + $s * 0.62))
  $g.DrawLine($pen, [float]($o + $s * 0.2), [float]($o + $s * 0.27), [float]($o + $s * 0.8), [float]($o + $s * 0.27))
  $g.DrawLine($pen, [float]($cx - $s * 0.14), [float]($o + $s * 0.64), [float]($cx + $s * 0.14), [float]($o + $s * 0.64))
  foreach ($x in @(0.2, 0.8)) {
    $px = $o + $s * $x
    $g.DrawLine($pen, [float]$px, [float]($o + $s * 0.27), [float]($px - $s * 0.11), [float]($o + $s * 0.47))
    $g.DrawLine($pen, [float]$px, [float]($o + $s * 0.27), [float]($px + $s * 0.11), [float]($o + $s * 0.47))
    $g.FillPie((New-Object System.Drawing.SolidBrush $gold), [float]($px - $s * 0.13), [float]($o + $s * 0.36), [float]($s * 0.26), [float]($s * 0.22), 0, 180)
  }
  $font = New-Object System.Drawing.Font 'Segoe UI', ([float]($s * 0.15)), ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $sf = New-Object System.Drawing.StringFormat; $sf.Alignment = 'Center'
  $g.DrawString(('T' + [char]0x0110 + 'G'), $font, [System.Drawing.Brushes]::White, (New-Object System.Drawing.RectangleF $o, ($o + $s * 0.7), $s, ($s * 0.25)), $sf)
  $g.Dispose(); $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
}
$ic = Join-Path $root 'app\icons'
New-Icon 192 "$ic\icon-192.png" 0.08
New-Icon 512 "$ic\icon-512.png" 0.08
New-Icon 512 "$ic\icon-maskable-512.png" 0.18 $false
New-Icon 180 "$ic\apple-touch-icon.png" 0.1 $false
New-Icon 256 "$root\launcher\icon-256.png" 0.06
# ICO (PNG nhúng, 256px) cho launcher và bộ cài
$png = [IO.File]::ReadAllBytes("$root\launcher\icon-256.png")
$ms = New-Object IO.MemoryStream; $bw = New-Object IO.BinaryWriter $ms
$bw.Write([UInt16]0); $bw.Write([UInt16]1); $bw.Write([UInt16]1)
$bw.Write([byte]0); $bw.Write([byte]0); $bw.Write([byte]0); $bw.Write([byte]0)
$bw.Write([UInt16]1); $bw.Write([UInt16]32); $bw.Write([UInt32]$png.Length); $bw.Write([UInt32]22); $bw.Write($png)
[IO.File]::WriteAllBytes("$root\launcher\app.ico", $ms.ToArray())
Remove-Item "$root\launcher\icon-256.png"
"done"
