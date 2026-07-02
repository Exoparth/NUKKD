Add-Type -AssemblyName System.Drawing
$sourceImage = "C:\Parth\NUKKD\app\src\assets\NukkdApp.jpeg"
$img = [System.Drawing.Image]::FromFile($sourceImage)

# Generate Android icons
$androidSizes = @{
    "mipmap-mdpi" = 48
    "mipmap-hdpi" = 72
    "mipmap-xhdpi" = 96
    "mipmap-xxhdpi" = 144
    "mipmap-xxxhdpi" = 192
}

$androidBaseDir = "C:\Parth\NUKKD\app\android\app\src\main\res"

foreach ($bucket in $androidSizes.Keys) {
    $size = $androidSizes[$bucket]
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($bmp)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.DrawImage($img, 0, 0, $size, $size)
    
    $path = Join-Path (Join-Path $androidBaseDir $bucket) "ic_launcher.png"
    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    
    $pathRound = Join-Path (Join-Path $androidBaseDir $bucket) "ic_launcher_round.png"
    $bmp.Save($pathRound, [System.Drawing.Imaging.ImageFormat]::Png)
    
    $graphics.Dispose()
    $bmp.Dispose()
    Write-Host "Created Android icon $size x $size for $bucket"
}

# Generate iOS icons
$iosSizes = @{
    "icon-40.png" = 40
    "icon-60.png" = 60
    "icon-58.png" = 58
    "icon-87.png" = 87
    "icon-80.png" = 80
    "icon-120.png" = 120
    "icon-180.png" = 180
    "icon-1024.png" = 1024
}

$iosBaseDir = "C:\Parth\NUKKD\app\ios\app\Images.xcassets\AppIcon.appiconset"

foreach ($fileName in $iosSizes.Keys) {
    $size = $iosSizes[$fileName]
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($bmp)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.DrawImage($img, 0, 0, $size, $size)
    
    $path = Join-Path $iosBaseDir $fileName
    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    
    $graphics.Dispose()
    $bmp.Dispose()
    Write-Host "Created iOS icon $size x $size named $fileName"
}

# Convert NukkdApp.jpeg to logo.png in assets
$logoPath = "C:\Parth\NUKKD\app\src\assets\logo.png"
$bmp = New-Object System.Drawing.Bitmap($img.Width, $img.Height)
$graphics = [System.Drawing.Graphics]::FromImage($bmp)
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.DrawImage($img, 0, 0, $img.Width, $img.Height)
$bmp.Save($logoPath, [System.Drawing.Imaging.ImageFormat]::Png)
$graphics.Dispose()
$bmp.Dispose()
Write-Host "Updated src/assets/logo.png"

$img.Dispose()

