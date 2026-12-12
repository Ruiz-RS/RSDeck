using System.Diagnostics;
using System.Net.NetworkInformation;
using Microsoft.Win32;

namespace RSDeck.Agent;

public sealed record FirewallDiagnosis(
    string State,
    bool Allowed,
    bool FirewallEnabled,
    bool NotifyDisabled,
    string RuleName);

/// <summary>
/// Inspects and configures Windows Defender Firewall for RSDeck Wi-Fi pairing without requiring elevation to inspect,
/// and using an explicit UAC-elevated self-invocation (<c>--allow-firewall</c>) with <see cref="ProcessStartInfo.ArgumentList"/>
/// when the user clicks "Allow in Windows Firewall".
/// </summary>
public static class WindowsFirewall
{
    public const string RuleDisplayName = "RSDeck Hub (Private Wi-Fi)";

    public static FirewallDiagnosis Diagnose(int lanPort, string? exePath = null)
    {
        if (!OperatingSystem.IsWindows())
            return new FirewallDiagnosis("not-windows", Allowed: true, FirewallEnabled: false, NotifyDisabled: false, RuleDisplayName);

        exePath ??= Environment.ProcessPath ?? Path.Combine(AppPaths.InstallDir, "RSDeckAgent.exe");
        var normalizedExe = NormalizePath(exePath);

        try
        {
            const string policyRoot = @"SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy";
            using var hklm = RegistryKey.OpenBaseKey(RegistryHive.LocalMachine, RegistryView.Registry64);
            using var stdProfile = hklm.OpenSubKey(policyRoot + @"\StandardProfile");
            using var domProfile = hklm.OpenSubKey(policyRoot + @"\DomainProfile");

            var privateEnabled = ReadDword(stdProfile, "EnableFirewall", defaultValue: 1) != 0;
            var domainEnabled = ReadDword(domProfile, "EnableFirewall", defaultValue: 1) != 0;
            var notifyDisabled = ReadDword(stdProfile, "DisableNotifications", defaultValue: 0) != 0;

            if (!privateEnabled && !domainEnabled)
                return new FirewallDiagnosis("firewall-off", Allowed: true, FirewallEnabled: false, NotifyDisabled: notifyDisabled, RuleDisplayName);

            using var rulesKey = hklm.OpenSubKey(policyRoot + @"\FirewallRules");
            var hasAllow = false;
            var hasBlock = false;

            if (rulesKey is not null)
            {
                foreach (var valueName in rulesKey.GetValueNames())
                {
                    if (rulesKey.GetValue(valueName) is not string raw || string.IsNullOrEmpty(raw))
                        continue;

                    if (!MatchesInboundTcpRule(raw, normalizedExe, lanPort, out var isAllow))
                        continue;

                    if (isAllow) hasAllow = true;
                    else hasBlock = true;
                }
            }

            if (hasBlock)
                return new FirewallDiagnosis("blocked", Allowed: false, FirewallEnabled: true, NotifyDisabled: notifyDisabled, RuleDisplayName);

            if (hasAllow)
                return new FirewallDiagnosis("ok", Allowed: true, FirewallEnabled: true, NotifyDisabled: notifyDisabled, RuleDisplayName);

            return new FirewallDiagnosis("missing-rule", Allowed: false, FirewallEnabled: true, NotifyDisabled: notifyDisabled, RuleDisplayName);
        }
        catch
        {
            return new FirewallDiagnosis("unknown", Allowed: true, FirewallEnabled: true, NotifyDisabled: false, RuleDisplayName);
        }
    }

    internal static bool MatchesInboundTcpRule(string raw, string normalizedExe, int lanPort, out bool isAllow)
    {
        isAllow = false;
        var active = false;
        var inbound = false;
        var actionAllow = false;
        var actionBlock = false;
        var tcpOrAny = true;
        var profileMatches = true;
        string? app = null;
        string? lport = null;

        foreach (var token in raw.Split('|'))
        {
            var eq = token.IndexOf('=');
            if (eq <= 0) continue;
            var k = token[..eq];
            var v = token[(eq + 1)..];

            if (k.Equals("Active", StringComparison.OrdinalIgnoreCase))
                active = v.Equals("TRUE", StringComparison.OrdinalIgnoreCase);
            else if (k.Equals("Dir", StringComparison.OrdinalIgnoreCase))
                inbound = v.Equals("In", StringComparison.OrdinalIgnoreCase);
            else if (k.Equals("Action", StringComparison.OrdinalIgnoreCase))
            {
                actionAllow = v.Equals("Allow", StringComparison.OrdinalIgnoreCase);
                actionBlock = v.Equals("Block", StringComparison.OrdinalIgnoreCase);
            }
            else if (k.Equals("Protocol", StringComparison.OrdinalIgnoreCase))
            {
                // 6 = TCP; Any/256 = all protocols
                tcpOrAny = v == "6" || v == "256" || v.Equals("TCP", StringComparison.OrdinalIgnoreCase) || v.Equals("Any", StringComparison.OrdinalIgnoreCase);
            }
            else if (k.Equals("Profile", StringComparison.OrdinalIgnoreCase))
            {
                // Rule applies if Private, Domain, or All/Public when no Private override
                profileMatches = v.Contains("Private", StringComparison.OrdinalIgnoreCase)
                    || v.Contains("Domain", StringComparison.OrdinalIgnoreCase)
                    || v.Equals("All", StringComparison.OrdinalIgnoreCase);
            }
            else if (k.Equals("App", StringComparison.OrdinalIgnoreCase))
                app = NormalizePath(Environment.ExpandEnvironmentVariables(v));
            else if (k.Equals("LPort", StringComparison.OrdinalIgnoreCase))
                lport = v;
        }

        if (!active || !inbound || !tcpOrAny || !profileMatches || (!actionAllow && !actionBlock))
            return false;

        var appMatches = app is not null && string.Equals(app, normalizedExe, StringComparison.OrdinalIgnoreCase);
        var portOnlyMatches = app is null && lport is not null && PortTokenMatches(lport, lanPort);

        if (!appMatches && !portOnlyMatches)
            return false;

        if (appMatches && lport is not null && !lport.Equals("Any", StringComparison.OrdinalIgnoreCase) && !PortTokenMatches(lport, lanPort))
            return false;

        isAllow = actionAllow;
        return true;
    }

