; RSDeck Official Windows Installer — Created by Ruiz
; Per-user installer into %LOCALAPPDATA%\RSDeck\app, bundling RSDeckAgent.exe, SQLite native runtime,
; notices, and RSDeck.apk for 1-click offline USB deployment to Android devices.

#ifndef AppVersion
  #error Pass /DAppVersion=x.y.z
#endif
#ifndef SourceExe
  #error Pass /DSourceExe=path\to\RSDeckAgent.exe
#endif
#ifndef SourceNotices
  #error Pass /DSourceNotices=path\to\THIRD-PARTY-NOTICES.txt
#endif
#ifndef SourceSqlite
  #error Pass /DSourceSqlite=path\to\e_sqlite3.dll
#endif
#ifndef OutDir
  #define OutDir "."
#endif

[Setup]
AppId={{D9A73F21-8E4B-4C62-A5D1-7F8E9C0B1A2D}
AppName=RSDeck
AppVersion={#AppVersion}
AppVerName=RSDeck {#AppVersion}
AppPublisher=Ruiz
AppCopyright=Copyright (c) 2026 Ruiz
DefaultDirName={localappdata}\RSDeck\app
DisableDirPage=yes
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir={#OutDir}
OutputBaseFilename=RSDeck-{#AppVersion}-win-x64-setup
SetupIconFile=..\..\agent\RSDeck.Agent\rsdeck.ico
UninstallDisplayIcon={app}\RSDeckAgent.exe
UninstallDisplayName=RSDeck (by Ruiz)
VersionInfoCompany=Ruiz
VersionInfoDescription=RSDeck Desktop Hub Setup — by Ruiz
VersionInfoProductName=RSDeck
VersionInfoProductVersion={#AppVersion}
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
UsePreviousTasks=no
CloseApplications=no
RestartApplications=no

[Languages]
Name: "spanish"; MessagesFile: "compiler:Languages\Spanish.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "autostart"; Description: "Iniciar RSDeck automáticamente con Windows / Start RSDeck with Windows"
Name: "firewall"; Description: "Autorizar conexión Wi-Fi en el Firewall de Windows (red Privada) / Allow Wi-Fi in Windows Firewall"

[Files]
Source: "{#SourceExe}"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceNotices}"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceSqlite}"; DestDir: "{app}"; Flags: ignoreversion
#ifdef SourceApk
Source: "{#SourceApk}"; DestDir: "{app}"; DestName: "RSDeck.apk"; Flags: ignoreversion
#endif

[Icons]
Name: "{userprograms}\RSDeck"; Filename: "{app}\RSDeckAgent.exe"; WorkingDir: "{app}"; Comment: "RSDeck Hub — by Ruiz"
Name: "{userstartup}\RSDeck"; Filename: "{app}\RSDeckAgent.exe"; WorkingDir: "{app}"; Comment: "RSDeck Hub — by Ruiz"; Tasks: autostart

[Run]
Filename: "{app}\RSDeckAgent.exe"; Parameters: "--allow-firewall"; WorkingDir: "{app}"; Verb: "runas"; Flags: shellexec waituntilterminated skipifsilent; Tasks: firewall
Filename: "{app}\RSDeckAgent.exe"; WorkingDir: "{app}"; Description: "Iniciar RSDeck ahora / Start RSDeck now"; Flags: nowait postinstall skipifsilent

[UninstallDelete]
Type: filesandordirs; Name: "{app}"
Type: files; Name: "{userstartup}\RSDeck.lnk"

[Code]
procedure StopAgent;
var
  Code: Integer;
begin
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM RSDeckAgent.exe', '', SW_HIDE, ewWaitUntilTerminated, Code);
end;

function PrepareToInstall(var NeedsRestart: Boolean): String;
begin
  if CompareText(ExpandConstant('{app}'), ExpandConstant('{localappdata}\RSDeck\app')) <> 0 then
  begin
    Result := 'RSDeck installs only into ' + ExpandConstant('{localappdata}\RSDeck\app') + '.';
    Exit;
  end;
  StopAgent;
  Result := '';
end;

var
  AutostartPreselected: Boolean;

procedure CurPageChanged(CurPageID: Integer);
begin
  if (CurPageID = wpSelectTasks) and not AutostartPreselected and not WizardSilent then
  begin
    AutostartPreselected := True;
    if FileExists(ExpandConstant('{userstartup}\RSDeck.lnk')) then WizardSelectTasks('autostart');
  end;
end;

function KeepAutostart: Boolean;
begin
  if WizardSilent and (ExpandConstant('{param:TASKS|}') = '') and (ExpandConstant('{param:MERGETASKS|}') = '') then Result := True
  else Result := WizardIsTaskSelected('autostart');
end;

procedure CurStepChanged(CurStep: TSetupStep);
begin
  if CurStep = ssInstall then
  begin
    if not KeepAutostart then DeleteFile(ExpandConstant('{userstartup}\RSDeck.lnk'));
  end;
end;

procedure CurUninstallStepChanged(CurUninstallStep: TUninstallStep);
begin
  if CurUninstallStep = usUninstall then StopAgent;
end;
