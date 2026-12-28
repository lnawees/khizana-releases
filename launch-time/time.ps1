Add-Type -ReferencedAssemblies System.Drawing,System.Core -TypeDefinition @'
using System; using System.Diagnostics; using System.Drawing; using System.Runtime.InteropServices; using System.Collections.Generic; using System.Threading;
public static class L {
  [DllImport("ntdll.dll")] static extern int NtSetSystemInformation(int c, ref int v, int len);
  [DllImport("advapi32.dll", SetLastError=true)] static extern bool OpenProcessToken(IntPtr h, uint a, out IntPtr t);
  [DllImport("advapi32.dll", SetLastError=true, CharSet=CharSet.Unicode)] static extern bool LookupPrivilegeValue(string s, string n, out long l);
  [StructLayout(LayoutKind.Sequential, Pack=4)] struct TP { public int Count; public long Luid; public int Attr; }
  [DllImport("advapi32.dll", SetLastError=true)] static extern bool AdjustTokenPrivileges(IntPtr t, bool d, ref TP n, int l, IntPtr p, IntPtr r);
  // what Windows keeps of the disk in memory is let go: the next start reads the disk, as after the PC was turned on
  public static int Forget() { IntPtr t; OpenProcessToken(Process.GetCurrentProcess().Handle, 0x28, out t); long l; LookupPrivilegeValue(null, "SeProfileSingleProcessPrivilege", out l);
    var tp = new TP { Count = 1, Luid = l, Attr = 2 }; AdjustTokenPrivileges(t, false, ref tp, 0, IntPtr.Zero, IntPtr.Zero); int v = 3; NtSetSystemInformation(80, ref v, 4); v = 4; return NtSetSystemInformation(80, ref v, 4); }
  [DllImport("kernel32.dll", CharSet=CharSet.Unicode)] static extern IntPtr CreateJobObject(IntPtr a, string n);
  [DllImport("kernel32.dll")] static extern bool SetInformationJobObject(IntPtr j, int c, ref CR i, int l);
  [DllImport("kernel32.dll")] static extern bool AssignProcessToJobObject(IntPtr j, IntPtr p);
  [DllImport("kernel32.dll")] public static extern bool TerminateJobObject(IntPtr j, uint c);
  [StructLayout(LayoutKind.Sequential)] struct CR { public uint Flags; public uint Rate; }
  // percent: the share of the machine's processors the program and all it starts may take
  public static IntPtr Start(string exe, string args, int percent, out Process p) { var j = CreateJobObject(IntPtr.Zero, null); if (percent < 100) { var c = new CR { Flags = 5, Rate = (uint)percent * 100 }; SetInformationJobObject(j, 15, ref c, 8); }
    AssignSelfChild = j; p = Process.Start(new ProcessStartInfo(exe, args) { UseShellExecute = false }); AssignProcessToJobObject(j, p.Handle); return j; }
  static IntPtr AssignSelfChild;
  delegate bool EW(IntPtr h, IntPtr l); [DllImport("user32.dll")] static extern bool EnumWindows(EW f, IntPtr l); [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint p); [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [StructLayout(LayoutKind.Sequential)] struct R { public int l, t, r, b; } [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out R r);
  public static string Frames; // a folder: the window as it stands, every 60 ms at the most
  public static string Watch(Process p, int limit) { long shot = -100; int shots = 0; var s = Stopwatch.StartNew(); double win = -1, drawn = -1, most = 0; int best = 0; var log = new List<string>();
    using (var bmp = new Bitmap(160, 100)) while (s.ElapsedMilliseconds < limit) { IntPtr h = IntPtr.Zero; R rc = new R();
      EnumWindows((w, _) => { uint id; GetWindowThreadProcessId(w, out id); R q; if (id == p.Id && IsWindowVisible(w) && GetWindowRect(w, out q) && q.r - q.l > 500) { h = w; rc = q; } return true; }, IntPtr.Zero);
      if (h != IntPtr.Zero) { if (win < 0) win = s.ElapsedMilliseconds;
        if (Frames != null && s.ElapsedMilliseconds - shot > 60 && shots < 90) { shot = s.ElapsedMilliseconds; shots++; using (var big = new Bitmap(rc.r - rc.l, rc.b - rc.t)) { using (var g = Graphics.FromImage(big)) g.CopyFromScreen(rc.l, rc.t, 0, 0, big.Size); using (var small = new Bitmap(big, big.Width / 3, big.Height / 3)) small.Save(Frames + "\\" + shot.ToString("00000") + ".png"); } }
        using (var g = Graphics.FromImage(bmp)) { var set = new HashSet<int>(); for (int y = 1; y < 5; y++) { g.CopyFromScreen(rc.l + (rc.r - rc.l) / 2 - 80, rc.t + (rc.b - rc.t) * y / 6, 0, 0, bmp.Size); for (int i = 0; i < 160; i += 2) for (int k = 0; k < 100; k += 2) set.Add(bmp.GetPixel(i, k).ToArgb()); }
          if (set.Count > best) { best = set.Count; most = s.ElapsedMilliseconds; } if (drawn < 0 && set.Count > 120) drawn = s.ElapsedMilliseconds; } if (drawn > 0 && s.ElapsedMilliseconds > drawn + 1500) break; }
      Thread.Sleep(15); }
    return "window " + win + "  first words " + drawn + "  colours " + best; }
}
'@
function Disk { $d = Get-CimInstance Win32_PerfRawData_PerfDisk_PhysicalDisk -Filter "Name='_Total'"; [pscustomobject]@{ n = [double]$d.DiskReadsPersec; b = [double]$d.DiskReadBytesPersec } }
Get-CimInstance Win32_Processor | Select-Object -First 1 Name, NumberOfLogicalProcessors | Format-List
$exe = Get-ChildItem $env:LOCALAPPDATA, $env:ProgramFiles -Recurse -Filter Khizana.exe -ErrorAction SilentlyContinue | Select-Object -First 1 -Expand FullName
"program: $exe"; "defender watches: $((Get-MpComputerStatus -ErrorAction SilentlyContinue).RealTimeProtectionEnabled)"
$test = Get-ChildItem $env:LOCALAPPDATA -Recurse -Filter KhizanaTest.exe -ErrorAction SilentlyContinue | Select-Object -First 1 -Expand FullName
"developer copy: $test $((Get-Item $test).VersionInfo.ProductVersion)"
function One($which, $percent, $cold, $frames) {
  $exe2 = if ($which -eq 'NEW') { $test } else { $exe }
  if ($cold) { [void][L]::Forget(); Start-Sleep 1 }
  if ($frames) { New-Item -ItemType Directory -Force "frames/$frames" | Out-Null; [L]::Frames = "$PWD\frames\$frames" } else { [L]::Frames = $null }
  $a = Disk; $p = $null; $j = [L]::Start($exe2, '', $percent, [ref]$p); $w = [L]::Watch($p, 90000); $b = Disk
  "$which cpu $percent% cold $cold : $w  disk reads $($b.n - $a.n)  MB $([math]::Round(($b.b - $a.b) / 1MB))"
  [void][L]::TerminateJobObject($j, 0); Get-Process Khizana, KhizanaTest -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep 2
}
One 'NEW' 100 $true 'new-first'; One 'OLD' 100 $true
foreach ($i in 1..5) { One 'OLD' 100 $true; One 'NEW' 100 $true }
foreach ($c in 100, 25, 10) { foreach ($i in 1..4) { One 'OLD' $c $false; One 'NEW' $c $false } }
One 'NEW' 10 $true 'new-slow'; One 'OLD' 10 $true 'old-slow'
Get-ChildItem "$env:APPDATA\Khizana Test" -ErrorAction SilentlyContinue | Select-Object Name, Length | Format-Table
