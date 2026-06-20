Add-Type -AssemblyName System.Drawing

$brand = [System.Drawing.Color]::FromArgb(255, 14, 165, 233)  # #0EA5E9

function Make-Png($path, $size, $bg, $text) {
    $bmp = New-Object System.Drawing.Bitmap $size, $size
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = 'AntiAlias'
    $g.Clear($bg)

    if ($text) {
        $fontSize = [Math]::Max(12, [int]($size / 3))
        $font = New-Object System.Drawing.Font('Segoe UI', $fontSize, [System.Drawing.FontStyle]::Bold)
        $brush = [System.Drawing.Brushes]::White
        $sf = New-Object System.Drawing.StringFormat
        $sf.Alignment = 'Center'
        $sf.LineAlignment = 'Center'
        $rect = New-Object System.Drawing.RectangleF 0, 0, $size, $size
        $g.DrawString($text, $font, $brush, $rect, $sf)
    }

    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

New-Item -ItemType Directory -Force -Path 'assets' | Out-Null

Make-Png 'assets\favicon.png' 64 $brand $null
Make-Png 'assets\icon.png' 1024 $brand $null
Make-Png 'assets\splash.png' 1284 $brand 'Shine Car Wash'
Make-Png 'assets\adaptive-icon.png' 1024 $brand $null

# Bundle icon for the JS bundle
Make-Png 'assets\SHINE-LOGO.png' 512 $brand $null

Write-Host "Assets created:"
Get-ChildItem assets
