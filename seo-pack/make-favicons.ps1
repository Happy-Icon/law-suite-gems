# Generates C&E Law LLP favicon PNGs (navy square, gold serif "C&E" —
# matching the site Navbar brand) at the sizes Google/Apple expect.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$outDir = Join-Path $PSScriptRoot "public"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$navy = [System.Drawing.Color]::FromArgb(255, 11, 31, 58)    # brand navy
$gold = [System.Drawing.Color]::FromArgb(255, 200, 164, 92)  # brand gold

function New-LogoBitmap([int]$Size) {
  $bmp = New-Object System.Drawing.Bitmap($Size, $Size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear($navy)
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  # Scale font so "C&E" fills ~72% of the width at any size.
  $fontSize = $Size * 0.34
  $font = New-Object System.Drawing.Font("Georgia", $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $brush = New-Object System.Drawing.SolidBrush($gold)
  $fmt = New-Object System.Drawing.StringFormat
  $fmt.Alignment = [System.Drawing.StringAlignment]::Center
  $fmt.LineAlignment = [System.Drawing.StringAlignment]::Center
  $rect = New-Object System.Drawing.RectangleF(0, 0, $Size, $Size)
  $g.DrawString("C&E", $font, $brush, $rect, $fmt)
  $g.Dispose()
  return $bmp
}

function Save-Resized($source, [int]$Size, [string]$Path) {
  $dst = New-Object System.Drawing.Bitmap($Size, $Size)
  $g = [System.Drawing.Graphics]::FromImage($dst)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.Clear($navy)
  $g.DrawImage($source, 0, 0, $Size, $Size)
  $g.Dispose()
  $dst.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
  $dst.Dispose()
}

$master = New-LogoBitmap 512
$master.Save((Join-Path $outDir "favicon-512.png"), [System.Drawing.Imaging.ImageFormat]::Png)
Save-Resized $master 192 (Join-Path $outDir "favicon-192.png")
Save-Resized $master 180 (Join-Path $outDir "apple-touch-icon.png")
Save-Resized $master 256 (Join-Path $outDir "favicon-256.png")
Save-Resized $master 48  (Join-Path $outDir "favicon-48.png")
Save-Resized $master 32  (Join-Path $outDir "favicon-32.png")
Save-Resized $master 16  (Join-Path $outDir "favicon-16.png")
Save-Resized $master 64  (Join-Path $outDir "favicon.png")
$master.Dispose()
Write-Host "PNG favicons written to $outDir"
