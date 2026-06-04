$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$root = "C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp\src\static\icons"
if (!(Test-Path $root)) {
  New-Item -ItemType Directory -Path $root | Out-Null
}

function New-Canvas($size = 96) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::Transparent)
  return @{ Bitmap = $bmp; Graphics = $g }
}

function Save-Canvas($canvas, $path) {
  $canvas.Bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $canvas.Graphics.Dispose()
  $canvas.Bitmap.Dispose()
}

function Circle-Brush($hex) {
  return New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml($hex))
}

function Pen-Html($hex, $width = 6) {
  $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml($hex), $width)
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
  return $pen
}

function Draw-CategoryIcon($name, $bgHex, $outName) {
  $canvas = New-Canvas
  $g = $canvas.Graphics
  $bg = Circle-Brush $bgHex
  $whiteBrush = Circle-Brush "#ffffff"
  $whitePen = Pen-Html "#ffffff" 6

  $g.FillEllipse($bg, 8, 8, 80, 80)

  switch ($name) {
    "food" {
      $g.DrawLine($whitePen, 32, 26, 32, 66)
      $g.DrawLine($whitePen, 26, 26, 26, 40)
      $g.DrawLine($whitePen, 32, 26, 32, 40)
      $g.DrawLine($whitePen, 38, 26, 38, 40)
      $g.DrawLine($whitePen, 56, 26, 50, 42)
      $g.DrawLine($whitePen, 50, 42, 50, 66)
    }
    "bag" {
      $g.DrawArc($whitePen, 30, 22, 36, 28, 180, 180)
      $g.DrawRectangle($whitePen, 24, 34, 48, 34)
    }
    "car" {
      $g.DrawRectangle($whitePen, 24, 38, 48, 18)
      $g.DrawLine($whitePen, 30, 38, 38, 28)
      $g.DrawLine($whitePen, 58, 38, 50, 28)
      $g.FillEllipse($whiteBrush, 28, 54, 10, 10)
      $g.FillEllipse($whiteBrush, 58, 54, 10, 10)
    }
    "home" {
      $points = @(
        (New-Object System.Drawing.Point 24, 42),
        (New-Object System.Drawing.Point 48, 24),
        (New-Object System.Drawing.Point 72, 42)
      )
      $g.DrawPolygon($whitePen, $points)
      $g.DrawRectangle($whitePen, 28, 42, 40, 28)
      $g.DrawRectangle($whitePen, 43, 52, 10, 18)
    }
    "game" {
      $g.DrawArc($whitePen, 20, 34, 56, 28, 200, 140)
      $g.DrawLine($whitePen, 20, 48, 28, 60)
      $g.DrawLine($whitePen, 76, 48, 68, 60)
      $g.DrawLine($whitePen, 34, 47, 34, 59)
      $g.DrawLine($whitePen, 28, 53, 40, 53)
      $g.FillEllipse($whiteBrush, 56, 46, 8, 8)
      $g.FillEllipse($whiteBrush, 64, 54, 8, 8)
    }
    "medical" {
      $g.FillRectangle($whiteBrush, 42, 24, 12, 44)
      $g.FillRectangle($whiteBrush, 26, 40, 44, 12)
    }
    "education" {
      $points = @(
        (New-Object System.Drawing.Point 18, 38),
        (New-Object System.Drawing.Point 48, 24),
        (New-Object System.Drawing.Point 78, 38),
        (New-Object System.Drawing.Point 48, 52)
      )
      $g.FillPolygon($whiteBrush, $points)
      $g.DrawLine($whitePen, 30, 46, 30, 60)
      $g.DrawLine($whitePen, 66, 46, 66, 60)
      $g.DrawLine($whitePen, 30, 60, 66, 60)
    }
    "more" {
      $g.FillEllipse($whiteBrush, 26, 42, 10, 10)
      $g.FillEllipse($whiteBrush, 43, 42, 10, 10)
      $g.FillEllipse($whiteBrush, 60, 42, 10, 10)
    }
    "pet" {
      $g.FillEllipse($whiteBrush, 42, 46, 18, 16)
      $g.FillEllipse($whiteBrush, 28, 34, 10, 12)
      $g.FillEllipse($whiteBrush, 42, 28, 10, 12)
      $g.FillEllipse($whiteBrush, 56, 34, 10, 12)
      $g.FillEllipse($whiteBrush, 66, 44, 10, 12)
    }
    "gift" {
      $g.DrawRectangle($whitePen, 24, 40, 48, 28)
      $g.DrawLine($whitePen, 48, 40, 48, 68)
      $g.DrawLine($whitePen, 24, 52, 72, 52)
      $g.DrawArc($whitePen, 30, 24, 18, 20, 0, 180)
      $g.DrawArc($whitePen, 48, 24, 18, 20, 0, 180)
    }
    "trip" {
      $g.DrawRectangle($whitePen, 26, 32, 44, 36)
      $g.DrawArc($whitePen, 36, 22, 24, 14, 180, 180)
      $g.DrawLine($whitePen, 40, 48, 56, 48)
    }
    "fitness" {
      $g.DrawLine($whitePen, 26, 48, 70, 48)
      $g.DrawLine($whitePen, 26, 38, 26, 58)
      $g.DrawLine($whitePen, 34, 40, 34, 56)
      $g.DrawLine($whitePen, 62, 40, 62, 56)
      $g.DrawLine($whitePen, 70, 38, 70, 58)
    }
    "wallet" {
      $g.DrawRectangle($whitePen, 22, 32, 52, 34)
      $g.DrawRectangle($whitePen, 46, 40, 28, 18)
      $g.FillEllipse($whiteBrush, 54, 46, 6, 6)
    }
    "shield" {
      $points = @(
        (New-Object System.Drawing.Point 48, 20),
        (New-Object System.Drawing.Point 68, 28),
        (New-Object System.Drawing.Point 68, 48),
        (New-Object System.Drawing.Point 48, 70),
        (New-Object System.Drawing.Point 28, 48),
        (New-Object System.Drawing.Point 28, 28)
      )
      $g.DrawPolygon($whitePen, $points)
      $g.DrawLine($whitePen, 48, 30, 48, 58)
    }
    "family" {
      $g.FillEllipse($whiteBrush, 24, 28, 16, 16)
      $g.FillEllipse($whiteBrush, 42, 22, 20, 20)
      $g.FillEllipse($whiteBrush, 62, 28, 16, 16)
      $g.FillEllipse($whiteBrush, 20, 48, 24, 16)
      $g.FillEllipse($whiteBrush, 40, 46, 24, 18)
      $g.FillEllipse($whiteBrush, 60, 48, 20, 16)
    }
    "chart" {
      $g.FillPie($whiteBrush, 24, 24, 44, 44, 270, 120)
      $g.DrawEllipse($whitePen, 24, 24, 44, 44)
      $g.DrawLine($whitePen, 46, 46, 46, 24)
      $g.DrawLine($whitePen, 46, 46, 66, 58)
    }
  }

  Save-Canvas $canvas (Join-Path $root $outName)
}

