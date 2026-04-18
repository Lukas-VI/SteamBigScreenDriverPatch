using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;
using Mutex = System.Threading.Mutex;

namespace F9HubLauncher
{
    internal static class Program
    {
        private const string SingleInstanceName = @"Local\LenovoFnF9SteamToggle";

        [STAThread]
        private static void Main()
        {
            bool createdNew;
            using (Mutex mutex = new Mutex(true, SingleInstanceName, out createdNew))
            {
                if (!createdNew)
                {
                    return;
                }

                LauncherRunner.Run();
            }
        }
    }

    internal static class LauncherRunner
    {
        public static void Run()
        {
            string steamExePath = SteamController.FindSteamExecutable();
            if (string.IsNullOrEmpty(steamExePath))
            {
                return;
            }

            BigPictureWindow currentWindow;
            if (BigPictureDetector.TryDetectActive(out currentWindow))
            {
                CloseBigPictureOrSteam(steamExePath, currentWindow);
                return;
            }

            string ignoredError;
            if (!SteamController.TryOpenBigPicture(steamExePath, out ignoredError))
            {
                return;
            }

            WaitHelpers.WaitUntil(delegate
            {
                BigPictureWindow openedWindow;
                return BigPictureDetector.TryDetectActive(out openedWindow);
            }, 4500, 120);
        }

        private static void CloseBigPictureOrSteam(string steamExePath, BigPictureWindow initialWindow)
        {
            if (BigPictureController.TryBeginSoftClose(initialWindow) &&
                WaitHelpers.WaitUntil(BigPictureDetector.IsInactive, 900, 90))
            {
                return;
            }

            BigPictureWindow refreshedWindow;
            if (BigPictureDetector.TryDetectActive(out refreshedWindow))
            {
                BigPictureController.TrySendFocusedFallback(refreshedWindow);
                if (WaitHelpers.WaitUntil(BigPictureDetector.IsInactive, 1400, 90))
                {
                    return;
                }
            }

            SteamController.TryExitSteam(steamExePath);
            WaitHelpers.WaitUntil(delegate { return !SteamController.IsSteamRunning(); }, 3600, 150);
        }
    }

    internal static class WaitHelpers
    {
        public static bool WaitUntil(Func<bool> condition, int timeoutMilliseconds, int pollMilliseconds)
        {
            Stopwatch stopwatch = Stopwatch.StartNew();
            while (stopwatch.ElapsedMilliseconds < timeoutMilliseconds)
            {
                if (condition())
                {
                    return true;
                }

                Thread.Sleep(pollMilliseconds);
            }

            return condition();
        }
    }

    internal static class SteamController
    {
        private const string DefaultSteamExe = @"C:\Program Files (x86)\Steam\steam.exe";

        public static string FindSteamExecutable()
        {
            if (File.Exists(DefaultSteamExe))
            {
                return DefaultSteamExe;
            }

            string directRegistryValue = ReadRegistryString(RegistryHive.CurrentUser, @"Software\Valve\Steam", "SteamExe");
            if (!string.IsNullOrEmpty(directRegistryValue) && File.Exists(directRegistryValue))
            {
                return directRegistryValue;
            }

            string installPath = ReadRegistryString(RegistryHive.CurrentUser, @"Software\Valve\Steam", "SteamPath");
            if (!string.IsNullOrEmpty(installPath))
            {
                string candidate = Path.Combine(installPath, "steam.exe");
                if (File.Exists(candidate))
                {
                    return candidate;
                }
            }

            installPath = ReadRegistryString(RegistryHive.LocalMachine, @"SOFTWARE\WOW6432Node\Valve\Steam", "InstallPath");
            if (!string.IsNullOrEmpty(installPath))
            {
                string candidate = Path.Combine(installPath, "steam.exe");
                if (File.Exists(candidate))
                {
                    return candidate;
                }
            }

            return string.Empty;
        }

