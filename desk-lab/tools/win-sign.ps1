# A certificate with the publisher's name the Store gave Khizana, made on this machine and trusted by it alone.
param([string]$Folder)
$ErrorActionPreference = 'Stop'
$who = 'CN=DB4DE872-33F3-4F00-BF8A-2FE868AF93CE'
$c = Get-ChildItem Cert:\CurrentUser\My | Where-Object Subject -eq $who | Select-Object -First 1
if (-not $c) {
  $c = New-SelfSignedCertificate -Type Custom -Subject $who -KeyUsage DigitalSignature -FriendlyName 'Khizana lab' -CertStoreLocation Cert:\CurrentUser\My -TextExtension @('2.5.29.37={text}1.3.6.1.5.5.7.3.3', '2.5.29.19={text}')
  Export-Certificate -Cert $c -FilePath "$Folder\lab.cer" | Out-Null
  Import-Certificate -FilePath "$Folder\lab.cer" -CertStoreLocation Cert:\LocalMachine\TrustedPeople | Out-Null
}
$tool = Get-ChildItem "${env:ProgramFiles(x86)}\Windows Kits\10\bin\10.*\x64\signtool.exe" | Sort-Object FullName | Select-Object -Last 1
foreach ($m in Get-ChildItem $Folder -Filter *.msix) { & $tool.FullName sign /fd SHA256 /sha1 $c.Thumbprint $m.FullName; if ($LASTEXITCODE) { throw "signtool: $LASTEXITCODE" } }
