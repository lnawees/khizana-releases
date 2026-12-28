# «فتح باستخدام» as Windows' own Explorer has it (PLAT-16):
#   openwith.ps1 list .pdf,.txt            the programs it offers for each kind
#   openwith.ps1 default .pdf,.txt         the program a double click opens each kind with now
#   openwith.ps1 open <program> <file>…    the files opened with that program of the list, as the menu does it
param([string]$Step, [string]$What, [Parameter(ValueFromRemainingArguments = $true)][string[]]$Files)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
Add-Type -TypeDefinition @'
using System; using System.Collections.Generic; using System.Runtime.InteropServices; using System.Runtime.InteropServices.ComTypes; using System.Text;
public static class OpenWith {
  [ComImport, Guid("F04061AC-1659-4a3f-A954-775AA57FC083"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IAssocHandler {
    [PreserveSig] int GetName([MarshalAs(UnmanagedType.LPWStr)] out string name);
    [PreserveSig] int GetUIName([MarshalAs(UnmanagedType.LPWStr)] out string name);
    [PreserveSig] int GetIconLocation([MarshalAs(UnmanagedType.LPWStr)] out string path, out int index);
    [PreserveSig] int IsRecommended();
    [PreserveSig] int MakeDefault([MarshalAs(UnmanagedType.LPWStr)] string description);
    [PreserveSig] int Invoke(IDataObject files);
    [PreserveSig] int CreateInvoker(IDataObject files, out IntPtr invoker);
  }
  [ComImport, Guid("973810ae-9599-4b88-9e4d-6ee98c9552da"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IEnumAssocHandlers { [PreserveSig] int Next(uint n, [MarshalAs(UnmanagedType.Interface)] out IAssocHandler h, out uint got); }
  [ComImport, Guid("b63ea76d-1f85-456f-a19c-48159efa858b"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IShellItemArray { [PreserveSig] int BindToHandler(IntPtr bc, ref Guid bhid, ref Guid iid, [MarshalAs(UnmanagedType.Interface)] out IDataObject o); }
  [DllImport("shell32.dll", CharSet = CharSet.Unicode)] static extern int SHAssocEnumHandlers(string ext, int filter, out IEnumAssocHandlers e);
  [DllImport("shell32.dll", CharSet = CharSet.Unicode)] static extern int SHParseDisplayName(string path, IntPtr bc, out IntPtr pidl, uint ask, out uint got);
  [DllImport("shell32.dll")] static extern int SHCreateShellItemArrayFromIDLists(uint n, IntPtr[] pidls, out IShellItemArray all);
  [DllImport("shlwapi.dll", CharSet = CharSet.Unicode)] static extern uint AssocQueryString(uint flags, uint what, string of, string verb, StringBuilder to, ref uint size);
  static void Ok(int r) { if (r != 0) Marshal.ThrowExceptionForHR(r); }
  static IEnumerable<IAssocHandler> Of(string ext) { IEnumAssocHandlers e; Ok(SHAssocEnumHandlers(ext, 0, out e)); IAssocHandler h; uint n; while (e.Next(1, out h, out n) == 0 && n == 1) yield return h; }
  public static string[] List(string ext) {
    var l = new List<string>();
    foreach (var h in Of(ext)) { string ui, path, icon; int i; h.GetUIName(out ui); h.GetName(out path); h.GetIconLocation(out icon, out i); l.Add((h.IsRecommended() == 0 ? "* " : "  ") + ui + " | " + path + " | " + icon + "," + i); }
    return l.ToArray();
  }
  public static string Default(string ext) { uint n = 1024; var b = new StringBuilder(1024); return AssocQueryString(0, 4, ext, "open", b, ref n) == 0 ? b.ToString() : "-"; }
  public static string Open(string name, string[] files) {
    var pidls = new IntPtr[files.Length]; uint got;
    for (int i = 0; i < files.Length; i++) Ok(SHParseDisplayName(files[i], IntPtr.Zero, out pidls[i], 0, out got));
    IShellItemArray all; Ok(SHCreateShellItemArrayFromIDLists((uint)files.Length, pidls, out all));
    var bhid = new Guid("B8C0BD9F-ED24-455c-83E6-D5390C4FE8C4"); var iid = new Guid("0000010e-0000-0000-C000-000000000046"); IDataObject o; Ok(all.BindToHandler(IntPtr.Zero, ref bhid, ref iid, out o));
    foreach (var h in Of(System.IO.Path.GetExtension(files[0]))) { string ui; h.GetUIName(out ui); if (ui == name) return "opened with " + ui + ": " + h.Invoke(o); }
    throw new Exception("not in the list: " + name);
  }
}
'@
switch ($Step) {
  'list' { foreach ($k in $What -split ',') { "$k"; [OpenWith]::List($k) } }
  'default' { foreach ($k in $What -split ',') { "$k -> $([OpenWith]::Default($k))" } }
  'open' { [OpenWith]::Open($What, $Files); Start-Sleep 1 }
}
