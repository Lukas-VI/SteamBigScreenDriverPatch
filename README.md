# Steam Big Screen Driver Patch

Patch Lenovo ThinkBook `Fn+F9` from the stock Lenovo support page into a silent `Steam Big Picture` toggle.

## Demo

Watch the 48-second animated intro: [`docs/demo.mp4`](docs/demo.mp4)

## What It Does

- Replaces the stock `Fn+F9` service-key target inside `FnHotkeyUtility.exe`
- Redirects the hotkey to a native `F9Hub.exe`
- `Fn+F9` when Big Picture is inactive: opens `Steam Big Picture`
- `Fn+F9` when Big Picture is active: tries to close only Big Picture first, then falls back to exiting Steam
- Removes browser pages, splash UI, text overlays, and script wrappers

## Supported Driver Target

Default live target:

`C:\Windows\System32\DriverStore\FileRepository\lenovofnandfunctionkeys.inf_amd64_e40ba436be734fd2`

If your Lenovo driver folder suffix is different, pass `-TargetDir` to the installer.

## Files

- `bin/F9Hub.exe`: prebuilt silent launcher
- `src/F9HubLauncher.cs`: source code
- `src/Build-F9HubLauncher.ps1`: local build script
- `scripts/Install-SteamBigScreenPatch.ps1`: install and patch script
- `scripts/Restore-SteamBigScreenPatch.ps1`: restore from backup

## Install

Run PowerShell as Administrator:

```powershell
powershell -ExecutionPolicy Bypass -File ".\scripts\Install-SteamBigScreenPatch.ps1"
```

Optional custom driver folder:

```powershell
powershell -ExecutionPolicy Bypass -File ".\scripts\Install-SteamBigScreenPatch.ps1" -TargetDir "C:\Windows\System32\DriverStore\FileRepository\your-driver-folder"
```

## Restore

List backups under:

`%USERPROFILE%\Documents\SteamBigScreenDriverPatch-Backups`

Then restore with:

```powershell
powershell -ExecutionPolicy Bypass -File ".\scripts\Restore-SteamBigScreenPatch.ps1" -BackupDir "<backup-folder>"
```

## Notes

- A reboot after installation is recommended.
- Lenovo updates may overwrite the patched files.
- The patch modifies `FnHotkeyUtility.exe`, so it changes the original signed binary.
- The launcher is silent by design: no browser, no VBS, no splash window.
