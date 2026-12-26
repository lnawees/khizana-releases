# Khizana from the Microsoft Store's package, tried step by step: win.ps1 <step> …
param([string]$Step, [string]$A, [string]$B, [string]$C)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$NAME = 'KhizanaLibrary.KhizanaLibrary'
$FAMILY = 'KhizanaLibrary.KhizanaLibrary_zfdfbthvpa2fy'
$LIB = "$env:APPDATA\Khizana"
$OWN = "$env:LOCALAPPDATA\Packages\$FAMILY"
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
  'uninstall' { Get-AppxPackage $NAME | Remove-AppxPackage; if (Get-AppxPackage $NAME) { throw 'still there' }; Say 'taken away' }
}
