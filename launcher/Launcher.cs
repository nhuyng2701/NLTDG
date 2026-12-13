// NLTDG Launcher: máy chủ localhost phục vụ ứng dụng web + lưu tài liệu người dùng, mở cửa sổ Edge chế độ app, biểu tượng khay hệ thống.
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;

[assembly: AssemblyTitle("Nguyên lý Thẩm định giá")]
[assembly: AssemblyProduct("NLTDG")]
[assembly: AssemblyCompany("@nhuyng2701")]
[assembly: AssemblyCopyright("© @nhuyng2701")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

namespace NLTDG
{
    static class Program
    {
        public const string Version = "1.0.0";
        public static string AppDir, DataDir, FilesDir, ProfileDir;
        public static int Port;
        static HttpListener listener;
        static NotifyIcon tray;
        static bool serveOnly;

        [STAThread]
        static void Main(string[] args)
        {
            string exeDir = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
            AppDir = Path.Combine(exeDir, "app");
            DataDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), "NLTDG Data");
            FilesDir = Path.Combine(DataDir, "TaiLieu");
            ProfileDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "NLTDG", "EdgeProfile");
            int fixedPort = 0;
            for (int i = 0; i < args.Length; i++)
            {
                if (args[i] == "--serve-only") serveOnly = true;
                else if (args[i] == "--port" && i + 1 < args.Length) int.TryParse(args[++i], out fixedPort);
                else if (args[i] == "--app-dir" && i + 1 < args.Length) AppDir = Path.GetFullPath(args[++i]);
            }
            Directory.CreateDirectory(FilesDir);

            bool created;
            using (var mutex = new Mutex(true, serveOnly ? "NLTDG_Serve_" + fixedPort : "NLTDG_Launcher_Mutex", out created))
            {
                if (!created)
                {
                    // Đã chạy: chỉ mở lại cửa sổ
                    int p = ReadPort();
                    if (p > 0) OpenWindow(p);
                    return;
                }
                if (!StartServer(fixedPort)) { MessageBox.Show("Không khởi động được máy chủ nội bộ.", "Nguyên lý thẩm định giá", MessageBoxButtons.OK, MessageBoxIcon.Error); return; }
                if (!serveOnly) try { File.WriteAllText(Path.Combine(ProfileDirParent(), "port.txt"), Port.ToString()); } catch { }

                if (serveOnly) { Console.WriteLine("Serving " + AppDir + " at http://localhost:" + Port + "/"); Thread.Sleep(Timeout.Infinite); return; }

                Application.EnableVisualStyles();
                ui = new Control(); var h = ui.Handle;
                SetupTray();
                OpenWindow(Port);
                Application.Run();
                tray.Visible = false;
                try { listener.Stop(); } catch { }
            }
        }

        static string ProfileDirParent() { string d = Path.GetDirectoryName(ProfileDir); Directory.CreateDirectory(d); return d; }
        static int ReadPort() { try { return int.Parse(File.ReadAllText(Path.Combine(ProfileDirParent(), "port.txt")).Trim()); } catch { return 0; } }

        // Cổng cố định để dữ liệu trình duyệt (key AI, tiến độ) giữ nguyên giữa các lần mở
        static bool StartServer(int fixedPort)
        {
            var ports = new List<int>();
            if (fixedPort > 0) ports.Add(fixedPort); else for (int p = 47821; p <= 47830; p++) ports.Add(p);
            foreach (int p in ports)
            {
                try
                {
                    var l = new HttpListener();
                    l.Prefixes.Add("http://localhost:" + p + "/");
                    l.Start();
                    listener = l; Port = p;
                    var t = new Thread(Loop) { IsBackground = true }; t.Start();
                    return true;
                }
                catch { }
            }
            return false;
        }

        static void Loop()
        {
            while (listener.IsListening)
            {
                HttpListenerContext ctx;
                try { ctx = listener.GetContext(); } catch { break; }
                ThreadPool.QueueUserWorkItem(_ => { try { Handle(ctx); } catch { try { ctx.Response.StatusCode = 500; ctx.Response.Close(); } catch { } } });
            }
        }

        static readonly Dictionary<string, string> Mime = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
            {".html","text/html; charset=utf-8"},{".js","text/javascript; charset=utf-8"},{".css","text/css; charset=utf-8"},{".json","application/json; charset=utf-8"},
            {".png","image/png"},{".jpg","image/jpeg"},{".jpeg","image/jpeg"},{".webp","image/webp"},{".gif","image/gif"},{".heic","image/heic"},{".svg","image/svg+xml"},{".ico","image/x-icon"},
            {".pdf","application/pdf"},{".txt","text/plain; charset=utf-8"},{".woff2","font/woff2"},{".woff","font/woff"},{".ttf","font/ttf"},{".bcmap","application/octet-stream"},{".pfb","application/octet-stream"},{".map","application/json"}
        };

        static void Handle(HttpListenerContext ctx)
        {
            var req = ctx.Request; var res = ctx.Response;
            // Chống truy cập từ trang web khác (DNS rebinding / CSRF)
            string host = req.Headers["Host"] ?? "";
            if (host != "localhost:" + Port && host != "127.0.0.1:" + Port) { res.StatusCode = 403; res.Close(); return; }
            string origin = req.Headers["Origin"];
            if (origin != null && origin != "http://localhost:" + Port && origin != "http://127.0.0.1:" + Port) { res.StatusCode = 403; res.Close(); return; }
            res.Headers["X-Content-Type-Options"] = "nosniff";

            string path = Uri.UnescapeDataString(req.Url.AbsolutePath);
            if (path.StartsWith("/api/")) { Api(ctx, path.Substring(5)); return; }

            if (path == "/") path = "/index.html";
            string full = Path.GetFullPath(Path.Combine(AppDir, path.TrimStart('/').Replace('/', Path.DirectorySeparatorChar)));
            if (!full.StartsWith(AppDir, StringComparison.OrdinalIgnoreCase) || !File.Exists(full)) { res.StatusCode = 404; res.Close(); return; }
            string ext = Path.GetExtension(full);
            res.ContentType = Mime.ContainsKey(ext) ? Mime[ext] : "application/octet-stream";
            if (path == "/sw.js" || ext == ".html") res.Headers["Cache-Control"] = "no-cache";
            SendFile(res, full);
        }

        static void SendFile(HttpListenerResponse res, string full)
        {
            using (var fs = File.OpenRead(full))
            {
                res.ContentLength64 = fs.Length;
                try { fs.CopyTo(res.OutputStream); } catch { }
            }
            try { res.Close(); } catch { }
        }

        static void Json(HttpListenerResponse res, string json, int code = 200)
        {
            byte[] b = Encoding.UTF8.GetBytes(json);
            res.StatusCode = code; res.ContentType = "application/json; charset=utf-8"; res.Headers["Cache-Control"] = "no-store";
            res.ContentLength64 = b.Length; res.OutputStream.Write(b, 0, b.Length); res.Close();
        }

        static string J(string s)
        {
            var sb = new StringBuilder("\"");
            foreach (char c in s)
            {
                if (c == '"' || c == '\\') sb.Append('\\').Append(c);
                else if (c < 0x20) sb.AppendFormat("\\u{0:x4}", (int)c);
                else sb.Append(c);
            }
            return sb.Append('"').ToString();
        }

        static string SafeName(string name)
        {
            name = Path.GetFileName(name ?? "").Trim();
            foreach (char c in Path.GetInvalidFileNameChars()) name = name.Replace(c, '_');
            if (name.Length == 0 || name == "." || name == "..") return null;
            if (name.Length > 150) name = name.Substring(name.Length - 150);
            return name;
        }

        static void Api(HttpListenerContext ctx, string p)
        {
            var req = ctx.Request; var res = ctx.Response;
            if (p == "ping") { Json(res, "{\"app\":\"NLTDG\",\"version\":" + J(Version) + ",\"dataDir\":" + J(FilesDir) + "}"); return; }
            if (p == "open-folder" && req.HttpMethod == "POST") { Process.Start("explorer.exe", "\"" + FilesDir + "\""); Json(res, "{\"ok\":true}"); return; }
            if (p == "files" && req.HttpMethod == "GET")
            {
                var list = new List<string>();
                var files = new DirectoryInfo(FilesDir).GetFiles();
                Array.Sort(files, (a, b) => b.LastWriteTimeUtc.CompareTo(a.LastWriteTimeUtc));
                foreach (var f in files)
                {
                    if ((f.Attributes & (FileAttributes.Hidden | FileAttributes.System)) != 0) continue;
                    long ms = (long)(f.LastWriteTimeUtc - new DateTime(1970, 1, 1)).TotalMilliseconds;
                    list.Add("{\"name\":" + J(f.Name) + ",\"size\":" + f.Length + ",\"modified\":" + ms + "}");
                }
                Json(res, "[" + string.Join(",", list.ToArray()) + "]"); return;
            }
            if (p.StartsWith("files/"))
            {
                string name = SafeName(p.Substring(6));
                if (name == null) { Json(res, "{\"error\":\"Tên tệp không hợp lệ\"}", 400); return; }
                string full = Path.Combine(FilesDir, name);
                if (req.HttpMethod == "GET")
                {
                    if (!File.Exists(full)) { res.StatusCode = 404; res.Close(); return; }
                    string ext = Path.GetExtension(full);
                    res.ContentType = Mime.ContainsKey(ext) ? Mime[ext] : "application/octet-stream";
                    SendFile(res, full); return;
                }
                if (req.HttpMethod == "PUT")
                {
                    // Không ghi đè: thêm hậu tố (1), (2)…
                    string baseName = Path.GetFileNameWithoutExtension(name), ext = Path.GetExtension(name); int n = 1;
                    while (File.Exists(full)) full = Path.Combine(FilesDir, baseName + " (" + (n++) + ")" + ext);
                    string tmp = full + ".part";
                    using (var fs = File.Create(tmp)) req.InputStream.CopyTo(fs);
                    File.Move(tmp, full);
                    Json(res, "{\"ok\":true,\"name\":" + J(Path.GetFileName(full)) + "}"); return;
                }
                if (req.HttpMethod == "DELETE")
                {
                    if (File.Exists(full))
                    {
                        // Chuyển vào Thùng rác thay vì xóa vĩnh viễn
                        try { Microsoft.VisualBasic.FileIO.FileSystem.DeleteFile(full, Microsoft.VisualBasic.FileIO.UIOption.OnlyErrorDialogs, Microsoft.VisualBasic.FileIO.RecycleOption.SendToRecycleBin); }
                        catch { File.Delete(full); }
                    }
                    Json(res, "{\"ok\":true}"); return;
                }
            }
            Json(res, "{\"error\":\"not found\"}", 404);
        }

        static string FindEdge()
        {
            var cands = new[] {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Microsoft\Edge\Application\msedge.exe"),
            };
            foreach (var c in cands) if (File.Exists(c)) return c;
            return null;
        }

        static void OpenWindow(int port)
        {
            string url = "http://localhost:" + port + "/index.html";
            string e = FindEdge();
            try
            {
                if (e != null)
                {
                    Directory.CreateDirectory(ProfileDir);
                    var psi = new ProcessStartInfo(e, "--app=\"" + url + "\" --user-data-dir=\"" + ProfileDir + "\" --no-first-run --no-default-browser-check --window-size=1280,860") { UseShellExecute = false };
                    var started = Process.Start(psi);
                    if (tray != null) StartWatcher();
                }
                else Process.Start(url);
            }
            catch { try { Process.Start(url); } catch { } }
        }

        // Khi mọi cửa sổ ứng dụng (Edge dùng hồ sơ riêng) đã đóng thì tự thoát; vẫn có thể thoát bằng khay hệ thống
        static Thread watcher;
        static Control ui;
        static void StartWatcher()
        {
            if (watcher != null) return;
            watcher = new Thread(() =>
            {
                DateTime start = DateTime.Now; bool seen = false; int zero = 0;
                while (true)
                {
                    Thread.Sleep(4000);
                    int n = CountEdge();
                    if (n < 0) return; // không đọc được danh sách tiến trình: không tự thoát
                    if (n > 0) { seen = true; zero = 0; continue; }
                    if (!seen && (DateTime.Now - start).TotalSeconds < 30) continue;
                    if (++zero >= 2) { try { ui.BeginInvoke((MethodInvoker)(() => Application.Exit())); } catch { } return; }
                }
            }) { IsBackground = true };
            watcher.Start();
        }

        static int CountEdge()
        {
            try
            {
                int n = 0;
                using (var s = new System.Management.ManagementObjectSearcher("SELECT CommandLine FROM Win32_Process WHERE Name='msedge.exe'"))
                using (var r = s.Get())
                    foreach (System.Management.ManagementObject o in r)
                    {
                        var cl = o["CommandLine"] as string;
                        if (cl != null && cl.IndexOf(ProfileDir, StringComparison.OrdinalIgnoreCase) >= 0) n++;
                        o.Dispose();
                    }
                return n;
            }
            catch { return -1; }
        }

        static void SetupTray()
        {
            Icon ico;
            try { ico = Icon.ExtractAssociatedIcon(Assembly.GetExecutingAssembly().Location); } catch { ico = SystemIcons.Application; }
            var menu = new ContextMenuStrip();
            menu.Items.Add("Mở ứng dụng", null, (s, e) => OpenWindow(Port));
            menu.Items.Add("Mở thư mục tài liệu", null, (s, e) => Process.Start("explorer.exe", "\"" + FilesDir + "\""));
            menu.Items.Add(new ToolStripSeparator());
            menu.Items.Add("Thoát", null, (s, e) => Application.Exit());
            menu.CreateControl();
            tray = new NotifyIcon { Icon = ico, Text = "Nguyên lý Thẩm định giá", ContextMenuStrip = menu, Visible = true };
            tray.DoubleClick += (s, e) => OpenWindow(Port);
        }
    }
}