    private static bool PortTokenMatches(string lport, int lanPort)
    {
        var target = lanPort.ToString(System.Globalization.CultureInfo.InvariantCulture);
        foreach (var item in lport.Split(','))
        {
            var trimmed = item.Trim();
            if (trimmed == target) return true;
            var dash = trimmed.IndexOf('-');
            if (dash > 0
                && int.TryParse(trimmed[..dash], out var lo)
                && int.TryParse(trimmed[(dash + 1)..], out var hi)
                && lanPort >= lo && lanPort <= hi)
                return true;
        }
        return false;
    }

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static int ReadDword(RegistryKey? key, string name, int defaultValue) =>
        key?.GetValue(name) is int v ? v : defaultValue;

    private static string NormalizePath(string path)
    {
        try { return Path.GetFullPath(path).TrimEnd('\\', '/'); }
        catch { return path.Trim(); }
    }

    /// <summary>
    /// Executed when the process runs elevated with <c>--allow-firewall</c>: registers the inbound TCP rule for
    /// Private and Domain profiles using <c>netsh.exe</c> via <see cref="ProcessStartInfo.ArgumentList"/>.
    /// </summary>
    public static int ApplyElevatedRule(string? exePath = null)
    {
        if (!OperatingSystem.IsWindows()) return 0;
        var targetExe = exePath ?? Environment.ProcessPath;
        if (string.IsNullOrWhiteSpace(targetExe) || !File.Exists(targetExe)) return 1;

        var netsh = Path.Combine(Environment.SystemDirectory, "netsh.exe");
        RunNetsh(netsh, ["advfirewall", "firewall", "delete", "rule", $"name={RuleDisplayName}"]);
        return RunNetsh(netsh, [
            "advfirewall", "firewall", "add", "rule",
            $"name={RuleDisplayName}",
            "dir=in",
            "action=allow",
            $"program={targetExe}",
            "enable=yes",
            "profile=private,domain",
            "protocol=TCP"
        ]);
    }

    private static int RunNetsh(string netsh, string[] arguments)
    {
        var psi = new ProcessStartInfo(netsh)
        {
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
        };
        foreach (var arg in arguments) psi.ArgumentList.Add(arg);
        using var proc = Process.Start(psi);
        if (proc is null) return 1;
        if (!proc.WaitForExit(15_000))
        {
            try { proc.Kill(entireProcessTree: true); } catch { }
            return 1;
        }
        return proc.ExitCode;
    }

    /// <summary>Triggers a UAC prompt to execute <c>--allow-firewall</c> on the current executable.</summary>
    public static async Task<(bool Ok, string? Error, FirewallDiagnosis Diagnosis)> RequestAllowInteractiveAsync(int lanPort, CancellationToken ct)
    {
        if (!OperatingSystem.IsWindows())
            return (true, null, Diagnose(lanPort));

        var exe = Environment.ProcessPath;
        if (string.IsNullOrWhiteSpace(exe) || !File.Exists(exe))
            return (false, "Executable path not found.", Diagnose(lanPort));

        try
        {
            var psi = new ProcessStartInfo(exe)
            {
                Arguments = "--allow-firewall",
                UseShellExecute = true,
                Verb = "runas",
            };
            using var proc = Process.Start(psi);
            if (proc is null)
                return (false, "Could not start elevated helper.", Diagnose(lanPort));

            using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            timeoutCts.CancelAfter(TimeSpan.FromSeconds(45));
            await proc.WaitForExitAsync(timeoutCts.Token);
            var diag = Diagnose(lanPort, exe);
            return (proc.ExitCode == 0 && diag.Allowed, proc.ExitCode == 0 ? null : $"Exit code {proc.ExitCode}", diag);
        }
        catch (System.ComponentModel.Win32Exception ex) when (ex.NativeErrorCode == 1223)
        {
            // ERROR_CANCELLED: user declined UAC dialog
            return (false, "cancelled", Diagnose(lanPort, exe));
        }
        catch (Exception ex)
        {
            return (false, ex.Message, Diagnose(lanPort, exe));
        }
    }
}
