// Bộ cài NLTDG: tự giải nén vào %LOCALAPPDATA%\Programs\NLTDG, tạo shortcut, đăng ký gỡ cài đặt (HKCU).
// Cài bản mới đè lên bản cũ: không cần gỡ, dữ liệu (Documents\NLTDG Data, key AI, tiến độ) được giữ nguyên.
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Cài đặt Nguyên lý Thẩm định giá")]
[assembly: AssemblyProduct("NLTDG")]
[assembly: AssemblyCompany("@nhuyng2701")]
[assembly: AssemblyCopyright("© @nhuyng2701")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

namespace NLTDGSetup
{
    static class Setup
    {
        const string Version = "1.0.0";
        const string AppName = "Nguyên lý Thẩm định giá";
        const string RegKey = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\NLTDG";
        static readonly string InstallDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", "NLTDG");
        static readonly string DataDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), "NLTDG Data");
        static string Desktop { get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), AppName + ".lnk"); } }
        static string StartMenu { get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), AppName + ".lnk"); } }

        [STAThread]
        static int Main(string[] args)
        {
            bool silent = false, uninstall = false;
            foreach (var a in args) { var x = a.ToLowerInvariant(); if (x == "/s" || x == "--silent") silent = true; if (x == "/uninstall" || x == "--uninstall") uninstall = true; }
            Application.EnableVisualStyles();
            try
            {
                if (uninstall) return Uninstall(silent);
                if (silent) { Install(null); return 0; }
                Application.Run(new SetupForm());
                return 0;
            }
            catch (Exception ex)
            {
                try { File.WriteAllText(Path.Combine(Path.GetTempPath(), "NLTDG-setup.log"), DateTime.Now + "\r\n" + ex); } catch { }
                if (!silent) MessageBox.Show("Lỗi: " + ex.Message, AppName, MessageBoxButtons.OK, MessageBoxIcon.Error);
                return 1;
            }
        }

        static void StopRunning()
        {
            foreach (var p in Process.GetProcessesByName("NLTDG"))
            {
                try
                {
                    string path = p.MainModule.FileName;
                    if (path.StartsWith(InstallDir, StringComparison.OrdinalIgnoreCase)) { p.Kill(); p.WaitForExit(5000); }
                }
                catch { }
            }
        }

        public static void Install(Action<int, string> progress)
        {
            Action<int, string> report = (p, s) => { if (progress != null) progress(p, s); };
            report(5, "Đóng ứng dụng đang chạy…");
            StopRunning();

            report(10, "Chuẩn bị thư mục…");
            Directory.CreateDirectory(InstallDir);
            // Xóa thư mục app cũ để không còn tệp thừa; dữ liệu người dùng nằm ở nơi khác nên không bị ảnh hưởng
            string appDir = Path.Combine(InstallDir, "app");
            if (Directory.Exists(appDir)) { try { Directory.Delete(appDir, true); } catch { Thread.Sleep(1000); Directory.Delete(appDir, true); } }
            Directory.CreateDirectory(Path.Combine(DataDir, "TaiLieu"));

            report(15, "Giải nén tệp…");
            using (var s = Assembly.GetExecutingAssembly().GetManifestResourceStream("payload.zip"))
            using (var zip = new ZipArchive(s, ZipArchiveMode.Read))
            {
                int n = 0, total = zip.Entries.Count;
                string root = Path.GetFullPath(InstallDir + Path.DirectorySeparatorChar);
                foreach (var e in zip.Entries)
                {
                    string dest = Path.GetFullPath(Path.Combine(InstallDir, e.FullName));
                    if (!dest.StartsWith(root, StringComparison.OrdinalIgnoreCase)) continue;
                    if (e.FullName.EndsWith("/")) { Directory.CreateDirectory(dest); continue; }
                    Directory.CreateDirectory(Path.GetDirectoryName(dest));
                    for (int tries = 0; ; tries++)
                    {
                        try { e.ExtractToFile(dest, true); break; }
                        catch (IOException) { if (tries > 5) throw; Thread.Sleep(700); }
                    }
                    n++;
                    if (n % 20 == 0) report(15 + 70 * n / total, "Giải nén " + n + "/" + total + "…");
                }
            }

            report(88, "Tạo trình gỡ cài đặt…");
            string uninst = Path.Combine(InstallDir, "Uninstall.exe");
            try { File.Copy(Assembly.GetExecutingAssembly().Location, uninst, true); } catch { }

            report(92, "Tạo lối tắt…");
            string exe = Path.Combine(InstallDir, "NLTDG.exe");
            Shortcut(Desktop, exe);
            Shortcut(StartMenu, exe);

            report(96, "Đăng ký với Windows…");
            using (var k = Registry.CurrentUser.CreateSubKey(RegKey))
            {
                k.SetValue("DisplayName", AppName);
                k.SetValue("DisplayVersion", Version);
                k.SetValue("Publisher", "@nhuyng2701");
                k.SetValue("DisplayIcon", exe + ",0");
                k.SetValue("InstallLocation", InstallDir);
                k.SetValue("UninstallString", "\"" + uninst + "\" /uninstall");
                k.SetValue("QuietUninstallString", "\"" + uninst + "\" /uninstall /S");
                k.SetValue("URLInfoAbout", "https://github.com/nhuyng2701/NLTDG");
                k.SetValue("NoModify", 1, RegistryValueKind.DWord);
                k.SetValue("NoRepair", 1, RegistryValueKind.DWord);
                k.SetValue("EstimatedSize", (int)(DirSize(InstallDir) / 1024), RegistryValueKind.DWord);
                k.SetValue("InstallDate", DateTime.Now.ToString("yyyyMMdd"));
            }
            report(100, "Hoàn tất.");
        }

        static long DirSize(string d) { long s = 0; foreach (var f in new DirectoryInfo(d).GetFiles("*", SearchOption.AllDirectories)) s += f.Length; return s; }

        static void Shortcut(string lnk, string target)
        {
            Type t = Type.GetTypeFromProgID("WScript.Shell");
            object shell = Activator.CreateInstance(t);
            string tmp = Path.Combine(Path.GetDirectoryName(lnk), "NLTDG-tmp-" + Guid.NewGuid().ToString("N").Substring(0, 8) + ".lnk");
            object sc = t.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shell, new object[] { tmp });
            Type st = sc.GetType();
            st.InvokeMember("TargetPath", BindingFlags.SetProperty, null, sc, new object[] { target });
            st.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, sc, new object[] { Path.GetDirectoryName(target) });
            st.InvokeMember("IconLocation", BindingFlags.SetProperty, null, sc, new object[] { target + ",0" });
            st.InvokeMember("Description", BindingFlags.SetProperty, null, sc, new object[] { "On tap Nguyen ly Tham dinh gia" });
            st.InvokeMember("Save", BindingFlags.InvokeMethod, null, sc, null);
            // WScript.Shell không lưu được tên có ký tự Unicode ngoài bảng mã ANSI → đổi tên sau khi lưu
            if (File.Exists(lnk)) File.Delete(lnk);
            File.Move(tmp, lnk);
        }

        static int Uninstall(bool silent)
        {
            if (!silent && MessageBox.Show("Gỡ cài đặt " + AppName + "?\n\nTài liệu cá nhân trong thư mục Documents\\NLTDG Data được giữ lại.", AppName, MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes) return 0;
            StopRunning();
            foreach (var l in new[] { Desktop, StartMenu }) try { if (File.Exists(l)) File.Delete(l); } catch { }
            try { Registry.CurrentUser.DeleteSubKeyTree(RegKey, false); } catch { }
            try { Directory.Delete(Path.Combine(InstallDir, "app"), true); } catch { }
            try { File.Delete(Path.Combine(InstallDir, "NLTDG.exe")); } catch { }
            // Trình gỡ đang chạy từ thư mục cài đặt: nhờ cmd xóa nốt sau khi thoát
            Process.Start(new ProcessStartInfo("cmd.exe", "/c timeout /t 2 /nobreak >nul & rmdir /s /q \"" + InstallDir + "\"") { CreateNoWindow = true, UseShellExecute = false, WindowStyle = ProcessWindowStyle.Hidden });
            if (!silent) MessageBox.Show("Đã gỡ cài đặt " + AppName + ".", AppName, MessageBoxButtons.OK, MessageBoxIcon.Information);
            return 0;
        }

        public static void Launch() { try { Process.Start(new ProcessStartInfo(Path.Combine(InstallDir, "NLTDG.exe")) { WorkingDirectory = InstallDir }); } catch { } }
        public static bool Installed { get { return File.Exists(Path.Combine(InstallDir, "NLTDG.exe")); } }
        public static string InstalledVersion { get { using (var k = Registry.CurrentUser.OpenSubKey(RegKey)) return k == null ? null : k.GetValue("DisplayVersion") as string; } }
        public static string Dir { get { return InstallDir; } }
        public static string Ver { get { return Version; } }
        public static string Name { get { return AppName; } }
    }

    class SetupForm : Form
    {
        readonly Label info = new Label(), status = new Label();
        readonly ProgressBar bar = new ProgressBar();
        readonly Button btn = new Button();
        readonly CheckBox run = new CheckBox();
        bool done;

        public SetupForm()
        {
            Text = "Cài đặt " + Setup.Name + " v" + Setup.Ver;
            try { Icon = Icon.ExtractAssociatedIcon(Assembly.GetExecutingAssembly().Location); } catch { }
            FormBorderStyle = FormBorderStyle.FixedDialog; MaximizeBox = false; StartPosition = FormStartPosition.CenterScreen;
            ClientSize = new Size(500, 250); Font = new Font("Segoe UI", 10f); BackColor = Color.White;
            var head = new Panel { Dock = DockStyle.Top, Height = 64, BackColor = ColorTranslator.FromHtml("#16294f") };
            head.Controls.Add(new Label { Text = Setup.Name, ForeColor = Color.White, Font = new Font("Segoe UI Semibold", 14f), AutoSize = true, Location = new Point(20, 10) });
            head.Controls.Add(new Label { Text = "Ứng dụng ôn tập · phiên bản " + Setup.Ver + " · @nhuyng2701", ForeColor = ColorTranslator.FromHtml("#c9d6ef"), AutoSize = true, Location = new Point(22, 38) });
            Controls.Add(head);
            string old = Setup.InstalledVersion;
            info.Text = (Setup.Installed ? "Đã có bản " + (old ?? "cũ") + ". Cài đặt sẽ cập nhật lên bản " + Setup.Ver + ", giữ nguyên dữ liệu của bạn.\n" : "") + "Thư mục cài đặt: " + Setup.Dir;
            info.Location = new Point(20, 76); info.Size = new Size(460, 62);
            bar.Location = new Point(20, 142); bar.Size = new Size(460, 18);
            status.Location = new Point(20, 164); status.Size = new Size(460, 22); status.ForeColor = Color.DimGray;
            run.Text = "Mở ứng dụng sau khi cài"; run.Checked = true; run.Location = new Point(20, 205); run.AutoSize = true;
            btn.Text = Setup.Installed ? "Cập nhật" : "Cài đặt"; btn.Location = new Point(370, 200); btn.Size = new Size(110, 34);
            btn.BackColor = ColorTranslator.FromHtml("#2a4d8a"); btn.ForeColor = Color.White; btn.FlatStyle = FlatStyle.Flat;
            btn.Click += OnClick;
            Controls.AddRange(new Control[] { info, bar, status, run, btn });
            AcceptButton = btn;
        }

        void OnClick(object s, EventArgs e)
        {
            if (done) { if (run.Checked) Setup.Launch(); Close(); return; }
            btn.Enabled = false; run.Enabled = false;
            var t = new Thread(() =>
            {
                try
                {
                    Setup.Install((p, msg) => BeginInvoke((MethodInvoker)(() => { bar.Value = Math.Min(100, p); status.Text = msg; })));
                    BeginInvoke((MethodInvoker)(() => { done = true; btn.Text = "Xong"; btn.Enabled = true; run.Enabled = true; status.Text = "Cài đặt thành công. Lối tắt đã được tạo trên Desktop."; }));
                }
                catch (Exception ex)
                {
                    BeginInvoke((MethodInvoker)(() => { status.Text = "Lỗi: " + ex.Message; status.ForeColor = Color.Firebrick; btn.Enabled = true; btn.Text = "Thử lại"; }));
                }
            }) { IsBackground = true };
            t.Start();
        }
    }
}