        public static bool TryOpenBigPicture(string steamExePath, out string error)
        {
            error = string.Empty;

            try
            {
                Process.Start(new ProcessStartInfo
                {
                    FileName = "steam://open/bigpicture",
                    UseShellExecute = true
                });
                return true;
            }
            catch (Exception firstError)
            {
                try
                {
                    Process.Start(new ProcessStartInfo
                    {
                        FileName = steamExePath,
                        Arguments = "-silent",
                        UseShellExecute = true,
                        WorkingDirectory = Path.GetDirectoryName(steamExePath)
                    });
                    error = "Steam protocol failed, but the desktop client was started as a fallback.";
                    return true;
                }
                catch (Exception secondError)
                {
                    error = firstError.Message + " | " + secondError.Message;
                    return false;
                }
            }
        }

        public static void TryExitSteam(string steamExePath)
        {
            try
            {
                Process.Start(new ProcessStartInfo
                {
                    FileName = "steam://exit",
                    UseShellExecute = true
                });
                return;
            }
            catch
            {
            }

            if (File.Exists(steamExePath))
            {
                try
                {
                    Process.Start(new ProcessStartInfo
                    {
                        FileName = steamExePath,
                        Arguments = "-shutdown",
                        UseShellExecute = true,
                        WorkingDirectory = Path.GetDirectoryName(steamExePath)
                    });
                    return;
                }
                catch
                {
                }
            }

            foreach (Process process in Process.GetProcessesByName("steam"))
            {
                try
                {
                    process.CloseMainWindow();
                }
                catch
                {
                }
            }
        }

        public static bool IsSteamRunning()
        {
            try
            {
                return Process.GetProcessesByName("steam").Length > 0;
            }
            catch
            {
                return false;
            }
        }

        private static string ReadRegistryString(RegistryHive hive, string subKey, string valueName)
        {
            RegistryView[] views = new[] { RegistryView.Registry64, RegistryView.Registry32 };
            for (int i = 0; i < views.Length; i++)
            {
                try
                {
                    using (RegistryKey baseKey = RegistryKey.OpenBaseKey(hive, views[i]))
                    using (RegistryKey key = baseKey.OpenSubKey(subKey))
                    {
                        object value = key == null ? null : key.GetValue(valueName);
                        if (value is string)
                        {
                            return (string)value;
                        }
                    }
                }
                catch
                {
                }
            }

            return string.Empty;
        }
    }

    internal static class BigPictureController
    {
        private const ushort EscapeVirtualKey = 0x1B;

        public static bool TryBeginSoftClose(BigPictureWindow window)
        {
            if (window == null || window.Handle == IntPtr.Zero)
            {
                return false;
            }

            NativeMethods.PostMessage(window.Handle, NativeMethods.WM_SYSCOMMAND, new IntPtr(NativeMethods.SC_CLOSE), IntPtr.Zero);
            NativeMethods.PostMessage(window.Handle, NativeMethods.WM_CLOSE, IntPtr.Zero, IntPtr.Zero);
            return true;
        }

        public static bool TrySendFocusedFallback(BigPictureWindow window)
        {
            if (window == null || window.Handle == IntPtr.Zero || !NativeMethods.IsWindow(window.Handle))
            {
                return false;
            }

            NativeMethods.SetForegroundWindow(window.Handle);
            NativeMethods.PostMessage(window.Handle, NativeMethods.WM_CLOSE, IntPtr.Zero, IntPtr.Zero);

            NativeMethods.INPUT[] inputs = new NativeMethods.INPUT[2];
            inputs[0] = NativeMethods.CreateKeyboardInput(EscapeVirtualKey, false);
            inputs[1] = NativeMethods.CreateKeyboardInput(EscapeVirtualKey, true);
            NativeMethods.SendInput((uint)inputs.Length, inputs, Marshal.SizeOf(typeof(NativeMethods.INPUT)));
            return true;
        }
    }

