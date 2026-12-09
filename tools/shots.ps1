param(
  [string]$Proceso = "dosbox",
  [string]$Salida  = "capture\shots",
  [int]$CadaSegundos = 2,
  [int]$Cuantas = 5
)

# Captura la ventana del emulador por PrintWindow (funciona aunque este tapada).
# Uso:  .\shots.ps1 -CadaSegundos 2 -Cuantas 10

Add-Type -AssemblyName System.Drawing
Add-Type @"
using System; using System.Runtime.InteropServices;
public class Cap {
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L,T,R,B; }
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr dc, uint flags);
  [DllImport("user32.dll")] public static extern IntPtr GetWindowDC(IntPtr h);
  [DllImport("user32.dll")] public static extern int ReleaseDC(IntPtr h, IntPtr dc);
  [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr h);
}
"@

if (-not (Test-Path $Salida)) { New-Item -ItemType Directory -Force -Path $Salida | Out-Null }

$p = Get-Process $Proceso -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $p) { throw "No hay proceso $Proceso" }
$h = $p.MainWindowHandle

for ($i = 1; $i -le $Cuantas; $i++) {
  $r = New-Object Cap+RECT
  [Cap]::GetWindowRect($h, [ref]$r) | Out-Null
  $w = $r.R - $r.L; $hh = $r.B - $r.T
  if ($w -le 0 -or $hh -le 0) { throw "Ventana sin tamaño" }

  $bmp = New-Object System.Drawing.Bitmap $w, $hh
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $dc = $g.GetHdc()
  $ok = [Cap]::PrintWindow($h, $dc, 2)   # PW_RENDERFULLCONTENT
  $g.ReleaseHdc($dc)
  $g.Dispose()

  $file = Join-Path $Salida ("shot_{0:000}.png" -f $i)
  $bmp.Save($file, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()

  # heuristica de negro: media de pocos pixeles
  Write-Host ("{0}: {1}x{2} printwindow={3}" -f $file, $w, $hh, $ok)
  Start-Sleep -Seconds $CadaSegundos
}
