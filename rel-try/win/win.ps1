# Khizana from the Microsoft Store's package, tried step by step: win.ps1 <step> …
param([string]$Step, [string]$A, [string]$B, [string]$C)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$NAME = 'KhizanaLibrary.KhizanaLibrary'
$FAMILY = 'KhizanaLibrary.KhizanaLibrary_zfdfbthvpa2fy'
$LIB = "$env:APPDATA\Khizana"
$OWN = "$env:LOCALAPPDATA\Packages\$FAMILY"
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type -ReferencedAssemblies System.Windows.Forms, System.Drawing -TypeDefinition @'
using System; using System.Runtime.InteropServices; using System.Threading;
public static class Win {
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int n);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool MoveWindow(IntPtr h, int x, int y, int w, int t, bool r);
  [DllImport("user32.dll")] static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] static extern void mouse_event(uint f, int x, int y, int d, IntPtr e);
  [StructLayout(LayoutKind.Sequential)] struct KEYBDINPUT { public ushort vk, scan; public uint flags, time; public IntPtr extra; public uint a, b; }
  [StructLayout(LayoutKind.Sequential)] struct INPUT { public uint type; public KEYBDINPUT ki; }
  [DllImport("user32.dll")] static extern uint SendInput(uint n, INPUT[] i, int size);
  public static void Click(int x, int y) { SetCursorPos(x, y); Thread.Sleep(120); mouse_event(2, 0, 0, 0, IntPtr.Zero); Thread.Sleep(60); mouse_event(4, 0, 0, 0, IntPtr.Zero); }
  [DllImport("user32.dll")] static extern void keybd_event(byte v, byte s, uint f, IntPtr e);
  public static void WithWin(char c) { keybd_event(0x5B, 0, 0, IntPtr.Zero); Thread.Sleep(60); keybd_event((byte)char.ToUpper(c), 0, 0, IntPtr.Zero); Thread.Sleep(60); keybd_event((byte)char.ToUpper(c), 0, 2, IntPtr.Zero); keybd_event(0x5B, 0, 2, IntPtr.Zero); }
  [DllImport("user32.dll")] static extern uint MapVirtualKey(uint c, uint t);
  // «ctrl+shift+t» as a keyboard sends it: each key with its place too (SendKeys gives the letter alone)
  public static void Hard(string keys) {
    var all = new System.Collections.Generic.List<byte>();
    foreach (string k in keys.Split('+')) switch (k) {
      case "ctrl": all.Add(0x11); break; case "shift": all.Add(0x10); break; case "alt": all.Add(0x12); break; case "tab": all.Add(9); break; case "esc": all.Add(0x1B); break;
      case "enter": all.Add(0x0D); break; case "left": all.Add(0x25); break; case "right": all.Add(0x27); break; case "back": all.Add(8); break;
      default: all.Add(k.Length > 1 && k[0] == 'f' ? (byte)(0x6F + int.Parse(k.Substring(1))) : (byte)char.ToUpper(k[0])); break; }
    foreach (byte v in all) { keybd_event(v, (byte)MapVirtualKey(v, 0), v >= 0x25 && v <= 0x28 ? 1u : 0u, IntPtr.Zero); Thread.Sleep(40); }
    all.Reverse();
    foreach (byte v in all) { keybd_event(v, (byte)MapVirtualKey(v, 0), (v >= 0x25 && v <= 0x28 ? 1u : 0u) | 2u, IntPtr.Zero); Thread.Sleep(20); }
  }
  public static void Type(string s) { foreach (char c in s) { var i = new INPUT[2]; i[0].type = i[1].type = 1; i[0].ki.scan = i[1].ki.scan = c; i[0].ki.flags = 4; i[1].ki.flags = 6; SendInput(2, i, Marshal.SizeOf(typeof(INPUT))); Thread.Sleep(25); } }
}
'@
[void][Win]::SetProcessDPIAware()
function Say($t) { Write-Output "$((Get-Date).ToString('HH:mm:ss')) $t" }
function Running { Get-CimInstance Win32_Process -Filter "Name='Khizana.exe'" | Select-Object ProcessId, ExecutablePath, CommandLine }
switch ($Step) {
  'install' {
    Add-AppxPackage -Path $A -ForceApplicationShutdown
    $p = Get-AppxPackage $NAME
    Say "installed: $($p.PackageFullName) $($p.Status) at $($p.InstallLocation)"
    if ($p.PackageFamilyName -ne $FAMILY) { throw "the family is $($p.PackageFamilyName)" }
  }
  'open' {
    # as the Start menu does
    Start-Process explorer.exe "shell:AppsFolder\$FAMILY!Khizana"
    for ($i = 0; $i -lt 60; $i++) { Start-Sleep -Milliseconds 500; $w = Get-Process Khizana -ErrorAction SilentlyContinue | Where-Object MainWindowHandle -ne 0; if ($w) { break } }
    if (-not $w) { throw 'no window came' }
    Say "the window came: «$($w.MainWindowTitle)»"
  }
  'link' { Start-Process $A; Say "asked for $A" }
  'who' { Running | Format-List | Out-String -Width 400 }
  'close' {
    foreach ($p in Get-Process Khizana -ErrorAction SilentlyContinue) { [void]$p.CloseMainWindow() }
    for ($i = 0; $i -lt 40; $i++) { Start-Sleep -Milliseconds 250; if (-not (Get-Process Khizana -ErrorAction SilentlyContinue)) { Say 'closed'; return } }
    throw 'still running ten seconds after its window was closed'
  }
  'files' {
    Say "the library: $LIB"
    Get-ChildItem $LIB -ErrorAction SilentlyContinue | Select-Object Name, Length, LastWriteTime | Format-Table -AutoSize | Out-String -Width 200
    Say "what the package keeps apart: $OWN"
    Get-ChildItem $OWN -Recurse -File -ErrorAction SilentlyContinue | Select-Object @{n='F';e={$_.FullName.Substring($OWN.Length)}}, Length | Format-Table -AutoSize | Out-String -Width 250
    Say "the window's own data:"
    Get-ChildItem "$env:LOCALAPPDATA\org.khizanalibrary.app", "$env:APPDATA\org.khizanalibrary.app" -ErrorAction SilentlyContinue | Select-Object FullName | Format-Table -HideTableHeaders | Out-String -Width 200
  }
  'site' {
    # the website's own program, installed as a reader does (quietly)
    curl.exe -sSL -o "$env:TEMP\site.exe" https://khizanalibrary.org/download/windows
    Start-Process "$env:TEMP\site.exe" -ArgumentList '/S' -Wait
    $x = Get-ChildItem "$env:LOCALAPPDATA\Khizana\Khizana.exe" -ErrorAction SilentlyContinue
    Say "the website's: $($x.FullName) $($x.VersionInfo.FileVersion)"
  }
  'openx' { Start-Process $A; Start-Sleep 4; Say "started $A" }
  'tasks' { schtasks /Query /FO LIST | Select-String 'khizana'; Say 'the tasks of Task Scheduler with this name are above' }
  'screen' { Set-DisplayResolution -Width $A -Height $B -Force; Start-Sleep 2; Say "the screen is $A x $B" }
  'place' {
    # the window at a place and a size of its own: x y «w,h»
    $wh = $C -split ','
    $h = (Get-Process Khizana | Where-Object MainWindowHandle -ne 0 | Select-Object -First 1).MainWindowHandle
    [void][Win]::ShowWindow($h, 9); [void][Win]::MoveWindow($h, $A, $B, $wh[0], $wh[1], $true); [void][Win]::SetForegroundWindow($h)
    Say "placed at $A,$B $C"
  }
  'click' { [Win]::Click([int]$A, [int]$B); Start-Sleep -Milliseconds 400; Say "clicked $A,$B" }
  'type' { [Win]::Type($A); Start-Sleep -Milliseconds 300; Say "typed" }
  'hard' { [Win]::Hard($A); Start-Sleep -Milliseconds 300; Say "keyboard $A" }
  'key' { [System.Windows.Forms.SendKeys]::SendWait($A); Start-Sleep -Milliseconds 300; Say "key $A" }
  'port' {
    # the web view's port for tools, by Windows' own setting for it (Khizana itself lets no one open it, PROT-14)
    foreach ($r in 'HKCU:', 'HKLM:') {
      $k = "$r\Software\Policies\Microsoft\Edge\WebView2\AdditionalBrowserArguments"
      [void](New-Item $k -Force)
      foreach ($n in '*', 'Khizana.exe', "$FAMILY!Khizana") { New-ItemProperty -LiteralPath $k -Name $n -Value "--remote-debugging-port=$A --remote-allow-origins=*" -Force | Out-Null }
    }
    Say "the page answers at $A from its next start"
  }
  'views' { Get-CimInstance Win32_Process -Filter "Name='msedgewebview2.exe'" | Where-Object CommandLine -notmatch '--type=' | ForEach-Object { $_.CommandLine } ; netstat -ano | Select-String 'LISTENING' | Select-String ':9\d\d\d ' }
  'offsite' {
    # the website's own program taken away, as Windows' settings do it (quietly)
    Start-Process "$env:LOCALAPPDATA\Khizana\uninstall.exe" -ArgumentList '/S' -Wait; Start-Sleep 6
    Say "the website's program is $(if (Test-Path "$env:LOCALAPPDATA\Khizana\Khizana.exe") { 'still there' } else { 'gone' })"
  }
  'win' { [Win]::WithWin($A[0]); Start-Sleep -Milliseconds 1200; Say "Windows key and $A" }
  'press' {
    # whatever on the screen has this name (a button of Windows' own, a notification): pressed at its middle
    Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
    [System.Windows.Automation.Condition]$c = [System.Windows.Automation.PropertyCondition]::new([System.Windows.Automation.AutomationElement]::NameProperty, [object]$A)
    for ($i = 0; $i -lt 20; $i++) { $e = [System.Windows.Automation.AutomationElement]::RootElement.FindFirst([System.Windows.Automation.TreeScope]::Descendants, $c); if ($e) { break }; Start-Sleep -Milliseconds 300 }
    if (-not $e) { throw "nothing is named $A" }
    $r = $e.Current.BoundingRectangle
    [Win]::Click([int]($r.X + $r.Width / 2), [int]($r.Y + $r.Height / 2)); Start-Sleep -Milliseconds 600
    Say "pressed $A at $($r.X),$($r.Y) $($r.Width)x$($r.Height)"
  }
  'names' {
    # what stands on the screen with a name, for a window of Windows' own
    Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
    $all = [System.Windows.Automation.AutomationElement]::RootElement.FindAll('Descendants', [System.Windows.Automation.Condition]::TrueCondition)
    foreach ($e in $all) { try { $n = $e.Current; if ($n.Name -and (-not $A -or $n.ClassName -match $A -or $n.ControlType.ProgrammaticName -match $A)) { "$($n.ControlType.ProgrammaticName) | $($n.ClassName) | $($n.Name)" } } catch {} }
  }
  'inside' {
    # a command of Windows PowerShell inside the package: what it writes goes to $B
    Remove-Item $B -ErrorAction SilentlyContinue
    Invoke-CommandInDesktopPackage -PackageFamilyName $FAMILY -AppId Khizana -Command powershell.exe -Args "-NoProfile -ExecutionPolicy Bypass -File `"$A`" `"$B`"" -PreventBreakaway
    for ($i = 0; $i -lt 60 -and -not (Test-Path "$B.done"); $i++) { Start-Sleep -Milliseconds 500 }
    Remove-Item "$B.done" -ErrorAction SilentlyContinue
    Get-Content $B -Encoding UTF8 -ErrorAction SilentlyContinue
  }
  'run' {
    # Khizana.exe itself inside the package, with its arguments
    Invoke-CommandInDesktopPackage -PackageFamilyName $FAMILY -AppId Khizana -Command "$((Get-AppxPackage $NAME).InstallLocation)\Khizana.exe" -Args "--$A" -PreventBreakaway
    Say "ran Khizana.exe --$A"
  }
  'task' {
    # a background task's runs, as Windows writes them down
    if ($A -eq 'on') { wevtutil set-log Microsoft-Windows-BackgroundTaskInfrastructure/Operational /enabled:true /quiet:true; Say 'writing them down'; return }
    Get-WinEvent -LogName Microsoft-Windows-BackgroundTaskInfrastructure/Operational -ErrorAction SilentlyContinue | Where-Object Message -match 'Khizana' | Select-Object -First 20 TimeCreated, Id, Message | Format-List | Out-String -Width 300
  }
  'uninstall' { Get-AppxPackage $NAME | Remove-AppxPackage; if (Get-AppxPackage $NAME) { throw 'still there' }; Say 'taken away' }
}
