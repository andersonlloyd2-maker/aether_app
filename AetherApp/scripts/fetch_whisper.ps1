# scripts/fetch_whisper.ps1
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$bin  = Join-Path $root "..\bin"
New-Item -Force -ItemType Directory $bin | Out-Null

# --- editable defaults (update if you want different models) ---
$ModelUrl   = "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-base.en.bin"
$ZipUrlGuess= "https://github.com/ggerganov/whisper.cpp/releases/latest/download/whisper-bin-x64.zip"
# ---------------------------------------------------------------

$zipPath = Join-Path $bin "whisper-bin-x64.zip"
$exePath = Join-Path $bin "whisper.exe"
$mdlPath = Join-Path $bin "ggml-base.en.bin"

Write-Host "[*] Downloading Whisper model..."
Invoke-WebRequest -Uri $ModelUrl -OutFile $mdlPath

Write-Host "[*] Downloading Windows binary (best guess)..."
try {
  Invoke-WebRequest -Uri $ZipUrlGuess -OutFile $zipPath
} catch {
  Write-Warning "Could not download $ZipUrlGuess"
  Write-Host "Open the latest release and download the Windows x64 binary zip manually:"
  Write-Host " -> https://github.com/ggerganov/whisper.cpp/releases"
  Write-Host "Then extract whisper.exe into: $bin"
  exit 1
}

Write-Host "[*] Extracting..."
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::ExtractToDirectory($zipPath, $bin, $true)

# Try to locate whisper.exe inside the extracted files
$exe = Get-ChildItem -Path $bin -Recurse -Filter "whisper.exe" | Select-Object -First 1
if ($exe -and (Test-Path $exe.FullName)) {
  Copy-Item $exe.FullName $exePath -Force
  Write-Host "[+] whisper.exe placed at $exePath"
} else {
  Write-Warning "Could not find whisper.exe in the archive."
  Write-Host "If needed, download manually from the latest release and place whisper.exe into $bin"
  exit 1
}

Write-Host "[✓] Done."