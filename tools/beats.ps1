param(
  [string]$Juego = "D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic",
  [string]$Salida = "capture\beats",
  [int]$IntroClics = 55
)

# Sesion guiada: arranca, fuerza foco, pasa el intro con clics y captura pantallas
# concretas (hoja de personaje, inventario, automapa, diario) por PrintWindow.
# No depende del foco para capturar: la ventana puede estar tapada.

Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing @"
using System; using System.Runtime.InteropServices;
public class Beat {
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L,T,R,B; }
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, IntPtr p);
  [DllImport("kernel32.dll")] public static extern uint GetCurrentThreadId();
  [DllImport("user32.dll")] public static extern bool AttachThreadInput(uint a, uint b, bool f);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool BringWindowToTop(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr dc, uint flags);
  [DllImport("user32.dll")] public static extern void keybd_event(byte vk, byte sc, uint f, IntPtr e);
  [DllImport("user32.dll")] public static extern void mouse_event(uint f, uint dx, uint dy, uint d, IntPtr e);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  public static bool Tomar(IntPtr h){
    IntPtr fg=GetForegroundWindow(); uint t1=GetWindowThreadProcessId(fg,IntPtr.Zero), t2=GetCurrentThreadId();
    AttachThreadInput(t1,t2,true); ShowWindow(h,3); BringWindowToTop(h);
    bool r=SetForegroundWindow(h); AttachThreadInput(t1,t2,false); return r;
  }
  public static void Click(int x,int y){ SetCursorPos(x,y); mouse_event(2,0,0,0,IntPtr.Zero); mouse_event(4,0,0,0,IntPtr.Zero); }
  public static void Key(byte vk){ keybd_event(vk,0,0,IntPtr.Zero); keybd_event(vk,0,2,IntPtr.Zero); }
  public static bool Shot(IntPtr h, string path){
    RECT r; if(!GetWindowRect(h, out r)) return false;
    int w=r.R-r.L, hh=r.B-r.T; if(w<=0||hh<=0) return false;
    var bmp=new System.Drawing.Bitmap(w,hh);
    var g=System.Drawing.Graphics.FromImage(bmp);
    IntPtr dc=g.GetHdc(); bool ok=PrintWindow(h,dc,2); g.ReleaseHdc(dc); g.Dispose();
    bmp.Save(path, System.Drawing.Imaging.ImageFormat.Png); bmp.Dispose(); return ok;
  }
}
"@

if (-not (Test-Path $Salida)) { New-Item -ItemType Directory -Force -Path $Salida | Out-Null }

Get-Process dosbox -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Process -FilePath "cmd.exe" -ArgumentList "/c start.bat" -WorkingDirectory $Juego
Start-Sleep -Seconds 14
$p = Get-Process dosbox | Select-Object -First 1
$h = $p.MainWindowHandle
[Beat]::Tomar($h) | Out-Null

Write-Host "pasando intro ($IntroClics clics)"
1..$IntroClics | ForEach-Object { [Beat]::Click(960,540); Start-Sleep -Milliseconds 900 }
[Beat]::Click(700,590); Start-Sleep -Seconds 2   # dificultad: Principiante
[Beat]::Click(700,590); Start-Sleep -Seconds 3

$beat = 0
$capturas = @(
  @{ nombre = "01-templo";  tecla = $null; espera = 2 },
  @{ nombre = "02-hoja";    tecla = 0x77;  espera = 2 },   # F8 estado del heroe
  @{ nombre = "03-diario";  tecla = 0x74;  espera = 2 },   # F5 diario
  @{ nombre = "04-mapa";    tecla = 0x75;  espera = 2 },   # F6 automapa
  @{ nombre = "05-objetos"; tecla = 0x79;  espera = 2 }    # F10 distribuidor de objetos
)

foreach ($c in $capturas) {
  [Beat]::Tomar($h) | Out-Null   # el foco se pierde entre acciones: forzar antes de cada tecla
  if ($c.tecla) { [Beat]::Key([byte]$c.tecla); Start-Sleep -Seconds $c.espera }
  else { Start-Sleep -Seconds $c.espera }
  $beat++
  $file = Join-Path $Salida ("$($c.nombre).png")
  $ok = [Beat]::Shot($h, $file)
  Write-Host ("{0} -> {1}" -f $c.nombre, $ok)
}

Get-Process dosbox -ErrorAction SilentlyContinue | Stop-Process -Force
Write-Host "sesion terminada"
