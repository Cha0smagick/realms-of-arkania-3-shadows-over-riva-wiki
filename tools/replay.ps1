param(
  [string]$Entrada = "capture\sesion.jsonl",
  [string]$Juego = "D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic",
  [switch]$SinLanzar,       # no lanza el juego (para pruebas)
  [int]$Pausa = 3000        # ms de margen inicial (arranque del emulador)
)

# Reproductor de la sesion grabada: aplica cada evento respetando los tiempos.
# Uso normal:
#   1) .\record.ps1 -Salida capture\acto1.jsonl
#   2) (juegas / das los clics)
#   3) New-Item capture\STOP
#   4) .\replay.ps1 -Entrada capture\acto1.jsonl

$ErrorActionPreference = "Stop"
if (-not (Test-Path $Entrada)) { throw "No existe $Entrada" }

Add-Type @"
using System; using System.Runtime.InteropServices;
public class Inj {
  [StructLayout(LayoutKind.Sequential)] public struct MI { public int dx,dy; public uint data,flags,time; public IntPtr extra; }
  [StructLayout(LayoutKind.Sequential)] public struct KI { public ushort wVk,wScan; public uint flags,time; public IntPtr extra; }
  [StructLayout(LayoutKind.Explicit)] public struct U { [FieldOffset(0)] public MI mi; [FieldOffset(0)] public KI ki; }
  [StructLayout(LayoutKind.Sequential)] public struct I { public uint type; public U u; }
  [DllImport("user32.dll")] public static extern uint SendInput(uint n, I[] p, int cb);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x,int y);
  public static void Move(int x,int y){ SetCursorPos(x,y); }
  public static void Mouse(uint f){ var a=new I[1]; a[0].type=0; a[0].u.mi.flags=f; SendInput(1,a,Marshal.SizeOf(typeof(I))); }
  public static void Key(ushort vk,bool up){ var a=new I[1]; a[0].type=1; a[0].u.ki.wVk=vk; if(up) a[0].u.ki.flags=2; SendInput(1,a,Marshal.SizeOf(typeof(I))); }
}
"@

if (-not $SinLanzar) {
  Get-Process dosbox -ErrorAction SilentlyContinue | Stop-Process -Force
  Start-Process -FilePath "cmd.exe" -ArgumentList "/c start.bat" -WorkingDirectory $Juego
  Start-Sleep -Milliseconds $Pausa
}

$ini = [Diagnostics.Stopwatch]::StartNew()
$n = 0
foreach ($line in Get-Content $Entrada) {
  if (-not $line.Trim()) { continue }
  $e = $line | ConvertFrom-Json
  $espera = $e.t - $ini.ElapsedMilliseconds
  if ($espera -gt 0) { Start-Sleep -Milliseconds $espera }
  switch ($e.key) {
    "LMB" { [Inj]::Mouse($(if ($e.ev -eq "down") { 2 } else { 4 })) }
    "RMB" { [Inj]::Mouse($(if ($e.ev -eq "down") { 8 } else { 16 })) }
    "MMB" { [Inj]::Mouse($(if ($e.ev -eq "down") { 32 } else { 64 })) }
    default {
      if ($e.x -and $e.ev -eq "down") { [Inj]::Move([int]$e.x, [int]$e.y) }
      [Inj]::Key([int]$e.vk, ($e.ev -eq "up"))
    }
  }
  $n++
}
Write-Host ("eventos reproducidos: {0} en {1} ms" -f $n, $ini.ElapsedMilliseconds)
