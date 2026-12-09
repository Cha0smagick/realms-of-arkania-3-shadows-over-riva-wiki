param(
  [Parameter(Mandatory=$true)][ValidateSet("grabar","cerrar")]
  [string]$Fase,
  [string]$Sesion = "acto1",
  [string]$Juego  = "D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic",
  [int]$CadaSegundos = 5
)

# TAS de Shadows over Riva: graba entradas + video, y luego extrae frames.
#
#   1) .\tas.ps1 -Fase grabar -Sesion acto1
#      -> arranca el juego, el grabador y ffmpeg. Juega tú (los clics del intro incluidos).
#   2) .\tas.ps1 -Fase cerrar -Sesion acto1
#      -> para todo y extrae un frame cada N segundos en capture\acto1\frames\
#
# Salidas:
#   capture\acto1.jsonl          eventos con tiempo en ms (reproducible con replay.ps1)
#   capture\acto1.mp4            video 1080p del escritorio recortado al juego
#   capture\acto1\frames\*.png   frames numerados

$raiz = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$cap  = Join-Path $raiz "capture"
$json = Join-Path $cap "$Sesion.jsonl"
$mp4  = Join-Path $cap "$Sesion.mp4"
$dirF = Join-Path $cap "$Sesion"
if (-not (Test-Path $dirF)) { New-Item -ItemType Directory -Force -Path $dirF | Out-Null }

if ($Fase -eq "grabar") {
  New-Item -ItemType Directory -Force -Path $cap | Out-Null
  Remove-Item (Join-Path $cap "STOP") -ErrorAction SilentlyContinue

  Get-Process dosbox -ErrorAction SilentlyContinue | Stop-Process -Force
  Start-Process -FilePath "cmd.exe" -ArgumentList "/c start.bat" -WorkingDirectory $Juego

  Start-Process powershell -WindowStyle Hidden -ArgumentList @(
    '-NoProfile','-ExecutionPolicy','Bypass','-File',"`"$raiz\tools\record.ps1`"",'-Salida',"`"$json`""
  )

  Start-Process ffmpeg -WindowStyle Hidden -ArgumentList @(
    '-y','-f','gdigrab','-framerate','30','-i','desktop',
    '-vf','crop=1920:1080:0:0','-c:v','libx264','-preset','veryfast','-crf','24',"`"$mp4`""
  )

  Write-Host ""
  Write-Host "GRABANDO. Juega la sesion (los splash se pasan con clics)." -ForegroundColor Green
  Write-Host "Cuando termines:  .\tas.ps1 -Fase cerrar -Sesion $Sesion"
  exit
}

# ---- cerrar ----
New-Item -ItemType File -Path (Join-Path $cap "STOP") -Force | Out-Null
Start-Sleep -Seconds 2
Get-Process ffmpeg -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 1
Get-Process dosbox -ErrorAction SilentlyContinue | Stop-Process -Force

if (-not (Test-Path $mp4)) { Write-Host "No hay video en $mp4" -ForegroundColor Yellow; exit 1 }

$frames = Join-Path $dirF "frames"
New-Item -ItemType Directory -Force -Path $frames | Out-Null
& ffmpeg -y -i $mp4 -vf "fps=1/$CadaSegundos" (Join-Path $frames "f_%04d.png") 2>&1 | Out-Null

$n = (Get-ChildItem $frames -Filter *.png | Measure-Object).Count
$ev = if (Test-Path $json) { (Get-Content $json | Measure-Object).Count } else { 0 }
Write-Host ""
Write-Host ("sesion: {0}" -f $Sesion) -ForegroundColor Green
Write-Host ("  eventos: {0}" -f $ev)
Write-Host ("  frames : {0} en {1}" -f $n, $frames)
Write-Host ("  video  : {0}" -f $mp4)
