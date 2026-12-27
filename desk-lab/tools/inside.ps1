# Run inside the package: the background tasks it has, and whether Windows lets it work in the background.
param([string]$To)
$out = @()
try {
  [void][Windows.ApplicationModel.Background.BackgroundTaskRegistration, Windows.ApplicationModel.Background, ContentType = WindowsRuntime]
  [void][Windows.ApplicationModel.Background.BackgroundExecutionManager, Windows.ApplicationModel.Background, ContentType = WindowsRuntime]
  $all = [Windows.ApplicationModel.Background.BackgroundTaskRegistration]::AllTasks
  $out += "tasks: $($all.Count)"
  foreach ($p in $all) { $out += "task: $($p.Value.Name) $($p.Value.TaskId)" }
  $out += "background work: $([Windows.ApplicationModel.Background.BackgroundExecutionManager]::GetAccessStatus())"
} catch { $out += "$_" }
$out | Out-File $To -Encoding utf8
New-Item "$To.done" -ItemType File -Force | Out-Null