    internal static class BigPictureDetector
    {
        private const int MinimumConfidence = 7;
        private const int FullscreenTolerance = 12;

        public static bool TryDetectActive(out BigPictureWindow detectedWindow)
        {
            detectedWindow = null;

            IntPtr foreground = NativeMethods.GetForegroundWindow();
            List<BigPictureWindow> windows = EnumerateSteamWindows(foreground);
            BigPictureWindow best = null;

            foreach (BigPictureWindow candidate in windows)
            {
                if (!candidate.IsFullscreen)
                {
                    continue;
                }

                if (best == null || candidate.Score > best.Score)
                {
                    best = candidate;
                }
            }

            if (best != null && best.Score >= MinimumConfidence)
            {
                detectedWindow = best;
                return true;
            }

            return false;
        }

        public static bool IsInactive()
        {
            BigPictureWindow ignored;
            return !TryDetectActive(out ignored);
        }

        private static List<BigPictureWindow> EnumerateSteamWindows(IntPtr foreground)
        {
            List<BigPictureWindow> windows = new List<BigPictureWindow>();
            NativeMethods.EnumWindows(delegate(IntPtr hwnd, IntPtr lParam)
            {
                if (!NativeMethods.IsWindowVisible(hwnd))
                {
                    return true;
                }

                if (hwnd == NativeMethods.GetShellWindow())
                {
                    return true;
                }

                NativeMethods.RECT rect;
                if (!NativeMethods.GetWindowRect(hwnd, out rect))
                {
                    return true;
                }

                Rectangle bounds = Rectangle.FromLTRB(rect.Left, rect.Top, rect.Right, rect.Bottom);
                if (bounds.Width < 640 || bounds.Height < 360)
                {
                    return true;
                }

                uint processId;
                NativeMethods.GetWindowThreadProcessId(hwnd, out processId);
                if (processId == 0)
                {
                    return true;
                }

                string processName = GetProcessName((int)processId);
                if (!IsSteamProcess(processName))
                {
                    return true;
                }

                Rectangle monitorBounds = Screen.FromHandle(hwnd).Bounds;
                bool isForeground = hwnd == foreground;
                bool isFullscreen = IsFullscreen(bounds, monitorBounds);
                string title = GetWindowTitle(hwnd);

                BigPictureWindow window = new BigPictureWindow();
                window.Handle = hwnd;
                window.ProcessId = (int)processId;
                window.ProcessName = processName;
                window.Title = title;
                window.Bounds = bounds;
                window.MonitorBounds = monitorBounds;
                window.IsForeground = isForeground;
                window.IsFullscreen = isFullscreen;
                window.Score = ScoreWindow(window);
                windows.Add(window);
                return true;
            }, IntPtr.Zero);

            return windows;
        }

        private static int ScoreWindow(BigPictureWindow window)
        {
            int score = 0;
            if (window.IsForeground)
            {
                score += 4;
            }

            if (window.IsFullscreen)
            {
                score += 4;
            }

            if (string.Equals(window.ProcessName, "steamwebhelper", StringComparison.OrdinalIgnoreCase))
            {
                score += 2;
            }
            else if (string.Equals(window.ProcessName, "steam", StringComparison.OrdinalIgnoreCase))
            {
                score += 1;
            }

            if (string.IsNullOrWhiteSpace(window.Title))
            {
                score += 1;
            }
            else if (window.Title.IndexOf("Steam", StringComparison.OrdinalIgnoreCase) >= 0)
            {
                score += 1;
            }

            return score;
        }

        private static bool IsFullscreen(Rectangle bounds, Rectangle monitorBounds)
        {
            return Math.Abs(bounds.Left - monitorBounds.Left) <= FullscreenTolerance
                && Math.Abs(bounds.Top - monitorBounds.Top) <= FullscreenTolerance
                && Math.Abs(bounds.Right - monitorBounds.Right) <= FullscreenTolerance
                && Math.Abs(bounds.Bottom - monitorBounds.Bottom) <= FullscreenTolerance;
        }

