function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildMobileConfig({ serverUrl, mode }) {
  const isStrict = mode === "strict";
  const displayName = isStrict ? "TabScan Safe DNS (Strict)" : "TabScan Safe DNS (Always-On)";
  const payloadId = isStrict ? "com.tabscan.dns.strict" : "com.tabscan.dns.standard";
  const outerUuid = isStrict ? "8F71D3C4-91D2-4A7D-A510-77B14A82E102" : "8F71D3C4-91D2-4A7D-A510-77B14A82E101";
  const dnsUuid = isStrict ? "2A6E1B84-6C4D-4F18-9A12-1B58F320B202" : "2A6E1B84-6C4D-4F18-9A12-1B58F320B201";

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadContent</key>
  <array>
    <dict>
      <key>DNSSettings</key>
      <dict>
        <key>DNSProtocol</key>
        <string>HTTPS</string>
        <key>ServerURL</key>
        <string>${escapeXml(serverUrl)}</string>
      </dict>
      <key>PayloadDescription</key>
      <string>Always-on TabScan encrypted DNS-over-HTTPS protection against phishing, homograph, and malware domains.</string>
      <key>PayloadDisplayName</key>
      <string>${escapeXml(displayName)}</string>
      <key>PayloadIdentifier</key>
      <string>${escapeXml(payloadId)}.settings</string>
      <key>PayloadOrganization</key>
      <string>TabScan Security</string>
      <key>PayloadType</key>
      <string>com.apple.dnsSettings.managed</string>
      <key>PayloadUUID</key>
      <string>${dnsUuid}</string>
      <key>PayloadVersion</key>
      <integer>1</integer>
    </dict>
  </array>
  <key>PayloadDescription</key>
  <string>Configures iPhone, iPad, or Mac to route system DNS over encrypted HTTPS through TabScan Safe DNS.</string>
  <key>PayloadDisplayName</key>
  <string>${escapeXml(displayName)}</string>
  <key>PayloadIdentifier</key>
  <string>${escapeXml(payloadId)}</string>
  <key>PayloadOrganization</key>
  <string>TabScan Security</string>
  <key>PayloadRemovalDisallowed</key>
  <false/>
  <key>PayloadType</key>
  <string>Configuration</string>
  <key>PayloadUUID</key>
  <string>${outerUuid}</string>
  <key>PayloadVersion</key>
  <integer>1</integer>
</dict>
</plist>
`;
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const rawHost = String(req.headers?.["x-forwarded-host"] || req.headers?.host || "tabscan-psi.vercel.app")
    .split(",")[0]
    .trim();
  const host = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawHost) || !rawHost ? "tabscan-psi.vercel.app" : rawHost;
  const urlObj = new URL(req.url || "/api/dns-profile", `https://${host}`);
  const mode = (urlObj.searchParams.get("mode") || "").toLowerCase() === "strict" ? "strict" : "standard";
  const serverUrl = mode === "strict" ? `https://${host}/dns-query/strict` : `https://${host}/dns-query`;
  const plist = buildMobileConfig({ serverUrl, mode });
  const filename = mode === "strict" ? "TabScan-Strict-DNS.mobileconfig" : "TabScan-Safe-DNS.mobileconfig";

  res.writeHead(200, {
    "Content-Type": "application/x-apple-aspen-config; charset=utf-8",
    "Content-Disposition": `attachment; filename="${filename}"`,
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*",
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  res.end(plist);
};
