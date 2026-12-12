using Xunit;

namespace RSDeck.Agent.Tests;

public sealed class WindowsFirewallTests
{
    [Fact]
    public void MatchesInboundTcpRule_RecognizesPrivateExecutableAllowRule()
    {
        var exe = @"C:\Users\Chere\AppData\Local\RSDeck\app\RSDeckAgent.exe";
        var raw = $"v2.31|Action=Allow|Active=TRUE|Dir=In|Protocol=6|Profile=Private|App={exe}|Name=RSDeck Hub (Private Wi-Fi)|";

        var matched = WindowsFirewall.MatchesInboundTcpRule(raw, exe, 8766, out var isAllow);

        Assert.True(matched);
        Assert.True(isAllow);
    }

    [Fact]
    public void MatchesInboundTcpRule_IgnoresDisabledOrPublicOnlyOrWrongPortRule()
    {
        var exe = @"C:\Users\Chere\AppData\Local\RSDeck\app\RSDeckAgent.exe";
        var disabled = $"v2.31|Action=Allow|Active=FALSE|Dir=In|Protocol=6|Profile=Private|App={exe}|";
        var publicOnly = $"v2.31|Action=Allow|Active=TRUE|Dir=In|Protocol=6|Profile=Public|App={exe}|";
        var wrongPort = $"v2.31|Action=Allow|Active=TRUE|Dir=In|Protocol=6|Profile=Private|LPort=9999|App={exe}|";

        Assert.False(WindowsFirewall.MatchesInboundTcpRule(disabled, exe, 8766, out _));
        Assert.False(WindowsFirewall.MatchesInboundTcpRule(publicOnly, exe, 8766, out _));
        Assert.False(WindowsFirewall.MatchesInboundTcpRule(wrongPort, exe, 8766, out _));
    }

    [Fact]
    public void MatchesInboundTcpRule_DetectsBlockRule()
    {
        var exe = @"C:\Users\Chere\AppData\Local\RSDeck\app\RSDeckAgent.exe";
        var block = $"v2.31|Action=Block|Active=TRUE|Dir=In|Protocol=6|Profile=Private|App={exe}|";

        var matched = WindowsFirewall.MatchesInboundTcpRule(block, exe, 8766, out var isAllow);

        Assert.True(matched);
        Assert.False(isAllow);
    }
}