        private static bool IsSteamProcess(string processName)
        {
            return string.Equals(processName, "steam", StringComparison.OrdinalIgnoreCase)
                || string.Equals(processName, "steamwebhelper", StringComparison.OrdinalIgnoreCase);
        }

        private static string GetProcessName(int processId)
        {
            try
            {
                using (Process process = Process.GetProcessById(processId))
                {
                    return process.ProcessName;
                }
            }
            catch
            {
                return string.Empty;
            }
        }

        private static string GetWindowTitle(IntPtr hwnd)
        {
            try
            {
                int length = NativeMethods.GetWindowTextLength(hwnd);
                if (length <= 0)
                {
                    return string.Empty;
                }

                StringBuilder builder = new StringBuilder(length + 1);
                NativeMethods.GetWindowText(hwnd, builder, builder.Capacity);
                return builder.ToString();
            }
            catch
            {
                return string.Empty;
            }
        }
    }

    internal sealed class BigPictureWindow
    {
        public IntPtr Handle;
        public int ProcessId;
        public string ProcessName;
        public string Title;
        public Rectangle Bounds;
        public Rectangle MonitorBounds;
        public bool IsForeground;
        public bool IsFullscreen;
        public int Score;
    }

    internal static class NativeMethods
    {
        public const int WM_CLOSE = 0x0010;
        public const int WM_SYSCOMMAND = 0x0112;
        public const int SC_CLOSE = 0xF060;
        public const uint INPUT_KEYBOARD = 1;
        public const uint KEYEVENTF_KEYUP = 0x0002;

        [DllImport("user32.dll")]
        public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);

        [DllImport("user32.dll")]
        public static extern bool IsWindowVisible(IntPtr hWnd);

        [DllImport("user32.dll")]
        public static extern bool IsWindow(IntPtr hWnd);

        [DllImport("user32.dll")]
        public static extern IntPtr GetShellWindow();

        [DllImport("user32.dll")]
        public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);

        [DllImport("user32.dll")]
        public static extern IntPtr GetForegroundWindow();

        [DllImport("user32.dll")]
        public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);

        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);

        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        public static extern int GetWindowTextLength(IntPtr hWnd);

        [DllImport("user32.dll")]
        public static extern bool PostMessage(IntPtr hWnd, int msg, IntPtr wParam, IntPtr lParam);

        [DllImport("user32.dll")]
        public static extern bool SetForegroundWindow(IntPtr hWnd);

        [DllImport("user32.dll")]
        public static extern uint SendInput(uint nInputs, INPUT[] pInputs, int cbSize);

        public static INPUT CreateKeyboardInput(ushort virtualKey, bool keyUp)
        {
            INPUT input = new INPUT();
            input.type = INPUT_KEYBOARD;
            input.U.ki.wVk = virtualKey;
            input.U.ki.wScan = 0;
            input.U.ki.dwFlags = keyUp ? KEYEVENTF_KEYUP : 0;
            input.U.ki.time = 0;
            input.U.ki.dwExtraInfo = IntPtr.Zero;
            return input;
        }

        public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

        [StructLayout(LayoutKind.Sequential)]
        public struct RECT
        {
            public int Left;
            public int Top;
            public int Right;
            public int Bottom;
        }

        [StructLayout(LayoutKind.Sequential)]
        public struct INPUT
        {
            public uint type;
            public InputUnion U;
        }

        [StructLayout(LayoutKind.Explicit)]
        public struct InputUnion
        {
            [FieldOffset(0)]
            public KEYBDINPUT ki;
        }

        [StructLayout(LayoutKind.Sequential)]
        public struct KEYBDINPUT
        {
            public ushort wVk;
            public ushort wScan;
            public uint dwFlags;
            public uint time;
            public IntPtr dwExtraInfo;
        }
    }
}
