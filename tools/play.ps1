param(
  [string]$Acciones = "",     # JSON: [{"t":1500,"click":[960,540]},{"t":800,"key":"ENTER"}]
  [string]$Juego = "D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic",
  [switch]$SoloMapear            # no lanza el juego, solo ejecuta acciones
)

# Driver de entradas para capturas guiadas (M10.3).
# Envia clics/teclas con SendInput y espera entre acciones.
# Uso rapido (saltar splashes hasta el templo):
#   .\play.ps1 -Acciones '[{"t":12000,"click":[960,540]},{"t":1200,"click":[960,540]}]'

Add-Type @"
using System; using System.Runtime.InteropServices;
public class Inp {
  [StructLayout(LayoutKind.Sequential)] public struct MI { public int dx,dy; public uint data,flags,time; public IntPtr extra; }
  [StructLayout(LayoutKind.Sequential)] public struct KI { public ushort wVk,wScan; public uint flags,time; public IntPtr extra; }
  [StructLayout(LayoutKind.Explicit)] public struct U { [FieldOffset(0)] public MI mi; [FieldOffset(0)] public KI ki; }
  [StructLayout(LayoutKind.Sequential)] public struct I { public uint type; public U u; }
  [DllImport("user32.dll", SetLastError=true)] public static extern uint SendInput(uint n, I[] p, int cb);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x,int y);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  public static void Click(){ var a=new I[1]; a[0].type=0; a[0].u.mi.flags=0x0002; SendInput(1,a,Marshal.SizeOf(typeof(I)));
                              var b=new I[1]; b[0].type=0; b[0].u.mi.flags=0x0004; SendInput(1,b,Marshal.SizeOf(typeof(I))); }
  public static void Key(ushort vk){ var a=new I[1]; a[0].type=1; a[0].u.ki.wVk=vk; SendInput(1,a,Marshal.SizeOf(typeof(I)));
                                     var b=new I[1]; b[0].type=1; b[0].u.ki.wVk=vk; b[0].u.ki.flags=2; SendInput(1,b,Marshal.SizeOf(typeof(I))); }
}
"@

if (-not $SoloMapear) {
  Get-Process dosbox -ErrorAction SilentlyContinue | Stop-Process -Force
  Start-Process -FilePath "cmd.exe" -ArgumentList "/c start.bat" -WorkingDirectory $Juego
}

$lista = if ($Acciones) { $Acciones | ConvertFrom-Json } else { @(
  @{ t = 18000; click = @(960, 540) },
  @{ t = 1500;  click = @(960, 540) },
  @{ t = 1500;  click = @(960, 540) },
  @{ t = 1500;  click = @(960, 540) },
  @{ t = 1500;  click = @(960, 540) },
  @{ t = 1500;  click = @(960, 540) }
) }

foreach ($a in $lista) {
  Start-Sleep -Milliseconds ([int]$a.t)
  $p = Get-Process dosbox -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($p) { [Inp]::SetForegroundWindow($p.MainWindowHandle) | Out-Null }
  if ($a.click) {
    [Inp]::SetCursorPos([int]$a.click[0], [int]$a.click[1]) | Out-Null
    Start-Sleep -Milliseconds 120
    [Inp]::Click()
    Write-Host ("click {0},{1}" -f $a.click[0], $a.click[1])
  }
  if ($a.key) { [Inp]::Key([int]$a.key); Write-Host ("key {0}" -f $a.key) }
}
Write-Host "acciones completadas"