function Draw-NavIcon($name, $active, $outName) {
  $canvas = New-Canvas 72
  $g = $canvas.Graphics
  $color = if ($active) { "#ff8b1f" } else { "#9b846e" }
  $pen = Pen-Html $color 4
  $brush = Circle-Brush $color

  switch ($name) {
    "home" {
      $pts = @(
        (New-Object System.Drawing.Point 18, 34),
        (New-Object System.Drawing.Point 36, 20),
        (New-Object System.Drawing.Point 54, 34)
      )
      $g.DrawPolygon($pen, $pts)
      $g.DrawRectangle($pen, 22, 34, 28, 20)
    }
    "ledger" {
      $g.DrawRectangle($pen, 20, 18, 32, 40)
      $g.DrawLine($pen, 28, 18, 28, 58)
      $g.DrawLine($pen, 34, 28, 46, 28)
      $g.DrawLine($pen, 34, 38, 46, 38)
    }
    "stats" {
      $g.DrawArc($pen, 18, 18, 36, 36, 0, 270)
      $g.DrawLine($pen, 36, 36, 36, 18)
      $g.DrawLine($pen, 36, 36, 52, 44)
    }
    "profile" {
      $g.DrawEllipse($pen, 26, 16, 20, 20)
      $g.DrawArc($pen, 18, 34, 36, 22, 200, 140)
    }
    "add" {
      $bg = Circle-Brush "#ff8b1f"
      $g.FillEllipse($bg, 4, 4, 64, 64)
      $whitePen = Pen-Html "#ffffff" 6
      $g.DrawLine($whitePen, 36, 20, 36, 52)
      $g.DrawLine($whitePen, 20, 36, 52, 36)
    }
  }

  Save-Canvas $canvas (Join-Path $root $outName)
}

$categoryIcons = @(
  @{ n = "food"; c = "#ff7a1a"; f = "cat-food.png" },
  @{ n = "bag"; c = "#ffb81a"; f = "cat-bag.png" },
  @{ n = "car"; c = "#4d8df7"; f = "cat-car.png" },
  @{ n = "home"; c = "#56bf70"; f = "cat-home.png" },
  @{ n = "game"; c = "#9b68f5"; f = "cat-game.png" },
  @{ n = "medical"; c = "#ff5d42"; f = "cat-medical.png" },
  @{ n = "education"; c = "#a565f3"; f = "cat-education.png" },
  @{ n = "more"; c = "#98a2b3"; f = "cat-more.png" },
  @{ n = "pet"; c = "#8f8f8f"; f = "cat-pet.png" },
  @{ n = "gift"; c = "#ff6b4a"; f = "cat-gift.png" },
  @{ n = "trip"; c = "#666666"; f = "cat-trip.png" },
  @{ n = "fitness"; c = "#555555"; f = "cat-fitness.png" },
  @{ n = "wallet"; c = "#4d8df7"; f = "cat-wallet.png" },
  @{ n = "shield"; c = "#ff9d32"; f = "feature-safe.png" },
  @{ n = "family"; c = "#56bf70"; f = "feature-family.png" },
  @{ n = "chart"; c = "#ffb81a"; f = "feature-chart.png" }
)

foreach ($icon in $categoryIcons) {
  Draw-CategoryIcon $icon.n $icon.c $icon.f
}

$navIcons = @(
  @{ n = "home"; a = $false; f = "nav-home.png" },
  @{ n = "home"; a = $true; f = "nav-home-active.png" },
  @{ n = "ledger"; a = $false; f = "nav-ledger.png" },
  @{ n = "ledger"; a = $true; f = "nav-ledger-active.png" },
  @{ n = "stats"; a = $false; f = "nav-stats.png" },
  @{ n = "stats"; a = $true; f = "nav-stats-active.png" },
  @{ n = "profile"; a = $false; f = "nav-profile.png" },
  @{ n = "profile"; a = $true; f = "nav-profile-active.png" },
  @{ n = "add"; a = $true; f = "nav-add.png" }
)

foreach ($icon in $navIcons) {
  Draw-NavIcon $icon.n $icon.a $icon.f
}
