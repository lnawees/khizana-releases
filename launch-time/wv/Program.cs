// A window with a web page of made-up script: none, one file, or the same script in 125 files that import one another 24 deep.
// Every file is handed over by the program itself, as a packaged web program does. Writes the times (ms since the process began).
using System.Diagnostics; using System.Text; using Microsoft.Web.WebView2.Core; using Microsoft.Web.WebView2.WinForms;
static class P {
  static string Body(int i) { var s = new StringBuilder(); for (int k = 0; k < 230; k++) s.Append($"export function f{i}_{k}(a, b) {{ const c = a + b * {k}; return c > {i} ? [c, a, b].map((x) => x + 1) : null; }}\n"); return s.ToString(); }
  [STAThread] static void Main(string[] a) {
    string mode = a[0], outFile = a[1], data = a[2]; var t0 = Process.GetCurrentProcess().StartTime; int asked = 0; double engine = 0, handing = 0;
    var files = new Dictionary<string, string>(); int n = mode == "many" ? 125 : mode == "one" ? 1 : 0;
    if (n == 1) { var s = new StringBuilder(); for (int i = 0; i < 125; i++) s.Append(Body(i)); files["/m0.js"] = s.Append("window.go();").ToString(); }
    else for (int i = 0; i < n; i++) { // 24 levels, five or six files in each: the first of a level imports the whole of the next
      int lv = i * 24 / n; var imp = ""; bool first = i == 0 || (i - 1) * 24 / n != lv;
      if (first) for (int j = i + 1; j < n; j++) if (j * 24 / n == lv + 1 || (j * 24 / n == lv)) imp += $"import './m{j}.js';\n";
      files[$"/m{i}.js"] = imp + Body(i) + (i == 0 ? "window.go();" : ""); }
    string html = "<!doctype html><div id=a></div><script>window.go=()=>{a.textContent='x'.repeat(50);requestAnimationFrame(()=>setTimeout(()=>chrome.webview.postMessage('drawn'),0))}</script>" + (n > 0 ? "<script type=module src=/m0.js></script>" : "<script>go()</script>");
    Application.EnableVisualStyles(); var f = new Form { Width = 1280, Height = 860 }; var w = new WebView2 { Dock = DockStyle.Fill }; f.Controls.Add(w);
    f.Shown += async (_, _) => {
      var env = await CoreWebView2Environment.CreateAsync(null, data); await w.EnsureCoreWebView2Async(env); engine = (DateTime.Now - t0).TotalMilliseconds;
      w.CoreWebView2.AddWebResourceRequestedFilter("http://made.localhost/*", CoreWebView2WebResourceContext.All);
      w.CoreWebView2.WebResourceRequested += (_, e) => { var s = Stopwatch.StartNew(); asked++; var p = new Uri(e.Request.Uri).AbsolutePath; string b = p == "/" ? html : files.GetValueOrDefault(p);
        e.Response = b == null ? env.CreateWebResourceResponse(null, 404, "no", "") : env.CreateWebResourceResponse(new MemoryStream(Encoding.UTF8.GetBytes(b)), 200, "OK", "Content-Type: " + (p == "/" ? "text/html" : "text/javascript")); handing += s.Elapsed.TotalMilliseconds; };
      w.CoreWebView2.WebMessageReceived += (_, _) => { File.WriteAllText(outFile, $"{engine:0} {(DateTime.Now - t0).TotalMilliseconds:0} {asked} {handing:0}"); f.Close(); };
      w.CoreWebView2.Navigate("http://made.localhost/"); };
    Application.Run(f);
  }
}
