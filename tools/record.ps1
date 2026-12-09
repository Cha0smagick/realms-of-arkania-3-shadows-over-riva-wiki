param(
  [string]$Salida = "capture\sesion.jsonl",
  [int]$Hz = 100
)

# Grabador de entradas (TAS) para Shadows over Riva.
# Pollea raton + teclas y escribe una linea JSON por evento con tiempo en ms.
# Se detiene creando el fichero capture\STOP en la misma carpeta.

$ErrorActionPreference = "Stop"
$dir = Split-Path -Parent $Salida
if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
$stop = Join-Path $dir "STOP"
Remove-Item $stop -ErrorAction SilentlyContinue

Add-Type @"
using System; using System.Runtime.InteropServices;
public class Poll {
  [DllImport("user32.dll")] public static extern short GetAsyncKeyState(int vk);
  [DllImport("user32.dll")] public static extern bool GetCursorPos(out P p);
  public struct P { public int X, Y; }
  public static int MX(){ P p; GetCursorPos(out p); return p.X; }
  public static int MY(){ P p; GetCursorPos(out p); return p.Y; }
  public static bool Down(int vk){ return (GetAsyncKeyState(vk) & 0x8000) != 0; }
}
"@

$vk = @{
  1 = "LMB"; 2 = "RMB"; 4 = "MMB"
  13 = "ENTER"; 27 = "ESC"; 32 = "SPACE"; 9 = "TAB"
  37 = "LEFT"; 38 = "UP"; 39 = "RIGHT"; 40 = "DOWN"
  112 = "F1"; 113 = "F2"; 114 = "F3"; 115 = "F4"; 116 = "F5"; 117 = "F6"
  118 = "F7"; 119 = "F8"; 120 = "F9"; 121 = "F10"
}

$sw = [Diagnostics.Stopwatch]::StartNew()
$state = @{}
$lw = New-Object IO.StreamWriter($Salida, $false)
$lastT = 0
$count = 0

while (-not (Test-Path $stop)) {
  $t = [int]$sw.ElapsedMilliseconds
  foreach ($k in $vk.Keys) {
    $d = [Poll]::Down($k)
    $prev = $state[$k]
    if ($d -ne $prev) {
      $state[$k] = $d
      if ($d) {
        $x = [Poll]::MX(); $y = [Poll]::MY()
        $line = '{"t":' + $t + ',"ev":"down","key":"' + $vk[$k] + '","vk":' + $k + ',"x":' + $x + ',"y":' + $y + '}'
      } else {
        $line = '{"t":' + $t + ',"ev":"up","key":"' + $vk[$k] + '","vk":' + $k + '}'
      }
      $lw.WriteLine($line); $count++; $lw.Flush()
    }
  }
  Start-Sleep -Milliseconds ([int](1000 / $Hz))
}

$lw.Close()
Write-Host ("eventos grabados: {0} en {1} ms -> {2}" -f $count, $sw.ElapsedMilliseconds, $Salida)
