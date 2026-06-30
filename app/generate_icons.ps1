Add-Type -AssemblyName System.Drawing
$sourceImage = "C:\Users\Parth Panchal\.gemini\antigravity-ide\brain\97af80bb-14b5-4afc-931d-3bd886ff09fa\nukkd_logo_1782749625049.png"
$img = [System.Drawing.Image]::FromFile($sourceImage)

$sizes = @{
    "mipmap-mdpi" = 48
    "mipmap-hdpi" = 72
    "mipmap-xhdpi" = 96
    "mipmap-xxhdpi" = 144
    "mipmap-xxxhdpi" = 192
}

$baseDir = "C:\Parth\NUKKD\app\android\app\src\main\res"

foreach ($bucket in $sizes.Keys) {
    $size = $sizes[$bucket]
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($bmp)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.DrawImage($img, 0, 0, $size, $size)
    
    $path = Join-Path (Join-Path $baseDir $bucket) "ic_launcher.png"
    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    
    $pathRound = Join-Path (Join-Path $baseDir $bucket) "ic_launcher_round.png"
    $bmp.Save($pathRound, [System.Drawing.Imaging.ImageFormat]::Png)
    
    $graphics.Dispose()
    $bmp.Dispose()
    Write-Host "Created $size x $size for $bucket"
}

$img.Dispose()
