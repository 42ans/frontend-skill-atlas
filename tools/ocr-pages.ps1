param(
  [Parameter(Mandatory=$true)][string]$Dir,
  [Parameter(Mandatory=$true)][string]$Out,
  [switch]$Force
)

# 用 Windows 自带 OCR（Windows.Media.Ocr）批量识别渲染好的书页。
# 适用：扫描件 / 字体缺 ToUnicode 的 PDF，pdfjs 取不到文本层时。
# 用法：powershell -NoProfile -File tools/ocr-pages.ps1 -Dir <PNG 目录> -Out <TXT 目录> [-Force]
# 输出：<Out>/NNNN.txt （逐行，与图像页号一一对应，不删除原图）

Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile,Windows.Storage,ContentType=WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder,Windows.Graphics.Imaging,ContentType=WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine,Windows.Foundation,ContentType=WindowsRuntime]

$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
})[0]

function Await($WinRtTask, $ResultType) {
  $asTask = $asTaskGeneric.MakeGenericMethod($ResultType)
  $netTask = $asTask.Invoke($null, @($WinRtTask))
  $netTask.Wait(-1) | Out-Null
  $netTask.Result
}

$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
if (-not $engine) { Write-Error 'no OCR engine for user profile languages'; exit 1 }
$lang = $engine.RecognizerLanguage.LanguageTag

New-Item -ItemType Directory -Force -Path $Out | Out-Null
$pngs = Get-ChildItem -Path $Dir -Filter *.png | Sort-Object Name
$total = $pngs.Count
$done = 0; $skipped = 0
$sw = [System.Diagnostics.Stopwatch]::StartNew()

foreach ($p in $pngs) {
  $target = Join-Path $Out ([System.IO.Path]::GetFileNameWithoutExtension($p.Name) + '.txt')
  if (-not $Force -and (Test-Path $target)) { $skipped++; continue }

  $file = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($p.FullName)) ([Windows.Storage.StorageFile])
  $stream = Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $decoder = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $bitmap = Await ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $result = Await ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])

  $lines = New-Object System.Collections.Generic.List[string]
  foreach ($line in $result.Lines) { $lines.Add($line.Text) }
  [System.IO.File]::WriteAllText($target, ($lines -join "`n"), (New-Object System.Text.UTF8Encoding($false)))

  $stream.Dispose()
  $bitmap.Dispose()
  $done++
  if ($done % 10 -eq 0) {
    $rate = $done / [Math]::Max($sw.Elapsed.TotalSeconds, 0.001)
    Write-Host ("`r{0}/{1} ({2:N1} pages/s)      " -f $done, $total, $rate) -NoNewline
  }
}

Write-Host ""
Write-Host ("DONE lang={0} ocr={1} skipped={2} total={3} elapsed={4:N1}s -> {5}" -f $lang, $done, $skipped, $total, $sw.Elapsed.TotalSeconds, $Out)
