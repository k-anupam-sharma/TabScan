// TabScan Web Engine (Universal Script)
(function (globalScope) {
// TabScan Core Engine — TabScan-ML-v3.0 + Exact Repeat Recognition + Google Pay / Paytm / UPI Parser + Continuous Feedback Loop

const DEFAULT_NVIDIA_MODEL = "nvidia/nemotron-3.5-lightning-30b-a3b";
const LINKED_NVIDIA_MODELS = new Set([
  "nvidia/nemotron-3.5-lightning-30b-a3b",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
  "qwen/qwen4-35b-a3b",
]);
const NVIDIA_MODELS = [
  { id: "nvidia/nemotron-3.5-lightning-30b-a3b", label: "NVIDIA Nemotron 3.5 Lightning (Fast)" },
  { id: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning", label: "NVIDIA Nemotron 3 Nano 30B" },
  { id: "qwen/qwen4-35b-a3b", label: "Qwen 4 35B" },
];
const DEFAULT_BACKEND_URL = "https://tabscan-psi.vercel.app";

const DEFAULT_SETTINGS = {
  enabled: true,
  alertOnlyOnUnsafeOrSuspicious: true,
  autoScanQr: true,
  autoScanLinks: true,
  inspectLinksOnHover: true,
  unshortenLinks: true,
  liveThreatFeed: true,
  enableFeedbackLoop: true,
  autoHostBackupOnRisk: false,
  popupDurationMs: 14000,
  allowlistDomains: [],
  enableNvidiaSummary: true,
  nvidiaApiKey: "",
  nvidiaModel: DEFAULT_NVIDIA_MODEL,
  backendUrl: DEFAULT_BACKEND_URL,
};

const MODEL_VERSION = "TabScan-ML-v3.0";

const DANGEROUS_SCHEMES = [
  "javascript:",
  "data:",
  "vbscript:",
  "file:",
  "blob:",
  "filesystem:",
  "about:",
];

const RISKY_APP_SCHEMES = [
  "intent:",
  "android-app:",
  "itms-apps:",
  "ms-msdt:",
  "search-ms:",
];

const FILE_EXTENSIONS = new Set([
  "js", "mjs", "cjs", "ts", "tsx", "jsx", "json", "jsonc", "md", "mdx", "txt",
  "log", "csv", "tsv", "xml", "yml", "yaml", "toml", "ini", "cfg", "conf",
  "env", "lock", "html", "htm", "css", "scss", "sass", "less", "svg", "png",
  "jpg", "jpeg", "gif", "webp", "ico", "bmp", "mp4", "webm", "mp3", "wav",
  "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "py", "pyc", "rb", "go",
  "rs", "java", "kt", "swift", "dart", "cpp", "cxx", "cc", "hpp", "cs", "php",
  "sh", "bash", "zsh", "ps1", "bat", "cmd", "sql", "db", "sqlite", "wasm",
  "map", "vue", "svelte", "astro", "prisma", "graphql", "proto", "nix", "tf",
  "hcl", "gradle", "bak", "tmp", "tar", "gz", "tgz", "bz2", "xz", "rar", "7z",
  "dmg", "pkg", "deb", "rpm", "apk", "ipa", "exe", "msi", "dll", "so", "dylib",
  "class", "jar", "war", "rst", "tex", "bib", "woff", "woff2", "ttf", "otf",
  "eot", "beta", "alpha", "rc", "local", "example", "sample", "dist", "min",
  "spec", "test",
]);

function safeDecode(val) {
  if (val == null) return "";
  const s = String(val).replace(/\+/g, " ");
  try {
    return decodeURIComponent(s).trim();
  } catch {
    return s.trim();
  }
}

function unescapeWifi(val) {
  return val
    .replace(/\\;/g, ";")
    .replace(/\\:/g, ":")
    .replace(/\\,/g, ",")
    .replace(/\\\\/g, "\\");
}

function parseWifi(raw) {
  const body = raw.slice(5);
  const fields = {};
  const re = /([TSPH]):((?:\\.|[^;])*);?/gi;
  let match;
  while ((match = re.exec(body)) !== null) {
    const key = match[1].toUpperCase();
    const val = unescapeWifi(match[2] ?? "");
    if (key === "S") fields.ssid = val;
    if (key === "T") fields.encryption = val || "nopass";
    if (key === "P") fields.password = val;
    if (key === "H") fields.hidden = val;
  }
  const ssid = fields.ssid || "Unnamed Network";
  const enc = (fields.encryption || "nopass").toUpperCase();
  const sec = enc === "NOPASS" || enc === "NONE" ? "Open (Unencrypted)" : enc;
  return {
    type: "wifi",
    label: "Wi-Fi Network Config",
    summary: `Connect to "${ssid}" (${sec})`,
    raw,
    fields: {
      SSID: ssid,
      Security: sec,
      Password: fields.password ? "•••••••• (present)" : "None",
      Hidden: fields.hidden === "true" ? "Yes" : "No",
    },
  };
}

// =========================================================================
// Google Pay, Paytm, PhonePe, UPI & EMVCo BharatQR Parser
// =========================================================================

const UPI_HANDLE_BANKS = {
  okaxis: "Axis Bank",
  okbizaxis: "Axis Bank (Business)",
  okhdfcbank: "HDFC Bank",
  okbizhdfcbank: "HDFC Bank (Business)",
  okicici: "ICICI Bank",
  okbizicici: "ICICI Bank (Business)",
  oksbi: "State Bank of India (SBI)",
  okbizsbi: "State Bank of India (Business)",
  paytm: "Paytm Payments Bank",
  ptsbi: "State Bank of India (Paytm)",
  pthdfc: "HDFC Bank (Paytm)",
  ptaxis: "Axis Bank (Paytm)",
  ptyes: "Yes Bank (Paytm)",
  ybl: "Yes Bank",
  ibl: "ICICI Bank",
  axl: "Axis Bank",
  apl: "Amazon Pay (Axis)",
  yapl: "Amazon Pay (Yes Bank)",
  rapl: "Amazon Pay (RBL)",
  upi: "NPCI BHIM UPI",
  icici: "ICICI Bank",
  sbi: "State Bank of India (SBI)",
  hdfcbank: "HDFC Bank",
  axisbank: "Axis Bank",
  kotak: "Kotak Mahindra Bank",
  indus: "IndusInd Bank",
  barodampay: "Bank of Baroda",
  pnb: "Punjab National Bank",
  cnrb: "Canara Bank",
  federal: "Federal Bank",
  idfcfirst: "IDFC First Bank",
  idfcbank: "IDFC First Bank",
  yesbank: "Yes Bank",
  cred: "CRED (Axis/Partner)",
  jupiteraxis: "Jupiter (Axis Bank)",
  slice: "Slice Payments",
  fam: "FamPay",
  freecharge: "Freecharge (Axis)",
  airtel: "Airtel Payments Bank",
  jio: "Jio Payments Bank",
  postbank: "India Post Payments Bank",
};

const MCC_LABELS = {
  "0000": "Personal / Peer-to-Peer",
  "4121": "Taxi / Cab / Rideshare",
  "4814": "Telecom / Recharge",
  "5311": "Department Store",
  "5411": "Grocery / Supermarket",
  "5499": "Food & Convenience Store",
  "5541": "Fuel / Petrol Station",
  "5691": "Apparel / Clothing",
  "5732": "Electronics / Appliances",
  "5812": "Restaurant / Dining",
  "5814": "Cafe / Quick-Service Food",
  "5912": "Pharmacy / Medical Store",
  "5999": "General Retail / Shop",
  "7299": "Personal / Local Services",
  "7399": "Business Services",
  "8099": "Medical / Clinic Services",
  "8299": "Education / Coaching",
  "8398": "Charitable / Donation",
  "9399": "Government / Civic Fee",
};

function parseTlvMap(str) {
  const out = {};
  let i = 0;
  while (i + 4 <= str.length) {
    const tag = str.slice(i, i + 2);
    const lenStr = str.slice(i + 2, i + 4);
    if (!/^\d{2}$/.test(tag) || !/^\d{2}$/.test(lenStr)) return null;
    const len = Number(lenStr);
    const valStart = i + 4;
    if (valStart + len > str.length) return null;
    out[tag] = str.slice(valStart, valStart + len);
    i = valStart + len;
  }
  return i === str.length ? out : null;
}

function parseBharatQr(raw) {
  if (!/^000201/.test(raw) || raw.length < 24 || raw.length > 1024) return null;
  const top = parseTlvMap(raw);
  if (!top || top["00"] !== "01") return null;

  let pa = "";
  let aid = "";
  let orgid = "";
  for (const tag of ["26", "27", "28"]) {
    if (!top[tag]) continue;
    const sub = parseTlvMap(top[tag]);
    if (sub && sub["01"]) {
      aid = sub["00"] || aid;
      pa = sub["01"] || pa;
      orgid = sub["02"] || orgid;
      break;
    }
  }

  const pn = top["59"] || "";
  const hasUpiSignal = /@/.test(pa) || /upi|npci/i.test(aid);
  if (!pa && !hasUpiSignal) return null;

  const add = top["62"] ? parseTlvMap(top["62"]) || {} : {};
  const mcc = top["52"] || "";
  const curCode = top["53"] === "356" ? "INR" : top["53"] || "INR";
  const amount = top["54"] || "";
  const city = top["60"] || "";
  const postalCode = top["61"] || "";

  return {
    format: "bharatqr",
    action: "pay",
    pa,
    pn,
    am: amount,
    cu: curCode,
    tn: add["08"] || add["03"] || "",
    tr: add["05"] || add["01"] || "",
    tid: add["07"] || "",
    mc: mcc,
    mobile: add["02"] || "",
    city,
    postalCode,
    aid,
    orgid,
    sign: top["63"] || "",
    signedFlag: false,
    url: "",
  };
}

function parseWrappedPaymentQuery(raw) {
  const bqr = parseBharatQr(raw);
  if (bqr) return bqr;

  let working = raw.trim();
  // Normalize tez://, gpay://, paytmmp://, phonepe://, and p.paytm.me / gpay.app.goo.gl wrappers
  const isPaytmHttp = /^https?:\/\/(?:p\.paytm\.me|paytm\.me)\//i.test(working);
  const isGpayHttp = /^https?:\/\/gpay\.app\.goo\.gl\//i.test(working);
  const isNativeUpiScheme = /^(upi:\/\/|tez:\/\/|gpay:\/\/|upiglobal:\/\/|paytmmp:\/\/|phonepe:\/\/)/i.test(working);
  if (!isNativeUpiScheme && !isPaytmHttp && !isGpayHttp) return null;

  // Handle wrapped ?upi= or ?link= embedded inside wrapper URLs
  try {
    const preUrl = new URL(working.replace(/^[a-z]+:\/\//i, "https://"));
    const inner = preUrl.searchParams.get("link") || preUrl.searchParams.get("upi") || preUrl.searchParams.get("url");
    if (inner && /^(upi:\/\/|tez:\/\/|gpay:\/\/|paytmmp:\/\/)/i.test(inner.trim())) {
      working = inner.trim();
    }
  } catch {
    // ignore wrapper decode failure
  }

  let schemePrefix = "upi";
  let action = "pay";
  const schemeMatch = working.match(/^([a-z0-9+.-]+):\/\/([^?]*)(?:\?(.*))?$/i);
  if (!schemeMatch) return null;

  const rawScheme = schemeMatch[1].toLowerCase();
  const pathPart = (schemeMatch[2] || "").toLowerCase();
  const queryPart = schemeMatch[3] || "";
  if (rawScheme === "tez" || rawScheme === "gpay") schemePrefix = "gpay";
  else if (rawScheme === "paytmmp" || isPaytmHttp) schemePrefix = "paytm";
  else if (rawScheme === "phonepe") schemePrefix = "phonepe";
  else if (isGpayHttp) schemePrefix = "gpay";

  if (pathPart.includes("collect")) action = "collect";
  else if (pathPart.includes("mandate")) action = "mandate";
  else action = "pay";

  const params = new URLSearchParams(queryPart);
  const pa = safeDecode(params.get("pa") || params.get("vpa") || params.get("recipient") || "");
  const pn = safeDecode(params.get("pn") || params.get("name") || params.get("merchantName") || "");
  const mobile = safeDecode(params.get("mobile") || params.get("phone") || params.get("mn") || "");

  // If https://paytm.me/... or https://gpay.app.goo.gl/... has NO UPI/payee params, treat it as regular URL instead
  if ((isPaytmHttp || isGpayHttp) && !pa && !pn && !mobile) {
    return null;
  }

  // Paytm cash_wallet?featuretype=sendmoneymobile&recipient=9876543210&pn=...
  if (!pa && !mobile && !pn && !params.get("am")) {
    if (rawScheme === "upi" || rawScheme === "tez" || rawScheme === "gpay" || rawScheme === "paytmmp") {
      return {
        format: schemePrefix,
        action,
        pa: "",
        pn: "",
        am: "",
        cu: "INR",
        tn: "",
        tr: "",
        tid: "",
        mc: "",
        mobile: "",
        aid: "",
        orgid: "",
        sign: "",
        signedFlag: false,
        url: "",
      };
    }
    return null;
  }

  return {
    format: schemePrefix,
    action,
    pa,
    pn,
    am: safeDecode(params.get("am") || params.get("mam") || ""),
    cu: (safeDecode(params.get("cu")) || "INR").toUpperCase(),
    tn: safeDecode(params.get("tn") || params.get("comment") || params.get("remarks") || ""),
    tr: safeDecode(params.get("tr") || ""),
    tid: safeDecode(params.get("tid") || ""),
    mc: safeDecode(params.get("mc") || params.get("mcc") || ""),
    mode: safeDecode(params.get("mode") || ""),
    purpose: safeDecode(params.get("purpose") || ""),
    orgid: safeDecode(params.get("orgid") || ""),
    mid: safeDecode(params.get("mid") || ""),
    msid: safeDecode(params.get("msid") || ""),
    gstIn: safeDecode(params.get("gstIn") || params.get("gstin") || ""),
    invoiceNo: safeDecode(params.get("invoiceNo") || ""),
    mobile,
    aid: safeDecode(params.get("aid") || ""),
    sign: safeDecode(params.get("sign") || ""),
    signedFlag: Boolean(params.get("sign")),
    url: safeDecode(params.get("url") || ""),
    city: "",
    postalCode: "",
  };
}

function detectUpiAppAndBank(info) {
  const paLower = (info.pa || "").toLowerCase();
  const atIdx = paLower.indexOf("@");
  const vpaUser = atIdx !== -1 ? paLower.slice(0, atIdx) : paLower;
  const handle = atIdx !== -1 ? paLower.slice(atIdx + 1) : "";
  const aidLower = (info.aid || "").toLowerCase();

  let appName = "UPI Payment";
  const isPaytmMerchantPrefix = /^paytmqr|^paytm[-._]/i.test(vpaUser);
  if (
    info.format === "paytm" ||
    handle === "paytm" ||
    /^pt(?:sbi|hdfc|axis|yes)$/i.test(handle) ||
    isPaytmMerchantPrefix ||
    info.orgid === "159002"
  ) {
    appName = isPaytmMerchantPrefix || (info.mc && info.mc !== "0000") ? "Paytm Business QR" : "Paytm";
  } else if (
    info.format === "gpay" ||
    /^ok(?:axis|icici|hdfcbank|sbi)$/i.test(handle) ||
    /^okbiz(?:axis|icici|hdfcbank|sbi)$/i.test(handle) ||
    aidLower.startsWith("ugicag")
  ) {
    appName = /^okbiz/i.test(handle) ? "Google Pay for Business" : "Google Pay (GPay)";
  } else if (info.format === "phonepe" || /^(ybl|ibl|axl)$/i.test(handle)) {
    appName = "PhonePe";
  } else if (/^(apl|yapl|rapl)$/i.test(handle)) {
    appName = "Amazon Pay";
  } else if (handle === "upi") {
    appName = "BHIM UPI";
  } else if (handle === "cred") {
    appName = "CRED Pay";
  } else if (handle === "slice") {
    appName = "Slice";
  } else if (handle === "fam") {
    appName = "FamPay";
  } else if (handle && UPI_HANDLE_BANKS[handle]) {
    appName = `${UPI_HANDLE_BANKS[handle]} UPI`;
  } else if (info.format === "bharatqr") {
    appName = "BharatQR / UPI";
  }

  const bankName = UPI_HANDLE_BANKS[handle] || (handle ? `PSP @${handle}` : "UPI PSP Handle");
  const isMerchant = Boolean(
    isPaytmMerchantPrefix ||
      /^okbiz/i.test(handle) ||
      (info.mc && info.mc !== "0000") ||
      info.mid ||
      info.msid ||
      info.gstIn ||
      info.orgid ||
      info.format === "bharatqr"
  );
  const accountType = isMerchant ? "Merchant / Business QR" : "Personal / Individual QR";

  let phoneHint = "";
  const explicitMob = (info.mobile || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  if (/^[6-9]\d{9}$/.test(explicitMob)) {
    phoneHint = `+91 ${explicitMob}`;
  } else {
    const cleanVpaDigits = vpaUser.replace(/^91(?=[6-9]\d{9}$)/, "");
    if (/^[6-9]\d{9}$/.test(cleanVpaDigits)) {
      phoneHint = `+91 ${cleanVpaDigits} (from UPI ID)`;
    }
  }

  return { appName, bankName, accountType, vpaUser, handle, phoneHint, isMerchant };
}

function parsePayment(raw) {
  const upi = parseWrappedPaymentQuery(raw);
  if (upi) {
    const meta = detectUpiAppAndBank(upi);
    const payeeName = upi.pn || (meta.phoneHint ? `UPI User (${meta.phoneHint})` : "Unnamed Recipient");
    const vpa = upi.pa || (upi.mobile ? `${upi.mobile} (Mobile Wallet)` : "Unknown VPA");
    const actionLabel =
      upi.action === "collect"
        ? "Collect Request (Pull Money)"
        : upi.action === "mandate"
        ? "AutoPay Mandate"
        : "Direct Pay";
    const mcCode = (upi.mc || "").trim();
    const categoryLabel = mcCode ? `${MCC_LABELS[mcCode] || "Merchant"} (MCC ${mcCode})` : "Personal / Peer-to-Peer";
    const amountLabel = upi.am ? `${upi.am} ${upi.cu || "INR"}` : "Open Amount (You choose)";
    const qrVerStatus = upi.signedFlag ? "Signed NPCI Secure QR" : "Static Unsigned QR";

    const fields = {
      "Person / Payee": payeeName,
      "Payment App": meta.appName,
      "UPI ID (VPA)": vpa,
      "Partner Bank": meta.bankName,
      "Account Type": meta.accountType,
      ...(meta.phoneHint ? { "Phone Number": meta.phoneHint } : {}),
      Amount: amountLabel,
      "Request Mode": actionLabel,
      ...(mcCode ? { Category: categoryLabel } : {}),
      ...(upi.tn ? { "Transaction Note": upi.tn } : {}),
      ...(upi.tr ? { "Reference ID": upi.tr } : {}),
      ...(upi.tid ? { "Transaction ID": upi.tid } : {}),
      ...(upi.city ? { City: upi.city + (upi.postalCode ? ` (${upi.postalCode})` : "") } : {}),
      ...(upi.gstIn ? { GSTIN: upi.gstIn } : {}),
      "QR Verification": qrVerStatus,
      ...(upi.url ? { "Embedded URL": upi.url } : {}),
    };

    const paymentDetails = {
      protocol: upi.format === "bharatqr" ? "BharatQR UPI" : "UPI Payment",
      action: upi.action,
      actionType: actionLabel,
      appName: meta.appName,
      payeeName,
      vpa,
      vpaUser: meta.vpaUser,
      handle: meta.handle,
      bankName: meta.bankName,
      accountType: meta.accountType,
      isMerchant: meta.isMerchant,
      phoneHint: meta.phoneHint || undefined,
      merchantCategory: categoryLabel,
      mcc: mcCode || undefined,
      amount: amountLabel,
      hasFixedAmount: Boolean(upi.am),
      numericAmount: upi.am ? Number(upi.am) : undefined,
      currency: upi.cu || "INR",
      note: upi.tn || undefined,
      refId: upi.tr || upi.tid || undefined,
      verifiedQr: upi.signedFlag,
      city: upi.city || undefined,
      gstIn: upi.gstIn || undefined,
      merchantUrl: upi.url || undefined,
    };

    const label =
      upi.action === "collect"
        ? `${meta.appName} Collect Request`
        : upi.action === "mandate"
        ? `${meta.appName} AutoPay Mandate`
        : /\bQR$/i.test(meta.appName)
        ? meta.appName
        : `${meta.appName} QR`;

    return {
      type: "payment",
      label,
      summary: upi.am
        ? `Pay ${upi.am} ${upi.cu || "INR"} to ${payeeName} (${vpa}) via ${meta.appName}`
        : `${meta.appName} to ${payeeName} (${vpa})`,
      raw,
      url: upi.url && /^https?:\/\//i.test(upi.url) ? upi.url : undefined,
      fields,
      paymentDetails,
    };
  }

  const m = raw.match(/^(bitcoin|ethereum|solana|litecoin|tron|ton):([^?]+)(?:\?(.*))?$/i);
  const net = m ? m[1].toUpperCase() : "CRYPTO";
  const addr = m ? m[2] : raw;
  const params = m?.[3] ? new URLSearchParams(m[3]) : null;
  const amount = params?.get("amount") || params?.get("value");
  const fields = {
    Network: net,
    Address: addr,
    ...(amount ? { Amount: amount } : {}),
  };
  return {
    type: "payment",
    label: `${net} Payment URI`,
    summary: amount
      ? `Send ${amount} ${net} to ${addr.slice(0, 14)}...`
      : `${net} wallet address ${addr.slice(0, 18)}...`,
    raw,
    fields,
    paymentDetails: {
      protocol: `${net} Crypto`,
      appName: `${net} Wallet`,
      payeeName: addr,
      vpa: addr,
      accountType: "Crypto Wallet Address",
      amount: amount ? `${amount} ${net}` : "Open Amount",
      hasFixedAmount: Boolean(amount),
      actionType: "Crypto Transfer",
    },
  };
}

function parseVcard(raw) {
  const fields = {};
  let embeddedUrl;
  for (const line of raw.split(/\r?\n/)) {
    const fn = line.match(/^FN(?:;[^:]*)?:(.+)$/i);
    if (fn) fields.Name = fn[1].trim();
    const org = line.match(/^ORG(?:;[^:]*)?:(.+)$/i);
    if (org) fields.Organization = org[1].trim().replace(/;+$/, "");
    const tel = line.match(/^TEL(?:;[^:]*)?:(.+)$/i);
    if (tel && !fields.Phone) fields.Phone = tel[1].trim();
    const email = line.match(/^EMAIL(?:;[^:]*)?:(.+)$/i);
    if (email && !fields.Email) fields.Email = email[1].trim();
    const url = line.match(/^URL(?:;[^:]*)?:(.+)$/i);
    if (url && !fields.Website) fields.Website = url[1].trim();
    const note = line.match(/^NOTE(?:;[^:]*)?:(.+)$/i);
    if (note && !embeddedUrl) {
      const m = note[1].match(/https?:\/\/[^\s"'<>]+/i);
      if (m) embeddedUrl = m[0];
    }
  }
  const name = fields.Name || fields.Organization || "Contact Card";
  return {
    type: "contact",
    label: "vCard Contact",
    summary: fields.Email ? `${name} (${fields.Email})` : name,
    raw,
    url: fields.Website || embeddedUrl,
    fields,
  };
}

function parseMecard(raw) {
  const fields = {};
  for (const part of raw.slice(7).split(";")) {
    const idx = part.indexOf(":");
    if (idx === -1) continue;
    const k = part.slice(0, idx).toUpperCase();
    const v = part.slice(idx + 1).trim();
    if (!v) continue;
    if (k === "N") fields.Name = v.replace(",", " ");
    if (k === "TEL") fields.Phone = v;
    if (k === "EMAIL") fields.Email = v;
    if (k === "URL") fields.Website = v;
    if (k === "ORG") fields.Organization = v;
  }
  const name = fields.Name || "Contact Card";
  return {
    type: "contact",
    label: "MECARD Contact",
    summary: fields.Phone ? `${name} (${fields.Phone})` : name,
    raw,
    url: fields.Website,
    fields,
  };
}

function parseCalendar(raw) {
  const fields = {};
  const sum = raw.match(/SUMMARY:([^\r\n]+)/i);
  const start = raw.match(/DTSTART(?:;[^:]*)?:([^\r\n]+)/i);
  const loc = raw.match(/LOCATION:([^\r\n]+)/i);
  const desc = raw.match(/DESCRIPTION:([^\r\n]+)/i);
  if (sum) fields.Event = sum[1].trim();
  if (start) fields.Start = start[1].trim();
  if (loc) fields.Location = loc[1].trim();
  const urlMatch = `${loc?.[1] || ""} ${desc?.[1] || ""}`.match(/https?:\/\/[^\s"'<>]+/i);
  return {
    type: "calendar",
    label: "Calendar Event",
    summary: fields.Event || "Calendar invite",
    raw,
    url: urlMatch?.[0],
    fields,
  };
}

function parseSms(raw) {
  const stripped = raw.replace(/^smsto:/i, "").replace(/^sms:/i, "");
  let recipient = "";
  let body = "";
  const qIdx = stripped.indexOf("?");
  if (qIdx !== -1 && /^sms:/i.test(raw)) {
    recipient = stripped.slice(0, qIdx).trim();
    body = (new URLSearchParams(stripped.slice(qIdx + 1)).get("body") || "").trim();
  } else {
    const [r, ...rest] = stripped.split(":");
    recipient = (r || "").trim();
    body = rest.join(":").trim();
  }
  const fields = { Recipient: recipient || "Unknown" };
  if (body) fields.Message = body;
  const embedded = body.match(/https?:\/\/[^\s"'<>]+/i);
  return {
    type: "sms",
    label: "SMS Trigger",
    summary: body ? `Send SMS to ${recipient}: "${body.slice(0, 60)}"` : `Compose SMS to ${recipient}`,
    raw,
    url: embedded?.[0],
    fields,
  };
}

function parseEmail(raw) {
  if (/^MATMSG:/i.test(raw)) {
    const to = raw.match(/TO:([^;]*)/i)?.[1] || "Unknown";
    const sub = raw.match(/SUB:([^;]*)/i)?.[1] || "";
    const body = raw.match(/BODY:([^;]*)/i)?.[1] || "";
    const fields = { To: to };
    if (sub) fields.Subject = sub;
    if (body) fields.Body = body;
    const embedded = body.match(/https?:\/\/[^\s"'<>]+/i);
    return {
      type: "email",
      label: "Email Trigger",
      summary: sub ? `Email ${to} — "${sub}"` : `Email ${to}`,
      raw,
      url: embedded?.[0],
      fields,
    };
  }
  try {
    const u = new URL(raw);
    const to = decodeURIComponent(u.pathname || "Unknown");
    const sub = u.searchParams.get("subject") || "";
    const body = u.searchParams.get("body") || "";
    const fields = { To: to };
    if (sub) fields.Subject = sub;
    const embedded = body.match(/https?:\/\/[^\s"'<>]+/i);
    return {
      type: "email",
      label: "Email Link",
      summary: sub ? `Email ${to} — "${sub}"` : `Email ${to}`,
      raw,
      url: embedded?.[0],
      fields,
    };
  } catch {
    return {
      type: "email",
      label: "Email Link",
      summary: raw,
      raw,
      fields: { Raw: raw },
    };
  }
}

function normalizeUrlInput(input) {
  const t = (input || "").trim();
  if (!t) return null;
  if (/^hxxps?:\/\//i.test(t)) {
    return t.replace(/^hxxp/i, "http");
  }
  if (/^https?:\/\//i.test(t)) return t;
  if (/^(?:\d{1,3}\.){3}\d{1,3}(?::\d{1,5})?(?:[/:?#]\S*)?$/i.test(t)) {
    return `http://${t}`;
  }
  if (
    /^(?:www\.)?[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24}(?::\d{1,5})?(?:[/:?#]\S*)?$/i.test(
      t
    ) &&
    !t.includes(" ")
  ) {
    const host = t.split(/[/:?#]/)[0].toLowerCase();
    const parts = host.split(".");
    const tld = parts[parts.length - 1] || "";
    if (
      !host.startsWith("www.") &&
      (FILE_EXTENSIONS.has(tld) || (parts[0] && /^v?\d+$/i.test(parts[0])))
    ) {
      return null;
    }
    return `https://${t}`;
  }
  return null;
}

function parsePayload(rawContent) {
  const t = (rawContent || "").trim();
  const lower = t.toLowerCase();

  for (const scheme of DANGEROUS_SCHEMES) {
    if (lower.startsWith(scheme)) {
      return {
        type: "dangerous_scheme",
        label: `Executable / Dangerous Scheme (${scheme.replace(":", "")})`,
        summary: `Attempts to execute or load via ${scheme}`,
        raw: t,
        fields: { Scheme: scheme, Preview: t.slice(0, 120) },
      };
    }
  }

  for (const scheme of RISKY_APP_SCHEMES) {
    if (lower.startsWith(scheme)) {
      return {
        type: "app_deeplink",
        label: `App Deep-Link (${scheme.replace(":", "")})`,
        summary: `Triggers external app handler (${t.slice(0, 80)})`,
        raw: t,
        fields: { Scheme: scheme, Preview: t.slice(0, 120) },
      };
    }
  }

  if (/^otpauth:\/\//i.test(t)) {
    return {
      type: "otpauth",
      label: "2FA Authenticator Provisioning",
      summary: "Configures a 2FA/OTP token in your authenticator app",
      raw: t,
      fields: { URI: t.slice(0, 90) },
    };
  }

  if (/^WIFI:/i.test(t)) return parseWifi(t);
  if (
    /^(upi:\/\/|tez:\/\/|gpay:\/\/|upiglobal:\/\/|paytmmp:\/\/|phonepe:\/\/|bitcoin:|ethereum:|solana:|litecoin:|tron:|ton:)/i.test(t) ||
    /^000201/.test(t) ||
    /^https?:\/\/(?:p\.paytm\.me|paytm\.me|gpay\.app\.goo\.gl)\//i.test(t)
  ) {
    if (/^https?:\/\//i.test(t) || /^000201/.test(t)) {
      const wrapped = parseWrappedPaymentQuery(t);
      if (wrapped) return parsePayment(t);
    } else {
      return parsePayment(t);
    }
  }
  if (/^BEGIN:VCARD/i.test(t)) return parseVcard(t);
  if (/^MECARD:/i.test(t)) return parseMecard(t);
  if (/BEGIN:VEVENT/i.test(t)) return parseCalendar(t);
  if (/^(smsto:|sms:)/i.test(t)) return parseSms(t);
  if (/^tel:/i.test(t)) {
    const num = t.slice(4).trim();
    return {
      type: "phone",
      label: "Phone Dial Trigger",
      summary: `Dial ${num}`,
      raw: t,
      fields: { Number: num },
    };
  }
  if (/^(mailto:|MATMSG:)/i.test(t)) return parseEmail(t);
  if (/^geo:/i.test(t)) {
    const coords = t.slice(4).split("?")[0];
    return {
      type: "geo",
      label: "Geographic Location",
      summary: `Map coordinates ${coords}`,
      raw: t,
      fields: { Coordinates: coords },
    };
  }

  const normalized = normalizeUrlInput(t);
  if (normalized) {
    try {
      const u = new URL(normalized);
      return {
        type: "url",
        label: "Web Link (URL)",
        summary: `${u.hostname}${u.pathname === "/" ? "" : u.pathname}`,
        raw: t,
        url: normalized,
        defanged: /^hxxps?:\/\//i.test(t),
        fields: {
          Protocol: u.protocol.replace(":", "").toUpperCase(),
          Host: u.hostname,
          Path: u.pathname || "/",
          ...(u.search ? { Query: u.search.slice(0, 80) } : {}),
        },
      };
    } catch {
      // fall through
    }
  }

  const embeddedMatch = t.match(/h(?:tt|xx)ps?:\/\/[^\s"'<>]+/i);
  const embeddedUrl = embeddedMatch
    ? embeddedMatch[0].replace(/^hxxp/i, "http")
    : undefined;
  return {
    type: "text",
    label: embeddedUrl ? "Text with Embedded Link" : "Plain Text",
    summary: t.length > 100 ? `${t.slice(0, 100)}…` : t,
    raw: t,
    url: embeddedUrl,
    fields: {
      Length: `${t.length} characters`,
      ...(embeddedUrl ? { "Embedded URL": embeddedUrl } : {}),
    },
  };
}

// =========================================================================
// ML Features, Brand Spoofing & Exact Repeat Key Helpers
// =========================================================================

const BRANDS = [
  { brand: "github", officialDomains: ["github.com", "github.dev", "github.blog", "github.community", "githubusercontent.com", "githubassets.com", "githubstatus.com", "githubnext.com", "ghcr.io", "git.io"], allowTypoMatch: true },
  { brand: "paypal", officialDomains: ["paypal.com", "paypal.me", "paypalobjects.com", "braintreepayments.com"], allowTypoMatch: true },
  { brand: "google", officialDomains: ["google.com", "google.dev", "google.org", "google.co.in", "google.co.uk", "google.co.jp", "google.ca", "google.de", "google.fr", "google.com.au", "google.com.br", "googleapis.com", "googleusercontent.com", "gstatic.com", "googlevideo.com", "googlesource.com", "googleblog.com", "gmail.com", "youtube.com", "youtu.be", "android.com", "chrome.com", "chromium.org", "firebase.google.com", "web.dev", "g.co"], allowTypoMatch: true },
  { brand: "microsoft", officialDomains: ["microsoft.com", "microsoft.net", "microsoftonline.com", "live.com", "office.com", "office365.com", "outlook.com", "azure.com", "visualstudio.com", "xbox.com", "bing.com", "msn.com", "skype.com", "aka.ms", "windows.net", "sharepoint.com", "onedrive.com", "linkedin.com"], allowTypoMatch: true },
  { brand: "apple", officialDomains: ["apple.com", "apple.news", "icloud.com", "me.com", "mzstatic.com", "apple-cloudkit.com", "cdn-apple.com", "swift.org"], allowTypoMatch: true },
  { brand: "icloud", officialDomains: ["icloud.com", "apple.com", "me.com"], allowTypoMatch: true },
  { brand: "amazon", officialDomains: ["amazon.com", "amazon.in", "amazon.co.uk", "amazon.de", "amazon.fr", "amazon.ca", "amazon.co.jp", "amazon.com.au", "amazon.es", "amazon.it", "amazonaws.com", "aws.amazon.com", "amzn.to", "amzn.eu", "cloudfront.net", "primevideo.com", "twitch.tv"], allowTypoMatch: true },
  { brand: "netflix", officialDomains: ["netflix.com", "nflxext.com", "nflximg.net", "nflxvideo.net", "fast.com"], allowTypoMatch: true },
  { brand: "chase", officialDomains: ["chase.com", "jpmorgan.com", "jpmorganchase.com"], allowTypoMatch: true },
  { brand: "bankofamerica", officialDomains: ["bankofamerica.com", "bofa.com", "ml.com"], allowTypoMatch: true },
  { brand: "wellsfargo", officialDomains: ["wellsfargo.com"], allowTypoMatch: true },
  { brand: "citibank", officialDomains: ["citibank.com", "citi.com"], allowTypoMatch: true },
  { brand: "capitalone", officialDomains: ["capitalone.com"], allowTypoMatch: true },
  { brand: "coinbase", officialDomains: ["coinbase.com"], allowTypoMatch: true },
  { brand: "binance", officialDomains: ["binance.com", "binance.us", "bnbchain.org"], allowTypoMatch: true },
  { brand: "metamask", officialDomains: ["metamask.io", "consensys.io", "consensys.net"], allowTypoMatch: true },
  { brand: "phantom", officialDomains: ["phantom.app", "phantom.com"], allowTypoMatch: true },
  { brand: "ledger", officialDomains: ["ledger.com"], allowTypoMatch: true },
  { brand: "trezor", officialDomains: ["trezor.io"], allowTypoMatch: true },
  { brand: "kraken", officialDomains: ["kraken.com"], allowTypoMatch: true },
  { brand: "dropbox", officialDomains: ["dropbox.com", "dropboxusercontent.com", "dropboxstatic.com", "db.tt"], allowTypoMatch: true },
  { brand: "instagram", officialDomains: ["instagram.com", "cdninstagram.com", "instagr.am"], allowTypoMatch: true },
  { brand: "facebook", officialDomains: ["facebook.com", "fb.com", "fbcdn.net", "meta.com", "messenger.com", "threads.net"], allowTypoMatch: true },
  { brand: "whatsapp", officialDomains: ["whatsapp.com", "whatsapp.net", "wa.me"], allowTypoMatch: true },
  { brand: "telegram", officialDomains: ["telegram.org", "t.me"], allowTypoMatch: true },
  { brand: "discord", officialDomains: ["discord.com", "discord.gg", "discordapp.com"], allowTypoMatch: true },
  { brand: "linkedin", officialDomains: ["linkedin.com", "licdn.com", "lnkd.in"], allowTypoMatch: true },
  { brand: "dhl", officialDomains: ["dhl.com", "dhl.de", "dhl.co.uk"], allowTypoMatch: false },
  { brand: "fedex", officialDomains: ["fedex.com"], allowTypoMatch: true },
  { brand: "usps", officialDomains: ["usps.com"], allowTypoMatch: false },
  { brand: "ups", officialDomains: ["ups.com"], allowTypoMatch: false },
  { brand: "steam", officialDomains: ["steampowered.com", "steamcommunity.com", "steamstatic.com", "valvesoftware.com"], allowTypoMatch: true },
  { brand: "roblox", officialDomains: ["roblox.com", "rbxcdn.com"], allowTypoMatch: true },
  { brand: "adobe", officialDomains: ["adobe.com", "adobelogin.com"], allowTypoMatch: true },
  { brand: "docusign", officialDomains: ["docusign.com", "docusign.net"], allowTypoMatch: true },
  { brand: "stripe", officialDomains: ["stripe.com"], allowTypoMatch: true },
  { brand: "revolut", officialDomains: ["revolut.com"], allowTypoMatch: true },
  { brand: "venmo", officialDomains: ["venmo.com"], allowTypoMatch: true },
  { brand: "cashapp", officialDomains: ["cash.app"], allowTypoMatch: true },
  { brand: "openai", officialDomains: ["openai.com", "chatgpt.com"], allowTypoMatch: true },
  { brand: "chatgpt", officialDomains: ["chatgpt.com", "openai.com"], allowTypoMatch: true },
  { brand: "hdfcbank", officialDomains: ["hdfcbank.com", "hdfc.com"], allowTypoMatch: true },
  { brand: "icicibank", officialDomains: ["icicibank.com", "icici.com"], allowTypoMatch: true },
  { brand: "sbibank", officialDomains: ["sbi.co.in", "onlinesbi.sbi"], allowTypoMatch: false },
  { brand: "paytm", officialDomains: ["paytm.com", "paytm.in"], allowTypoMatch: true },
  { brand: "phonepe", officialDomains: ["phonepe.com"], allowTypoMatch: true },
];

const MULTI_TENANT_HOSTS = new Set([
  "github.io", "gitlab.io", "pages.dev", "workers.dev", "vercel.app",
  "netlify.app", "firebaseapp.com", "web.app", "azurewebsites.net",
  "herokuapp.com", "onrender.com", "railway.app", "fly.io", "supabase.co",
  "wordpress.com", "blogspot.com", "wixsite.com", "weebly.com", "notion.site",
  "canva.site", "sites.google.com", "forms.gle", "docs.google.com",
  "drive.google.com", "storage.googleapis.com", "s3.amazonaws.com",
  "ngrok-free.app", "ngrok.io", "trycloudflare.com", "loca.lt", "duckdns.org",
  "ddns.net", "no-ip.com", "glitch.me", "replit.app", "replit.dev",
  "000webhostapp.com", "webflow.io", "carrd.co", "ipfs.io", "pinata.cloud",
  "codepen.io", "codesandbox.io", "huggingface.co",
]);

const TRUSTED_DOMAINS = new Set([
  ...BRANDS.flatMap((b) => b.officialDomains),
  "gitlab.com", "bitbucket.org", "codeberg.org", "sourceforge.net",
  "stackoverflow.com", "stackexchange.com", "superuser.com", "serverfault.com",
  "npmjs.com", "npmjs.org", "yarnpkg.com", "pnpm.io", "pypi.org",
  "python.org", "nodejs.org", "deno.com", "deno.land", "bun.sh",
  "rust-lang.org", "crates.io", "go.dev", "golang.org", "typescriptlang.org",
  "reactjs.org", "react.dev", "vuejs.org", "angular.dev", "angular.io",
  "svelte.dev", "nextjs.org", "vitejs.dev", "tailwindcss.com", "webpack.js.org",
  "mozilla.org", "mdn.mozilla.org", "w3.org", "whatwg.org", "ietf.org",
  "docker.com", "docker.io", "kubernetes.io", "cloudflare.com", "cloudflare.net",
  "vercel.com", "netlify.com", "heroku.com", "render.com", "railway.app",
  "digitalocean.com", "linode.com", "hetzner.com", "supabase.com",
  "firebase.com", "mongodb.com", "postgresql.org", "redis.io", "elastic.co",
  "datadoghq.com", "sentry.io", "postman.com", "jetbrains.com",
  "atlassian.com", "atlassian.net", "jira.com", "trello.com", "linear.app",
  "figma.com", "framer.com", "webflow.com", "replit.com", "kaggle.com",
  "arxiv.org", "ieee.org", "acm.org", "apache.org", "linux.org", "ubuntu.com",
  "debian.org", "archlinux.org", "redhat.com", "gnu.org", "kernel.org",
  "openssl.org", "letsencrypt.org", "brave.com", "opera.com", "vivaldi.com",
  "arc.net", "manus.im", "manus.computer", "anthropic.com", "claude.ai",
  "perplexity.ai", "deepmind.google", "mistral.ai", "cohere.com", "nvidia.com",
  "amd.com", "intel.com", "qualcomm.com", "notion.so", "slack.com", "zoom.us",
  "calendly.com", "canva.com", "miro.com", "airtable.com", "asana.com",
  "monday.com", "clickup.com", "hubspot.com", "salesforce.com", "zendesk.com",
  "intercom.com", "mailchimp.com", "twilio.com", "sendgrid.com", "shopify.com",
  "squarespace.com", "wix.com", "wordpress.org", "ghost.org", "medium.com",
  "substack.com", "dev.to", "hashnode.dev", "producthunt.com", "ycombinator.com",
  "behance.net", "dribbble.com", "unsplash.com", "pexels.com", "shutterstock.com",
  "box.com", "wetransfer.com", "1password.com", "bitwarden.com", "proton.me",
  "protonmail.com", "fastmail.com", "cloudflare-dns.com", "wikipedia.org",
  "wikimedia.org", "wiktionary.org", "wikidata.org", "archive.org",
  "britannica.com", "bbc.com", "bbc.co.uk", "nytimes.com", "reuters.com",
  "apnews.com", "theguardian.com", "washingtonpost.com", "wsj.com",
  "bloomberg.com", "ft.com", "economist.com", "forbes.com", "techcrunch.com",
  "theverge.com", "wired.com", "arstechnica.com", "cnn.com", "npr.org",
  "espn.com", "imdb.com", "rottentomatoes.com", "spotify.com", "soundcloud.com",
  "vimeo.com", "disneyplus.com", "hulu.com", "max.com", "crunchyroll.com",
  "reddit.com", "redd.it", "x.com", "twitter.com", "signal.org",
  "mastodon.social", "bsky.app", "pinterest.com", "tiktok.com", "snapchat.com",
  "quora.com", "goodreads.com", "coursera.org", "edx.org", "udemy.com",
  "khanacademy.org", "duolingo.com", "mit.edu", "stanford.edu", "harvard.edu",
  "berkeley.edu", "ox.ac.uk", "cam.ac.uk", "who.int", "un.org", "nih.gov",
  "cdc.gov", "nasa.gov", "usa.gov", "irs.gov", "gov.uk", "gov.in", "nic.in",
  "ebay.com", "etsy.com", "walmart.com", "target.com", "bestbuy.com",
  "costco.com", "ikea.com", "flipkart.com", "myntra.com", "swiggy.com",
  "zomato.com", "uber.com", "lyft.com", "airbnb.com", "booking.com",
  "expedia.com", "trip.com", "tripadvisor.com", "ticketmaster.com",
  "razorpay.com", "wise.com", "squareup.com", "americanexpress.com",
  "visa.com", "mastercard.com", "schwab.com", "fidelity.com", "vanguard.com",
  "robinhood.com", "axisbank.com", "kotak.com",
]);

const TRUSTED_SUFFIXES = [
  ".gov", ".edu", ".mil", ".int", ".ac.uk", ".gov.uk", ".gov.in", ".nic.in",
  ".edu.in", ".ac.in", ".edu.au", ".gov.au", ".gc.ca", ".edu.sg", ".gov.sg",
];

const HIGH_ABUSE_TLDS = new Set([
  "tk", "ml", "ga", "cf", "gq", "zip", "mov", "top", "xyz", "click", "work",
  "loan", "buzz", "surf", "monster", "icu", "cam", "rest", "quest", "kim",
  "country", "stream", "gdn", "men", "cfd", "sbs", "cyou", "mom", "bond",
  "lat", "autos", "boats", "yachts", "homes",
]);

const ELEVATED_RISK_TLDS = new Set([
  "cc", "pw", "ws", "club", "online", "site", "vip", "live", "pro", "info",
  "biz", "ru", "su", "cn", "support", "center", "help", "digital", "agency",
  "zone", "services", "solutions", "space", "fun", "win", "bid", "trade",
]);

const STANDARD_REPUTABLE_TLDS = new Set([
  "com", "org", "net", "io", "dev", "app", "ai", "co", "edu", "gov", "mil",
  "uk", "de", "fr", "ca", "au", "jp", "in", "nl", "se", "ch", "sg", "nz",
]);

const SECOND_LEVEL_TLDS = new Set([
  "co.uk", "org.uk", "ac.uk", "gov.uk", "co.in", "org.in", "gov.in", "nic.in",
  "ac.in", "edu.in", "com.au", "edu.au", "gov.au", "com.br", "co.jp", "co.nz",
  "com.sg", "gov.sg", "edu.sg", "com.mx",
]);

const SAFE_BRAND_WORDS = new Set([
  "stream", "team", "steak", "stead", "steal", "phase", "chose", "chaste",
  "case", "base", "chase", "purchase", "apply", "ample", "apple", "pineapple",
  "snapple", "appleinsider", "applebees", "giggle", "google", "amazon",
  "github", "gitpod", "gitlab", "gitops", "payday", "payload", "payment",
  "payroll", "paywall", "dropbox", "sandbox", "mapbox", "inbox", "outbox",
  "toolbox", "letterbox", "chatterbox", "face", "book", "notebook",
  "storybook", "cookbook", "handbook", "playbook", "lookbook", "yearbook",
  "chromebook", "macbook", "link", "linked", "flink", "blink", "slink",
  "cloud", "icloud", "soundcloud", "mixcloud", "nextcloud", "owncloud",
  "phantomjs", "ledgered", "chased", "chaser", "steamer", "steamed",
  "upstairs", "upside", "upscale", "upstream", "uptake", "uptown",
  "startup", "backup", "setup", "lookup", "cleanup", "popups", "checkup",
  "wisely", "wiseau", "wiseman", "zoominfo", "stripes", "striped", "adobes",
]);

const URL_SHORTENERS = new Set([
  "bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly",
  "rb.gy", "cutt.ly", "rebrand.ly", "shorturl.at", "t.ly", "tiny.cc",
  "lnkd.in", "qr.me", "qrco.de", "l.ead.me", "s.id", "v.gd", "bl.ink",
  "shrtco.de", "rebrandly.com", "short.io", "dub.sh", "dub.co", "bit.do",
  "tiny.one", "goo.su", "clck.ru", "vk.cc", "u.to", "x.co", "t2m.io",
  "linktr.ee", "scan.me", "qr1.be", "qrfy.com", "me-qr.com", "flowcode.com",
  "uniqode.com", "hovercode.com", "short.cm", "switchy.io", "sniply.io",
  "dlvr.it", "ift.tt", "surl.li", "rotf.lol", "kutt.it", "shlink.io",
  "vurl.com", "mcaf.ee", "ouo.io", "adf.ly", "bc.vc", "zpr.io",
  "shorturl.asia", "qrcodes.pro", "qr-code.click", "q-r.to", "qr.ae",
  "qr.page", "qr.net", "shorte.st", "trib.al", "fb.me", "aka.ms", "g.co",
  "amzn.to", "amzn.eu", "spoti.fi",
]);

const DANGEROUS_DOWNLOAD_EXTS = [
  ".exe", ".msi", ".scr", ".bat", ".cmd", ".ps1", ".vbs", ".hta", ".apk",
  ".dmg", ".pkg", ".iso", ".lnk", ".jar", ".pif",
];

const CODE_HOST_DOMAINS = new Set([
  "github.com", "gitlab.com", "bitbucket.org", "codeberg.org", "gitea.com", "sr.ht",
]);

const EXPLICIT_PHISH_TERMS = [
  "phish", "phishing", "scam", "malware", "trojan", "ransomware", "exploit",
  "drainer", "seedphrase", "seed-phrase", "mnemonic", "privatekey",
  "private-key", "keylogger", "webscr", "fakelogin", "fake-login", "spoof",
  "stealer", "carding",
];

const LURE_KEYWORDS = [
  "login", "log-in", "signin", "sign-in", "verify", "verification", "account",
  "update", "secure", "security", "banking", "wallet", "airdrop", "claim",
  "suspend", "suspended", "password", "passwd", "kyc", "refund", "confirm",
  "unlock", "credential", "auth", "billing", "giveaway", "prize", "winner",
  "reward", "giftcard", "gift-card", "urgent", "locked", "unusual", "recover",
  "recovery", "redelivery", "customs", "parcel", "invoice", "payroll",
  "webmail", "cpanel", "sso", "2fa", "mfa", "otp", "reset", "validate",
  "reverify", "reactivate", "bonus", "tax-refund", "toll", "overdue",
  ...EXPLICIT_PHISH_TERMS,
];

const BRAND_LURE_ATTACHMENTS = [
  "login", "signin", "verify", "secure", "security", "support", "account",
  "auth", "update", "billing", "wallet", "confirm", "alert", "portal",
  "online", "service", "help", "pay", "bank", "card", "id", "mail", "cloud",
  "app", "recover", "unlock", "claim", "airdrop", "gift", "official", "check",
  "refund", "kyc", "reset",
];

function getRegistrableDomain(hostname) {
  const clean = hostname.toLowerCase().replace(/\.$/, "");
  const parts = clean.split(".");
  if (parts.length <= 2) return clean;
  const last2 = parts.slice(-2).join(".");
  return SECOND_LEVEL_TLDS.has(last2) && parts.length >= 3
    ? parts.slice(-3).join(".")
    : last2;
}

function isMultiTenantHost(hostname) {
  const h = hostname.toLowerCase().replace(/\.$/, "");
  if (MULTI_TENANT_HOSTS.has(h)) return true;
  for (const mt of MULTI_TENANT_HOSTS) {
    if (h.endsWith(`.${mt}`)) return true;
  }
  return false;
}

function hasTrustedSuffix(hostname) {
  const lower = hostname.toLowerCase();
  return TRUSTED_SUFFIXES.some((suf) => lower.endsWith(suf));
}

function isTrustedHost(hostname, allowlist = []) {
  const h = hostname.toLowerCase().replace(/\.$/, "");
  if (h === "localhost" || h === "127.0.0.1" || h === "[::1]") return true;
  const allowMatch = allowlist.some((d) => {
    const clean = d.trim().toLowerCase().replace(/^www\./, "");
    return clean.length > 0 && (h === clean || h.endsWith(`.${clean}`));
  });
  if (allowMatch) return true;
  if (isMultiTenantHost(h)) return false;
  const reg = getRegistrableDomain(h);
  return TRUSTED_DOMAINS.has(h) || TRUSTED_DOMAINS.has(reg) || hasTrustedSuffix(h);
}

function isSameBrandFamily(hostA, hostB) {
  const a = hostA.toLowerCase();
  const b = hostB.toLowerCase();
  if (a === b) return true;
  for (const entry of BRANDS) {
    const aMatch = entry.officialDomains.some((d) => a === d || a.endsWith(`.${d}`));
    const bMatch = entry.officialDomains.some((d) => b === d || b.endsWith(`.${d}`));
    if (aMatch && bMatch) return true;
  }
  return false;
}

function shannonEntropy(str) {
  if (!str) return 0;
  const counts = new Map();
  for (const ch of str) counts.set(ch, (counts.get(ch) || 0) + 1);
  let ent = 0;
  for (const cnt of counts.values()) {
    const p = cnt / str.length;
    ent -= p * Math.log2(p);
  }
  return ent;
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function normalizeHomoglyphs(str) {
  return str
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/rn/g, "m")
    .replace(/vv/g, "w");
}

function matchesOfficial(hostname, officialDomains) {
  const h = hostname.toLowerCase();
  return officialDomains.some((d) => h === d || h.endsWith(`.${d}`));
}

function detectBrandImpersonation(hostname, registrable, pathname, search, isTrusted) {
  if (isTrusted) return { kind: "none" };
  const hostLower = hostname.toLowerCase();
  const labels = hostLower.split(".");
  const regLabel = registrable.split(".")[0] || "";
  const normRegLabel = normalizeHomoglyphs(regLabel);
  const hostTokens = hostLower.split(/[.-]+/).filter(Boolean);
  const normHostTokens = hostTokens.map(normalizeHomoglyphs);
  const regParts = registrable.split(".").length;
  const subPart = labels.slice(0, Math.max(0, labels.length - regParts)).join(".");
  const subTokens = subPart.split(/[.-]+/).filter(Boolean);
  const normSubTokens = subTokens.map(normalizeHomoglyphs);
  const hasLureContext = LURE_KEYWORDS.some((kw) => `${hostLower}${pathname}${search}`.includes(kw));

  for (const entry of BRANDS) {
    if (matchesOfficial(hostLower, entry.officialDomains)) return { kind: "none" };
    const brand = entry.brand;
    const official = entry.officialDomains[0];

    if (
      subTokens.includes(brand) ||
      normSubTokens.includes(brand) ||
      subPart.includes(`${brand}.com`) ||
      subPart.includes(`${brand}-`) ||
      subPart.includes(`-${brand}`)
    ) {
      return { kind: "subdomain_spoof", brand, officialDomain: official };
    }

    const tokenHit = hostTokens.includes(brand) || normHostTokens.includes(brand);
    const affixHit =
      brand.length >= 4 &&
      (regLabel.startsWith(`${brand}-`) ||
        regLabel.endsWith(`-${brand}`) ||
        normRegLabel.startsWith(`${brand}-`) ||
        normRegLabel.endsWith(`-${brand}`) ||
        (normRegLabel === brand && regLabel !== brand));

    if (
      (tokenHit || affixHit) &&
      (entry.allowTypoMatch ||
        normRegLabel !== regLabel ||
        regLabel.includes("-") ||
        subPart.length > 0 ||
        hasLureContext ||
        HIGH_ABUSE_TLDS.has(labels[labels.length - 1] || "")) &&
      !SAFE_BRAND_WORDS.has(regLabel)
    ) {
      return { kind: "host_spoof", brand, officialDomain: official };
    }

    if (
      brand.length >= 5 &&
      !SAFE_BRAND_WORDS.has(regLabel) &&
      (normRegLabel.includes(brand) || normalizeHomoglyphs(subPart).includes(brand))
    ) {
      const targetStr = normRegLabel.includes(brand) ? normRegLabel : normalizeHomoglyphs(subPart);
      if (BRAND_LURE_ATTACHMENTS.some((att) => targetStr.includes(`${brand}${att}`) || targetStr.includes(`${att}${brand}`))) {
        return { kind: "host_spoof", brand, officialDomain: official };
      }
    }

    if (
      entry.allowTypoMatch &&
      brand.length >= 5 &&
      !SAFE_BRAND_WORDS.has(regLabel) &&
      Math.abs(normRegLabel.length - brand.length) <= 1
    ) {
      const d1 = levenshtein(regLabel, brand);
      const d2 = levenshtein(normRegLabel, brand);
      if (d1 === 1 || d2 === 1 || (normRegLabel === brand && regLabel !== brand)) {
        return { kind: "typosquat", brand, officialDomain: official };
      }
    }

    const pathClean = pathname.toLowerCase();
    if (
      (pathClean.split("/").filter(Boolean).includes(brand) && hasLureContext) ||
      entry.officialDomains.some((dom) => pathClean.includes(dom))
    ) {
      return { kind: "phishing_path", brand, officialDomain: official };
    }
  }
  return { kind: "none" };
}

function sigmoid(z) {
  if (z > 20) return 1;
  if (z < -20) return 0;
  return 1 / (1 + Math.exp(-z));
}

function isIpv4(host) {
  return /^(?:\d{1,3}\.){3}\d{1,3}$/.test(host);
}

function isPrivateLanIp(host) {
  if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
  if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
  const m = host.match(/^172\.(\d{1,3})\.\d{1,3}\.\d{1,3}$/);
  if (m) {
    const second = Number(m[1]);
    return second >= 16 && second <= 31;
  }
  return false;
}

function isEncodedOrIpv6Ip(host) {
  return host.startsWith("[") || /^0x[0-9a-f]+$/i.test(host) || /^\d{7,}$/.test(host);
}

function hasIdnHomograph(host) {
  return (
    /[^\x00-\x7F]/.test(host) ||
    host.split(".").some((label) => label.toLowerCase().startsWith("xn--"))
  );
}

function isCodeViewerPath(url, regDomain) {
  return CODE_HOST_DOMAINS.has(regDomain)
    ? /\/(?:blob|tree|commit|commits|pull|issues|src|-\/blob|-\/tree)\//i.test(url.pathname)
    : false;
}

function parseAnchorDomain(anchorText) {
  if (!anchorText) return null;
  const trimmed = anchorText.trim();
  if (!trimmed || trimmed.length > 140 || trimmed.includes(" ")) return null;
  const explicitUrl = /^https?:\/\//i.test(trimmed) || /^www\./i.test(trimmed);
  const norm = normalizeUrlInput(trimmed);
  if (!norm) return null;
  try {
    const u = new URL(norm);
    return { domain: getRegistrableDomain(u.hostname), explicitUrl };
  } catch {
    return null;
  }
}

function extractEmbeddedRedirectTarget(urlObj) {
  const keys = ["url", "redirect", "redirect_uri", "next", "return", "returnurl", "goto", "dest", "destination", "target", "to", "u", "continue", "r", "link"];
  for (const key of keys) {
    const val = urlObj.searchParams.get(key);
    if (val && /^https?:\/\//i.test(val.trim())) {
      return val.trim();
    }
  }
  return null;
}

function canonicalizeUrlKey(urlStr) {
  try {
    const u = new URL(urlStr.trim());
    const proto = u.protocol.toLowerCase();
    const host = u.hostname.toLowerCase();
    const port =
      u.port && !((proto === "https:" && u.port === "443") || (proto === "http:" && u.port === "80"))
        ? `:${u.port}`
        : "";
    let path = u.pathname || "/";
    if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    return `url:${proto}//${host}${port}${path}${u.search}`;
  } catch {
    return `raw:${String(urlStr || "").trim()}`;
  }
}

function getCanonicalScanKeys(rawContent, resolvedUrl = null, payload = null) {
  const keys = [];
  const push = (k) => {
    if (k && !keys.includes(k)) keys.push(k);
  };
  const trimmed = (rawContent || "").trim();
  const parsed = payload || (trimmed ? parsePayload(trimmed) : null);

  if (resolvedUrl && /^https?:\/\//i.test(resolvedUrl)) {
    push(canonicalizeUrlKey(resolvedUrl));
  }
  if (parsed?.url && /^https?:\/\//i.test(parsed.url)) {
    push(canonicalizeUrlKey(parsed.url));
  } else {
    const norm = normalizeUrlInput(trimmed);
    if (norm) push(canonicalizeUrlKey(norm));
  }
  if (parsed?.type === "payment" && parsed.paymentDetails?.vpa) {
    const vpaLower = String(parsed.paymentDetails.vpa).toLowerCase();
    const act = (parsed.paymentDetails.action || "pay").toLowerCase();
    if (vpaLower && !vpaLower.startsWith("unknown")) {
      push(`upi:${act}:${vpaLower}`);
      push(`upi_vpa:${vpaLower}`);
    }
  }
  if (trimmed) {
    push(`raw:${trimmed.slice(0, 512)}`);
  }
  return keys;
}

function lookupSeenTarget(onlineModel, keys, allowTrusted = false) {
  const seen = onlineModel?.seenTargets;
  if (!seen || !Array.isArray(keys)) return null;
  for (const k of keys) {
    const hit = seen[k];
    if (!hit) continue;
    if (hit.userFeedback === "false_positive") continue;
    if (allowTrusted && hit.verdict === "safe" && !hit.flaggedCount) continue;
    if (hit.verdict === "dangerous" || hit.verdict === "caution" || hit.flaggedCount > 0 || hit.userFeedback === "confirmed_scam") {
      return hit;
    }
  }
  return null;
}

function lookupAnySeen(onlineModel, keys) {
  const seen = onlineModel?.seenTargets;
  if (!seen || !Array.isArray(keys)) return null;
  for (const k of keys) {
    if (seen[k]) return seen[k];
  }
  return null;
}

function runMlClassifier(ctx, onlineModel) {
  const {
    url,
    rawUrl,
    registrable,
    isTrusted,
    isAllowlisted,
    isMultiTenant,
    isSameOriginNavigation,
    isShortener,
    hasCredentialMasking,
    hasAnchorMismatch,
    hasHomographIdn,
    hasRawPublicIp,
    hasPrivateLanIpRisk,
    hasExecutableDownload,
    brandResult,
    phishingKeywordCount,
    explicitPhishCount,
    hasInsecureHttp,
    hasNonStandardPort,
    hasEmbeddedRedirect,
    source,
    seenFlaggedHit,
  } = ctx;

  const hostname = url.hostname.toLowerCase();
  const labels = hostname.split(".");
  const tld = labels[labels.length - 1] || "";
  const regLabel = registrable.split(".")[0] || "";
  const subdomainDepth = Math.max(0, labels.length - registrable.split(".").length);
  const alphaOnly = regLabel.replace(/[^a-z]/g, "");
  const digitCount = (regLabel.match(/\d/g) || []).length;
  const digitRatio = regLabel.length > 0 ? digitCount / regLabel.length : 0;
  const vowelCount = (alphaOnly.match(/[aeiou]/g) || []).length;
  const vowelRatio = alphaOnly.length >= 5 ? vowelCount / alphaOnly.length : 0.35;
  const hyphenCount = (hostname.match(/-/g) || []).length;
  const entropy = shannonEntropy(regLabel);
  const pctEncodingCount = (rawUrl.match(/%[0-9a-f]{2}/gi) || []).length;

  const deltas = onlineModel?.featureDeltas || {};
  const domainPrior = onlineModel?.domainPriors?.[hostname] ?? onlineModel?.domainPriors?.[registrable] ?? 0;

  let logit = -2.05;
  const signals = [];
  const addWeight = (feature, label, baseImpact) => {
    const delta = deltas[feature] || 0;
    const impact = baseImpact + delta;
    if (Math.abs(impact) < 0.05) return;
    logit += impact;
    signals.push({ feature, label, impact: Number(impact.toFixed(2)) });
  };

  if (isAllowlisted) {
    addWeight("user_allowlist", "Domain explicitly trusted by you", -4.4);
  } else if (isTrusted) {
    addWeight("reputation_prior", `Verified reputable domain (${registrable})`, -3.1);
  } else if (STANDARD_REPUTABLE_TLDS.has(tld) && phishingKeywordCount === 0 && !isMultiTenant) {
    addWeight("standard_tld_prior", `Standard reputable TLD (.${tld})`, -0.2);
  }

  if (seenFlaggedHit && !isAllowlisted) {
    const wasUnsafe = seenFlaggedHit.verdict === "dangerous" || seenFlaggedHit.userFeedback === "confirmed_scam";
    const repWeight = wasUnsafe ? 4.9 : 3.05;
    logit += repWeight;
    signals.push({
      feature: "exact_repeat_flagged_target",
      label: `Exact repeat of previously flagged ${seenFlaggedHit.verdict === "dangerous" ? "unsafe" : "suspicious"} destination (seen ${seenFlaggedHit.totalCount || 1}x)`,
      impact: repWeight,
    });
  }

  if (!isTrusted && Math.abs(domainPrior) >= 0.08) {
    logit += domainPrior;
    signals.push({
      feature: "adaptive_domain_prior",
      label:
        domainPrior > 0
          ? `Looping model elevated risk prior for ${registrable}`
          : `Looping model observed clean baseline for ${registrable}`,
      impact: Number(domainPrior.toFixed(2)),
    });
  }

  if (isSameOriginNavigation && !hasCredentialMasking && !hasAnchorMismatch) {
    addWeight("same_origin_nav", "Internal navigation on current site", -1.4);
  }
  if (url.protocol === "https:" && phishingKeywordCount === 0 && brandResult.kind === "none") {
    addWeight("https_transport", "Encrypted HTTPS transport", -0.15);
  }

  if (hasCredentialMasking) addWeight("credential_masking", "Deceptive '@' authority masking", 6.2);
  if (hasAnchorMismatch) addWeight("anchor_mismatch", "Displayed link domain mismatches real target", 6.0);
  if (hasHomographIdn) addWeight("homograph_idn", "IDN / Punycode homograph domain", 5.8);

  if (brandResult.kind === "subdomain_spoof" || brandResult.kind === "host_spoof") {
    addWeight("brand_spoof", `Impersonates ${brandResult.brand?.toUpperCase()} outside official domain`, 5.8);
  } else if (brandResult.kind === "typosquat") {
    addWeight("brand_typosquat", `Lookalike typosquat of ${brandResult.brand?.toUpperCase()}`, 5.2);
  } else if (brandResult.kind === "phishing_path") {
    addWeight("brand_phishing_path", `Untrusted host embeds ${brandResult.brand?.toUpperCase()} credential path`, 4.2);
  }

  if (hasRawPublicIp) addWeight("raw_public_ip", "Direct public IP address host", 4.3);
  if (hasPrivateLanIpRisk) addWeight("local_ip_phish", "Private LAN IP destination in QR/link", 3.6);
  if (hasExecutableDownload) addWeight("executable_download", "Direct executable/installer binary download", 4.6);

  if (isMultiTenant && !isTrusted) {
    const mtBase = phishingKeywordCount > 0 || brandResult.kind !== "none" ? 1.85 : source === "qr" ? 0.95 : 0.45;
    addWeight("multi_tenant_host", `User-controlled hosting platform (${registrable})`, mtBase);
  }

  const highAbuseTld = HIGH_ABUSE_TLDS.has(tld) && !isTrusted;
  const elevatedTld = ELEVATED_RISK_TLDS.has(tld) && !isTrusted;
  if (isShortener) addWeight("url_shortener", "Shortened redirect masks final target", 2.6);
  if (highAbuseTld) {
    addWeight("high_abuse_tld", `High-abuse TLD statistical prior (.${tld})`, 1.75);
  } else if (elevatedTld) {
    addWeight("elevated_tld", `Elevated-risk TLD prior (.${tld})`, 0.95);
  }

  if (!isTrusted && explicitPhishCount > 0) {
    addWeight("explicit_phish_term", "Explicit phishing/scam/drainer indicator in URL", 4.2);
  }

  if (!isTrusted && !isSameOriginNavigation && phishingKeywordCount > 0) {
    const kwImpact = phishingKeywordCount >= 3 ? 3.2 : phishingKeywordCount === 2 ? 2.25 : 1.35;
    addWeight("phishing_keywords", `Credential/urgency lure terms (${phishingKeywordCount})`, kwImpact);
    if (highAbuseTld || elevatedTld) {
      addWeight("tld_keyword_interaction", "Risky TLD combined with credential lure terms", 1.75);
    }
  }

  if (!isTrusted && regLabel.length >= 10 && entropy >= 3.55 && (digitRatio >= 0.2 || hyphenCount >= 2)) {
    addWeight("high_entropy_dga", `High lexical entropy (${entropy.toFixed(2)} bits) typical of burner domains`, 1.8);
  }
  if (!isTrusted && hyphenCount >= 3) {
    addWeight("excessive_hyphens", `Stacked hyphens in host (${hyphenCount})`, 1.45);
  }
  if (!isTrusted && regLabel.length >= 6 && digitRatio >= 0.35) {
    addWeight("high_digit_ratio", "Unusually high numeric density in domain name", 1.2);
  }
  if (!isTrusted && alphaOnly.length >= 7 && vowelRatio < 0.12) {
    addWeight("low_vowel_dga", "Pronounceability anomaly (possible DGA host)", 1.3);
  }
  if (!isTrusted && subdomainDepth >= 3) {
    addWeight("deep_subdomains", `Deep subdomain nesting (${subdomainDepth} levels)`, 1.35);
  }
  if (hasInsecureHttp) {
    const httpWeight = phishingKeywordCount > 0 ? 2.4 : source === "qr" ? 1.55 : 1.05;
    addWeight(
      "insecure_http",
      phishingKeywordCount > 0 ? "Unencrypted HTTP on credential/lure path" : "Unencrypted HTTP transport",
      httpWeight
    );
  }
  if (hasNonStandardPort && !isTrusted) {
    addWeight("non_standard_port", `Non-standard network port (:${url.port})`, 1.45);
  }
  if (hasEmbeddedRedirect && !isTrusted) {
    addWeight("open_redirect_param", "External redirect parameter on unverified host", 1.55);
  }
  if (!isTrusted && !isSameOriginNavigation && rawUrl.length > 240 && pctEncodingCount >= 8) {
    addWeight("obfuscated_encoding", "Heavily percent-encoded long URL", 1.15);
  }
  if (source === "qr" && !isTrusted && !isSameOriginNavigation && signals.some((s) => s.impact > 0)) {
    addWeight("qr_hidden_target", "Hidden QR destination carries unverified risk signals", 0.55);
  }

  const prob = sigmoid(logit);
  const scamProbability = Math.max(1, Math.min(99, Math.round(prob * 100)));
  const confidence = Math.max(55, Math.min(99, Math.round(50 + Math.abs(prob - 0.5) * 98)));
  const topSignals = [...signals]
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))
    .slice(0, 4);

  const featureSummary = seenFlaggedHit && !isAllowlisted
    ? `Repeat flagged destination (seen ${seenFlaggedHit.totalCount || 1}x before) · ${scamProbability}% ML risk`
    : scamProbability < 25
    ? isTrusted
      ? `Verified reputable domain (${registrable}) · ${scamProbability}% ML risk`
      : `Clean lexical & structural profile · ${scamProbability}% ML risk`
    : scamProbability < 60
    ? `Moderate risk signals (${scamProbability}% ML scam probability)`
    : `High-confidence scam indicators (${scamProbability}% ML scam probability)`;

  return {
    modelVersion: MODEL_VERSION,
    scamProbability,
    confidence,
    trustedDomainMatch: isTrusted,
    sameOriginNavigation: isSameOriginNavigation,
    featureSummary,
    topSignals,
    activeFeatures: signals.filter((s) => s.impact > 0).map((s) => s.feature),
  };
}

function evaluateUrl(targetUrl, anchorText, sourcePageUrl, allowlistDomains, reasons, source, onlineModel, depth = 0) {
  let parsed;
  try {
    parsed = new URL(targetUrl);
  } catch {
    reasons.push({
      code: "MALFORMED_URL",
      severity: "high",
      title: "Malformed URL structure",
      detail: "This destination uses a broken or obfuscated URL syntax.",
      penalty: 48,
    });
    return { hostname: targetUrl, isShortener: false, isTrusted: false };
  }

  const hostname = parsed.hostname.toLowerCase();
  const registrable = getRegistrableDomain(hostname);
  const tld = hostname.split(".").pop() || "";
  const pathname = parsed.pathname.toLowerCase();
  const search = parsed.search.toLowerCase();
  const fullLower = targetUrl.toLowerCase();

  const isShortener = URL_SHORTENERS.has(hostname) || URL_SHORTENERS.has(registrable);
  const isMultiTenant = isMultiTenantHost(hostname);
  const isAllowlisted = allowlistDomains.some((d) => {
    const c = d.trim().toLowerCase().replace(/^www\./, "");
    return c.length > 0 && (hostname === c || hostname.endsWith(`.${c}`));
  });
  const trusted = isTrustedHost(hostname, allowlistDomains);

  const urlKey = canonicalizeUrlKey(targetUrl);
  const seenFlaggedHit = lookupSeenTarget(onlineModel, [urlKey, `raw:${targetUrl}`], true);

  let sameOrigin = false;
  if (sourcePageUrl) {
    try {
      const pageHost = new URL(sourcePageUrl).hostname.toLowerCase();
      sameOrigin =
        (!isMultiTenant && getRegistrableDomain(pageHost) === registrable) ||
        pageHost === hostname ||
        isSameBrandFamily(pageHost, hostname);
    } catch {
      sameOrigin = false;
    }
  }

  const hasCredentialMasking = !!(parsed.username || parsed.password || /https?:\/\/[^/]*@/.test(targetUrl));
  if (hasCredentialMasking) {
    reasons.push({
      code: "CREDENTIAL_MASKING",
      severity: "critical",
      title: "Deceptive '@' URL masking detected",
      detail: `Browsers ignore everything before '@', redirecting you to ${hostname}.`,
      penalty: 68,
    });
  }

  const anchorDomain = parseAnchorDomain(anchorText);
  const hasAnchorMismatch = !!(
    anchorDomain &&
    anchorDomain.domain !== registrable &&
    !isShortener &&
    !isSameBrandFamily(anchorDomain.domain, registrable) &&
    (!trusted || anchorDomain.explicitUrl)
  );
  if (hasAnchorMismatch && anchorDomain) {
    reasons.push({
      code: "ANCHOR_MISMATCH",
      severity: "critical",
      title: "Visible link text mismatches real destination",
      detail: `Link appears to say "${anchorDomain.domain}" but actually opens "${registrable}".`,
      penalty: 70,
    });
  }

  const hasHomograph = hasIdnHomograph(hostname);
  if (hasHomograph) {
    reasons.push({
      code: "HOMOGRAPH_IDN",
      severity: "critical",
      title: "Lookalike internationalized domain (IDN/Punycode)",
      detail: `Host "${hostname}" uses punycode or non-ASCII characters commonly abused to mimic trusted brands.`,
      penalty: 68,
    });
  }

  const isLoopback = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
  const isPrivateIp = isPrivateLanIp(hostname);
  const hasRawPublicIp = (isIpv4(hostname) || isEncodedOrIpv6Ip(hostname)) && !isLoopback && !isPrivateIp;
  if (hasRawPublicIp) {
    reasons.push({
      code: "RAW_IP_HOST",
      severity: "high",
      title: "Direct IP address instead of domain name",
      detail: `Connecting directly to IP ${hostname} bypasses domain reputation and is common in phishing/malware.`,
      penalty: 50,
    });
  }

  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname).toLowerCase();
  } catch {
    decodedPath = pathname;
  }
  const downloadExt = isCodeViewerPath(parsed, registrable)
    ? undefined
    : DANGEROUS_DOWNLOAD_EXTS.find((ext) => pathname.endsWith(ext) || decodedPath.endsWith(ext));
  const hasExecutableDownload = !!downloadExt;
  if (downloadExt) {
    reasons.push({
      code: "DANGEROUS_DOWNLOAD",
      severity: "critical",
      title: `Direct executable/installer download (${downloadExt})`,
      detail: `Opening this link initiates a download of a ${downloadExt} file, which can execute code on your device.`,
      penalty: 60,
    });
  }

  const brandResult = detectBrandImpersonation(hostname, registrable, pathname, search, trusted);
  if (brandResult.kind === "subdomain_spoof" || brandResult.kind === "host_spoof" || brandResult.kind === "typosquat") {
    reasons.push({
      code: "BRAND_IMPERSONATION",
      severity: "critical",
      title: `Possible ${brandResult.brand?.toUpperCase()} brand impersonation`,
      detail: `"${hostname}" resembles or embeds "${brandResult.brand}" outside official ${brandResult.officialDomain} domains.`,
      penalty: 65,
    });
  } else if (brandResult.kind === "phishing_path") {
    reasons.push({
      code: "BRAND_PHISHING_PATH",
      severity: "high",
      title: `Suspicious ${brandResult.brand?.toUpperCase()} credential path`,
      detail: `Unverified domain "${registrable}" references "${brandResult.brand}" in a sensitive path.`,
      penalty: 48,
    });
  }

  if (isShortener) {
    reasons.push({
      code: "URL_SHORTENER",
      severity: "medium",
      title: "Shortened link hides real destination",
      detail: `${registrable} masks where this link leads. Verify the expanded target before opening.`,
      penalty: 26,
    });
  }

  const combinedInspect = `${hostname}${pathname}${search}`;
  const explicitPhishHits = !trusted ? EXPLICIT_PHISH_TERMS.filter((kw) => combinedInspect.includes(kw)) : [];
  const matchedKeywords = !trusted && !sameOrigin ? LURE_KEYWORDS.filter((kw) => combinedInspect.includes(kw)) : [];

  if (explicitPhishHits.length > 0) {
    reasons.push({
      code: "PHISHING_TERM_DETECTED",
      severity: "critical",
      title: "Explicit phishing / scam indicator in URL",
      detail: `URL contains high-risk threat terminology (${explicitPhishHits.slice(0, 3).join(", ")}).`,
      penalty: 58,
    });
  }

  const hasPrivateLanIpRisk = isPrivateIp && (source === "qr" || matchedKeywords.length > 0 || parsed.protocol === "http:");
  if (hasPrivateLanIpRisk) {
    reasons.push({
      code: "LOCAL_IP_PHISHING",
      severity: matchedKeywords.length > 0 ? "critical" : "high",
      title: "Private local network IP address in QR/link",
      detail: `Points to internal IP ${hostname}, which is frequently used in evil-twin / local phishing attacks.`,
      penalty: matchedKeywords.length > 0 ? 58 : 38,
    });
  }

  const hasInsecureHttp = parsed.protocol === "http:" && !isLoopback;
  const hasNonStandardPort = !!(parsed.port && parsed.port !== "80" && parsed.port !== "443" && !isLoopback);
  const embeddedRedirect = extractEmbeddedRedirectTarget(parsed);
  const hasEmbeddedRedirect = !!embeddedRedirect;

  if (isMultiTenant && !trusted && (matchedKeywords.length > 0 || brandResult.kind !== "none" || source === "qr")) {
    reasons.push({
      code: "MULTI_TENANT_HOSTING",
      severity: matchedKeywords.length > 0 || brandResult.kind !== "none" ? "high" : "medium",
      title: `Hosted on shared platform (${registrable})`,
      detail: `Anyone can publish pages on ${registrable}; attackers frequently abuse it to host phishing QRs.`,
      penalty: matchedKeywords.length > 0 ? 30 : 28,
    });
  }

  if (HIGH_ABUSE_TLDS.has(tld) && !trusted) {
    reasons.push({
      code: "HIGH_ABUSE_TLD",
      severity: "medium",
      title: `High-risk top-level domain (.${tld})`,
      detail: `Domains ending in .${tld} are disproportionately abused in phishing and scam QR campaigns.`,
      penalty: 24,
    });
  } else if (ELEVATED_RISK_TLDS.has(tld) && !trusted && (source === "qr" || matchedKeywords.length > 0)) {
    reasons.push({
      code: "ELEVATED_RISK_TLD",
      severity: "medium",
      title: `Elevated-risk top-level domain (.${tld})`,
      detail: `Unverified .${tld} domain requires verification before trusting.`,
      penalty: 16,
    });
  }

  if (matchedKeywords.length >= 2 && !trusted) {
    reasons.push({
      code: "PHISHING_KEYWORDS",
      severity: matchedKeywords.length >= 3 ? "critical" : "high",
      title: "Multiple credential/urgency lure terms on unverified host",
      detail: `Destination combines sensitive lure terms (${matchedKeywords.slice(0, 4).join(", ")}).`,
      penalty: matchedKeywords.length >= 3 ? 45 : 30,
    });
  } else if (matchedKeywords.length === 1 && !trusted && (source === "qr" || hasInsecureHttp || HIGH_ABUSE_TLDS.has(tld) || isMultiTenant)) {
    reasons.push({
      code: "PHISHING_KEYWORD_QR",
      severity: "medium",
      title: `Sensitive lure keyword ("${matchedKeywords[0]}") on unverified domain`,
      detail: `Unverified destination requests "${matchedKeywords[0]}" interaction.`,
      penalty: 25,
    });
  }

  if (hasInsecureHttp) {
    const sensitive = matchedKeywords.length > 0 || LURE_KEYWORDS.some((kw) => fullLower.includes(kw));
    reasons.push({
      code: "INSECURE_HTTP",
      severity: sensitive ? "high" : source === "qr" ? "medium" : "low",
      title: sensitive ? "Unencrypted HTTP on sensitive/login page" : "Unencrypted HTTP connection",
      detail: sensitive
        ? "This link transmits sensitive or login traffic without HTTPS encryption."
        : "Connection does not use HTTPS encryption; traffic can be intercepted.",
      penalty: sensitive ? 36 : source === "qr" ? 26 : 14,
    });
  }

  if (hasNonStandardPort && !trusted) {
    reasons.push({
      code: "NON_STANDARD_PORT",
      severity: "medium",
      title: `Non-standard network port (:${parsed.port})`,
      detail: "Legitimate websites rarely serve public links over non-standard ports.",
      penalty: 24,
    });
  }

  if (embeddedRedirect && depth < 1) {
    const subReasons = [];
    evaluateUrl(embeddedRedirect, undefined, sourcePageUrl, allowlistDomains, subReasons, source, onlineModel, depth + 1);
    if (subReasons.length > 0) {
      for (const sr of subReasons) {
        if (!reasons.some((r) => r.code === sr.code)) {
          reasons.push({ ...sr, title: `Embedded redirect: ${sr.title}` });
        }
      }
    } else if (!trusted) {
      reasons.push({
        code: "OPEN_REDIRECT_PARAM",
        severity: "medium",
        title: "External redirect parameter in URL",
        detail: `Passes another destination (${embeddedRedirect.slice(0, 60)}) inside query parameters.`,
        penalty: 20,
      });
    }
  }

  const mlAssessment = runMlClassifier(
    {
      url: parsed,
      rawUrl: targetUrl,
      registrable,
      isTrusted: trusted,
      isAllowlisted,
      isMultiTenant,
      isSameOriginNavigation: sameOrigin,
      isShortener,
      hasCredentialMasking,
      hasAnchorMismatch,
      hasHomographIdn: hasHomograph,
      hasRawPublicIp,
      hasPrivateLanIpRisk,
      hasExecutableDownload,
      brandResult,
      phishingKeywordCount: matchedKeywords.length,
      explicitPhishCount: explicitPhishHits.length,
      hasInsecureHttp,
      hasNonStandardPort,
      hasEmbeddedRedirect,
      source,
      seenFlaggedHit,
    },
    onlineModel
  );

  if (reasons.length === 0 && mlAssessment.scamProbability >= 25) {
    const top = mlAssessment.topSignals.find((s) => s.impact > 0);
    if (top) {
      reasons.push({
        code: "ML_RISK_ELEVATED",
        severity: mlAssessment.scamProbability >= 60 ? "high" : "medium",
        title: `ML Classifier flagged suspicious pattern (${mlAssessment.scamProbability}% risk)`,
        detail: `${top.label}. Review destination carefully before opening.`,
        penalty: Math.min(48, Math.round(mlAssessment.scamProbability * 0.6)),
      });
    }
  }

  const isCleanTrusted = trusted && parsed.protocol === "https:" && reasons.length === 0;
  return { hostname, isShortener, isTrusted: isCleanTrusted, mlAssessment };
}

function evaluatePaymentMl(payload, reasons, seenFlaggedHit, allowTrusted = false) {
  const pd = payload.paymentDetails || {};
  const signals = [];
  let logit = pd.verifiedQr && pd.isMerchant ? -1.75 : -0.9;

  if (pd.action === "collect") {
    logit += 4.2;
    signals.push({ feature: "upi_collect_request", label: "Collect request pulls funds on PIN entry", impact: 4.2 });
  } else if (pd.action === "mandate") {
    logit += 3.1;
    signals.push({ feature: "upi_mandate", label: "Recurring AutoPay mandate trigger", impact: 3.1 });
  }
  const hasCritical = reasons.some((r) => r.severity === "critical");
  if (hasCritical) {
    logit += 2.8;
    signals.push({ feature: "payment_lure_or_spoof", label: "Suspicious lure/support impersonation in payment QR", impact: 2.8 });
  }
  if (!pd.verifiedQr && pd.hasFixedAmount && pd.numericAmount >= 1000) {
    logit += 0.9;
    signals.push({ feature: "unsigned_fixed_amount", label: "Unsigned static QR with pre-filled amount", impact: 0.9 });
  }
  if (seenFlaggedHit && !allowTrusted) {
    const wasUnsafe = seenFlaggedHit.verdict === "dangerous" || seenFlaggedHit.userFeedback === "confirmed_scam";
    const w = wasUnsafe ? 4.4 : 2.6;
    logit += w;
    signals.push({
      feature: "exact_repeat_flagged_payment",
      label: `Exact repeat of previously flagged payment QR (seen ${seenFlaggedHit.totalCount || 1}x)`,
      impact: w,
    });
  }
  if (signals.length === 0) {
    signals.push({ feature: "payment_verify", label: `${pd.appName || "Payment"} QR destination verification`, impact: 0.35 });
  }

  const prob = sigmoid(logit);
  const scamProbability = Math.max(12, Math.min(99, Math.round(prob * 100)));
  const confidence = Math.max(64, Math.min(99, Math.round(52 + Math.abs(prob - 0.5) * 94)));
  return {
    modelVersion: MODEL_VERSION,
    scamProbability,
    confidence,
    trustedDomainMatch: false,
    sameOriginNavigation: false,
    featureSummary: seenFlaggedHit && !allowTrusted
      ? `Previously flagged payment QR (${pd.vpa || "UPI"}) seen ${seenFlaggedHit.totalCount || 1}x · ${scamProbability}% ML risk`
      : `${pd.appName || "Payment"} QR to ${pd.payeeName || "recipient"} · ${scamProbability}% ML risk`,
    topSignals: signals.slice(0, 4),
    activeFeatures: signals.map((s) => s.feature),
  };
}

function hashId(source, raw) {
  let h = 2166136261;
  const key = `${source}:${raw}`;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `ts_${source}_${(h >>> 0).toString(36)}`;
}

function analyzeScan(input, onlineModel = null) {
  const {
    source,
    rawContent,
    anchorText,
    resolvedUrl,
    redirectChain,
    sourcePageUrl,
    sourcePageTitle,
    allowlistDomains = [],
    threatFeedMatch,
  } = input;

  const payload = parsePayload(rawContent);
  const canonicalKeys = getCanonicalScanKeys(rawContent, resolvedUrl, payload);
  const seenFlaggedHit = lookupSeenTarget(onlineModel, canonicalKeys, false);
  const anySeen = lookupAnySeen(onlineModel, canonicalKeys);
  const reasons = [];
  let payloadPenalty = 0;

  if (payload.type === "dangerous_scheme") {
    reasons.push({
      code: "DANGEROUS_SCHEME",
      severity: "critical",
      title: "Blocked executable/script URI scheme",
      detail: `Contains a "${payload.fields.Scheme}" payload that can execute scripts or inject malicious content.`,
      penalty: 92,
    });
    payloadPenalty += 92;
  } else if (payload.type === "app_deeplink") {
    reasons.push({
      code: "APP_DEEPLINK",
      severity: "high",
      title: "External app deep-link trigger",
      detail: `Attempts to launch a native app handler (${payload.fields.Scheme}). Verify before opening.`,
      penalty: 40,
    });
    payloadPenalty += 40;
  } else if (payload.type === "otpauth") {
    reasons.push({
      code: "OTPAUTH_PROVISION",
      severity: "medium",
      title: "2FA Authenticator token provisioning",
      detail: "Confirm this 2FA QR came directly from your own account settings.",
      penalty: 32,
    });
    payloadPenalty += 32;
  } else if (payload.type === "wifi") {
    const sec = (payload.fields.Security || "").toLowerCase();
    const ssid = (payload.fields.SSID || "").toLowerCase();
    const evilTwinName = /(free|public|guest|airport|hotel|starbucks|cafe|wifi)/i.test(ssid);
    if (sec.includes("open") || sec.includes("wep")) {
      const p = evilTwinName ? 58 : 44;
      reasons.push({
        code: "WIFI_INSECURE",
        severity: evilTwinName ? "critical" : "high",
        title: "Unencrypted or weak Wi-Fi network",
        detail: `Joining "${payload.fields.SSID}" (${payload.fields.Security}) exposes traffic to eavesdropping.`,
        penalty: p,
      });
      payloadPenalty += p;
    } else {
      reasons.push({
        code: "WIFI_VERIFY",
        severity: "medium",
        title: "Automatic Wi-Fi join request",
        detail: `Verify that "${payload.fields.SSID}" is a network you trust before joining.`,
        penalty: 26,
      });
      payloadPenalty += 26;
    }
  } else if (payload.type === "payment") {
    const pd = payload.paymentDetails || {};
    const combinedPayText = `${pd.payeeName || ""} ${pd.vpa || ""} ${pd.note || ""}`.toLowerCase();
    const lurePay = /(kyc|refund|prize|winner|verify|urgent|tax|customs|fee|claim|cashback|airdrop|bonus|lottery|reward|otp|overdue|suspend)/i.test(
      combinedPayText
    );
    const spoofSupport = /(support|helpdesk|care|official|customer[\s_-]*care|service[\s_-]*desk|gpay[\s_-]*team|paytm[\s_-]*team|bank[\s_-]*team)/i.test(
      `${pd.payeeName || ""} ${pd.vpaUser || ""}`
    );

    if (pd.action === "collect") {
      reasons.push({
        code: "UPI_COLLECT_TRAP",
        severity: "critical",
        title: "UPI Collect Request — entering PIN SENDS money!",
        detail: `${pd.payeeName || pd.vpa || "Sender"} initiated a Collect Request. Approving it debits money from your account—never use it to receive funds.`,
        penalty: 84,
      });
      payloadPenalty += 84;
    } else if (pd.action === "mandate") {
      reasons.push({
        code: "UPI_MANDATE_AUTOPAY",
        severity: "critical",
        title: "Recurring UPI AutoPay Mandate request",
        detail: `Authorizes repeated future debits to "${pd.payeeName || pd.vpa}". Verify carefully before confirming.`,
        penalty: 72,
      });
      payloadPenalty += 72;
    }

    if (lurePay || spoofSupport) {
      const p = lurePay && spoofSupport ? 74 : 62;
      reasons.push({
        code: "PAYMENT_LURE",
        severity: "critical",
        title: spoofSupport ? "Fake support/refund UPI payee spoofing" : "Suspicious cashback/KYC payment lure",
        detail: `Recipient "${pd.payeeName || pd.vpa}" uses refund/KYC/support scam wording. Real companies never ask you to scan a QR and enter your UPI PIN to receive money.`,
        penalty: p,
      });
      payloadPenalty += p;
    } else if (pd.action !== "collect" && pd.action !== "mandate") {
      const p = pd.verifiedQr && pd.isMerchant
        ? 14
        : !pd.verifiedQr && pd.hasFixedAmount && pd.numericAmount >= 2000
        ? 34
        : 26;
      reasons.push({
        code: "PAYMENT_VERIFY",
        severity: pd.verifiedQr && pd.isMerchant ? "info" : "medium",
        title: pd.verifiedQr && pd.isMerchant
          ? `Signed ${pd.appName || "Payment"} Merchant — Confirm Payee`
          : `Verify ${pd.appName || "Payment"} recipient before paying`,
        detail: `Pays "${pd.payeeName || payload.fields["Payee ID"] || payload.fields.Address || "payee"}" (${pd.vpa || ""}) · ${pd.amount || "Open amount"}.`,
        penalty: p,
      });
      payloadPenalty += p;
    }
  } else if (payload.type === "sms" || payload.type === "phone") {
    const msg = (payload.fields.Message || "").toLowerCase();
    const hasLure = Boolean(payload.url) || /(otp|code|bank|pin|verify|confirm|password)/i.test(msg);
    const p = hasLure ? 58 : 32;
    reasons.push({
      code: "TELECOM_TRIGGER",
      severity: hasLure ? "critical" : "medium",
      title: hasLure ? "Suspicious SMS / call trigger with lure content" : "Automatic SMS / call trigger",
      detail: "Confirm the phone number and message before sending to avoid premium-rate or OTP scams.",
      penalty: p,
    });
    payloadPenalty += p;
  } else if (payload.type === "email") {
    reasons.push({
      code: "EMAIL_TRIGGER",
      severity: "info",
      title: "Pre-filled email action",
      detail: `Opens your email client addressed to ${payload.fields.To || "recipient"}.`,
      penalty: 10,
    });
    payloadPenalty += 10;
  }

  if (payload.defanged) {
    reasons.push({
      code: "DEFANGED_URL",
      severity: "high",
      title: "Obfuscated 'hxxp' scheme detected",
      detail: "URL uses 'hxxp' notation often seen in threat reports or obfuscated links.",
      penalty: 34,
    });
    payloadPenalty += 34;
  }

  const displayTarget = resolvedUrl || payload.url;
  let cleanTrusted = false;
  let mlAssessment;

  if (payload.url) {
    const lowerUrl = payload.url.trim().toLowerCase();
    if (/^(javascript|data|vbscript|file|blob):/.test(lowerUrl)) {
      reasons.push({
        code: "DANGEROUS_EMBEDDED_SCHEME",
        severity: "critical",
        title: "Dangerous script/executable URI embedded in payload",
        detail: `Embedded URL uses unsafe scheme "${lowerUrl.split(":")[0]}:".`,
        penalty: 90,
      });
      payloadPenalty += 90;
    } else {
      const res = evaluateUrl(
        payload.url,
        anchorText,
        sourcePageUrl,
        allowlistDomains,
        reasons,
        source,
        onlineModel
      );
      cleanTrusted = res.isTrusted;
      mlAssessment = res.mlAssessment;
    }
  } else if (payload.type === "payment") {
    mlAssessment = evaluatePaymentMl(payload, reasons, seenFlaggedHit, false);
  }

  if (resolvedUrl && payload.url && resolvedUrl !== payload.url) {
    const destReasons = [];
    const destRes = evaluateUrl(
      resolvedUrl,
      anchorText,
      sourcePageUrl,
      allowlistDomains,
      destReasons,
      source,
      onlineModel
    );
    for (const dr of destReasons) {
      if (!reasons.some((r) => r.code === dr.code)) {
        reasons.push({ ...dr, title: `Final destination: ${dr.title}` });
      }
    }
    if (
      destRes.mlAssessment &&
      (!mlAssessment || destRes.mlAssessment.scamProbability > mlAssessment.scamProbability)
    ) {
      mlAssessment = destRes.mlAssessment;
    }
    if (destReasons.length === 0 && destRes.isTrusted) {
      const shortIdx = reasons.findIndex((r) => r.code === "URL_SHORTENER");
      if (shortIdx !== -1) {
        reasons[shortIdx] = {
          ...reasons[shortIdx],
          severity: "info",
          title: "Shortened link resolved to trusted domain",
          detail: `Expanded safely to ${destRes.hostname}.`,
          penalty: 6,
        };
      }
      if (destRes.mlAssessment) mlAssessment = destRes.mlAssessment;
      cleanTrusted = true;
    }
  }

  if (threatFeedMatch) {
    reasons.unshift({
      code: "THREAT_FEED_HIT",
      severity: "critical",
      title: `Flagged by ${threatFeedMatch.provider}`,
      detail: `Confirmed ${threatFeedMatch.threatType} threat in live security intelligence feed.`,
      penalty: 95,
    });
    if (mlAssessment) {
      mlAssessment = {
        ...mlAssessment,
        scamProbability: 99,
        confidence: 99,
        featureSummary: `Confirmed malware/phishing threat via ${threatFeedMatch.provider}`,
      };
    }
  }

  // Exact Repeat Flagging directly inside analyzeScan when ML model knows this exact item was flagged before
  let exactRepeatPreMatch;
  if (seenFlaggedHit && (!cleanTrusted || seenFlaggedHit.userFeedback === "confirmed_scam") && seenFlaggedHit.userFeedback !== "false_positive") {
    const prevWasUnsafe = seenFlaggedHit.verdict === "dangerous" || seenFlaggedHit.userFeedback === "confirmed_scam";
    const priorVerdictWord = prevWasUnsafe ? "Unsafe" : "Suspicious";
    const seenCount = seenFlaggedHit.totalCount || 1;
    const pen = prevWasUnsafe ? 72 : 42;
    exactRepeatPreMatch = {
      matched: true,
      exactMatch: true,
      similarity: 100,
      matchedPatternId: seenFlaggedHit.id || hashId(source, rawContent),
      matchedArchetype: seenFlaggedHit.payloadType === "payment" ? "Previously Flagged Payment QR" : "Previously Flagged Destination",
      previousVerdict: seenFlaggedHit.verdict,
      previousEncounters: seenCount,
      lastSeenAt: seenFlaggedHit.lastSeenAt,
      sampleTarget: seenFlaggedHit.target || displayTarget || payload.summary,
      userConfirmed: seenFlaggedHit.userFeedback === "confirmed_scam",
      riskPenalty: pen,
      explanation: `This exact ${source === "qr" ? "QR code" : "link"} was already scanned before (${seenCount}×) and marked ${priorVerdictWord}. Automatically flagged again by TabScan ML.`,
    };
    if (!reasons.some((r) => r.code === "REPEAT_EXACT_MATCH")) {
      reasons.unshift({
        code: "REPEAT_EXACT_MATCH",
        severity: prevWasUnsafe ? "critical" : "high",
        title: `Previously Flagged ${source === "qr" ? "QR Code" : "Link"} Seen Again (${seenCount}×)`,
        detail: exactRepeatPreMatch.explanation,
        penalty: pen,
      });
    }
    if (!mlAssessment) {
      mlAssessment = {
        modelVersion: MODEL_VERSION,
        scamProbability: prevWasUnsafe ? 92 : 68,
        confidence: 95,
        trustedDomainMatch: false,
        sameOriginNavigation: false,
        featureSummary: `Exact repeat of previously flagged ${priorVerdictWord.toLowerCase()} item (${seenCount}× before)`,
        topSignals: [
          {
            feature: "exact_repeat_flagged_target",
            label: exactRepeatPreMatch.explanation,
            impact: prevWasUnsafe ? 4.8 : 2.95,
          },
        ],
        activeFeatures: ["exact_repeat_flagged_target"],
      };
    } else {
      const floorProb = prevWasUnsafe ? 88 : 66;
      if (mlAssessment.scamProbability < floorProb) {
        mlAssessment = { ...mlAssessment, scamProbability: floorProb };
      }
    }
  }

  const maxRulePenalty = reasons.reduce((acc, r) => Math.max(acc, r.penalty || 0), 0);
  const sumRulePenalties = reasons.reduce((acc, r) => acc + (r.penalty || 0), 0);
  let score;
  if (mlAssessment) {
    const mlScore = 100 - mlAssessment.scamProbability;
    const ruleScore = Math.max(0, 100 - Math.round(maxRulePenalty * 0.85 + Math.max(0, sumRulePenalties - maxRulePenalty) * 0.45));
    const extraPayloadPenalty = payload.type === "payment" ? 0 : payloadPenalty;
    score = Math.max(0, Math.min(100, Math.min(mlScore, ruleScore) - extraPayloadPenalty - (threatFeedMatch ? 95 : 0)));
  } else {
    score = Math.max(0, Math.min(100, 100 - sumRulePenalties));
  }

  if (exactRepeatPreMatch) {
    const floorCap =
      seenFlaggedHit.verdict === "dangerous" || seenFlaggedHit.userFeedback === "confirmed_scam" ? 22 : 58;
    score = Math.min(score, floorCap);
  }

  const hasCritical = reasons.some((r) => r.severity === "critical");
  const verdict =
    hasCritical || score < 45
      ? "dangerous"
      : score < 76 || Boolean(exactRepeatPreMatch)
      ? "caution"
      : "safe";

  if (reasons.length === 0) {
    reasons.push({
      code: "CLEAN_VERIFIED",
      severity: "info",
      title: cleanTrusted
        ? "Verified HTTPS domain & clean ML profile"
        : payload.type === "url"
        ? "HTTPS link passed ML & structure checks"
        : "Benign payload with no executable threats",
      detail: mlAssessment
        ? `${mlAssessment.modelVersion}: ${mlAssessment.featureSummary}.`
        : payload.type === "url"
        ? "Passed scheme, homograph, impersonation, and download safety checks."
        : "Decoded content is informational and does not trigger unsafe actions.",
      penalty: 0,
    });
  }

  const headline = exactRepeatPreMatch
    ? verdict === "dangerous"
      ? `Previously Flagged Unsafe ${source === "qr" ? "QR" : "Link"} Seen Again`
      : `Previously Flagged Suspicious ${source === "qr" ? "QR" : "Link"} Seen Again`
    : verdict === "dangerous"
    ? source === "qr"
      ? "Dangerous QR Code Detected"
      : "Dangerous Link Detected"
    : verdict === "caution"
    ? payload.type === "payment"
      ? `${payload.paymentDetails?.appName || "Payment"}${/\bqr$/i.test(payload.paymentDetails?.appName || "") ? "" : " QR"} — Verify Recipient`
      : source === "qr"
      ? "Proceed with Caution — Review QR Payload"
      : "Suspicious or Masked Link"
    : payload.type === "payment"
    ? `${payload.paymentDetails?.appName || "Payment"}${/qr$/i.test(payload.paymentDetails?.appName || "") ? "" : " QR"} — Recipient Verified`
    : source === "qr"
    ? "Safe QR Code"
    : "Safe to Click";

  const recommendation = exactRepeatPreMatch
    ? "TabScan's ML model recognized this exact QR code or link from an earlier suspicious/unsafe scan."
    : verdict === "dangerous"
    ? "Do not trust or authorize this destination. High-risk phishing, spoofing, or malware indicators were found."
    : verdict === "caution"
    ? payload.type === "payment"
      ? "Check the decoded recipient name, UPI ID, and amount above before entering any PIN."
      : "Verify the decoded destination and details above before opening."
    : `No malicious indicators found. Passed ${MODEL_VERSION} and transport checks.`;

  return {
    id: hashId(source, rawContent),
    canonicalKey: canonicalKeys[0],
    canonicalKeys,
    seenBeforeCount: anySeen ? anySeen.totalCount || 1 : 0,
    source,
    rawContent,
    displayTarget: displayTarget || payload.summary,
    resolvedUrl,
    redirectChain,
    payload,
    verdict,
    score,
    headline,
    recommendation,
    reasons,
    repeatScamMatch: exactRepeatPreMatch,
    sourcePageUrl,
    sourcePageTitle,
    anchorText,
    timestamp: Date.now(),
    threatFeedMatch,
    mlAssessment,
  };
}

function applyThreatHit(analysis, threatFeedMatch, allowlistDomains = [], onlineModel = null) {
  return analyzeScan(
    {
      source: analysis.source,
      rawContent: analysis.rawContent,
      anchorText: analysis.anchorText,
      resolvedUrl: analysis.resolvedUrl,
      redirectChain: analysis.redirectChain,
      sourcePageUrl: analysis.sourcePageUrl,
      sourcePageTitle: analysis.sourcePageTitle,
      allowlistDomains,
      threatFeedMatch,
    },
    onlineModel
  );
}

function isKnownShortener(urlStr) {
  try {
    const h = new URL(urlStr).hostname.toLowerCase();
    return URL_SHORTENERS.has(h) || URL_SHORTENERS.has(getRegistrableDomain(h));
  } catch {
    return false;
  }
}

// =========================================================================
// Continuous Looping Feedback + Exact Repeat Memory + Online Adaptive ML
// =========================================================================

const BRAND_MATCH_LIST = [
  "paypal", "google", "apple", "icloud", "microsoft", "office365", "amazon",
  "netflix", "chase", "wellsfargo", "bankofamerica", "citibank", "hdfc",
  "icici", "sbi", "paytm", "phonepe", "gpay", "upi", "coinbase", "binance",
  "metamask", "phantom", "ledger", "instagram", "whatsapp", "telegram",
  "facebook", "linkedin", "discord", "dhl", "fedex", "usps", "irs", "github",
  "openai", "chatgpt", "adobe", "docusign", "stripe", "steam", "roblox",
];

function templatize(str) {
  return str.toLowerCase().replace(/[0-9a-f]{16,}/g, "{hex}").replace(/\d+/g, "#");
}

function toTrigrams(str) {
  const clean = str
    .toLowerCase()
    .replace(/https?:\/\//g, "")
    .replace(/[^a-z0-9./?=&_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length < 3) return clean ? [clean] : [];
  const set = new Set();
  for (let i = 0; i <= clean.length - 3 && set.size < 80; i++) {
    set.add(clean.slice(i, i + 3));
  }
  return Array.from(set);
}

function jaccard(a, b) {
  if (a.length === 0 && b.length === 0) return 0;
  const setA = new Set(a);
  const setB = new Set(b);
  let inter = 0;
  for (const x of setA) if (setB.has(x)) inter++;
  const union = setA.size + setB.size - inter;
  return union === 0 ? 0 : inter / union;
}

function extractBrandTarget(text) {
  const tokens = normalizeHomoglyphs(text.replace(/@/g, "a"))
    .split(/[^a-z]+/)
    .filter(Boolean);
  for (const b of BRAND_MATCH_LIST) {
    if (tokens.includes(b)) return b;
  }
  return undefined;
}

function classifyArchetype(analysis) {
  const codes = new Set(analysis.reasons.map((r) => r.code));
  if (codes.has("DANGEROUS_SCHEME") || codes.has("DANGEROUS_EMBEDDED_SCHEME")) return "Script / Scheme Injection";
  if (codes.has("THREAT_FEED_HIT") || codes.has("DANGEROUS_DOWNLOAD")) return "Malware Delivery QR/Link";
  if (analysis.payload.type === "payment") return "Payment / UPI Fraud Pattern";
  if (analysis.payload.type === "wifi") return "Rogue Wi-Fi Evil Twin";
  if (codes.has("BRAND_IMPERSONATION") || codes.has("HOMOGRAPH_IDN")) return "Brand Lookalike Phishing";
  if (codes.has("ANCHOR_MISMATCH") || codes.has("CREDENTIAL_MASKING")) return "Deceptive Link Masking";
  if (codes.has("URL_SHORTENER")) return "Shortener Redirect Trap";
  if (codes.has("PHISHING_TERM_DETECTED") || codes.has("PHISHING_KEYWORDS") || codes.has("HIGH_ABUSE_TLD")) {
    return "Credential Harvesting Lure";
  }
  return `${analysis.payload.label} Scam Pattern`;
}

function extractPattern(analysis, feedbackState = "auto_observed") {
  const target = analysis.resolvedUrl || analysis.payload.url || analysis.rawContent;
  const canonicalKeys =
    analysis.canonicalKeys || getCanonicalScanKeys(analysis.rawContent, analysis.resolvedUrl, analysis.payload);
  let hostTemplate = "";
  let pathTemplate = "";
  let queryKeys = [];
  let tld;
  if (analysis.payload.type === "payment" && !/^https?:\/\//i.test(target)) {
    hostTemplate = templatize(analysis.payload.paymentDetails?.vpa || analysis.payload.paymentDetails?.payeeName || "payment");
    const appSlug = (analysis.payload.paymentDetails?.appName || "upi").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    pathTemplate = `${appSlug}/${analysis.payload.paymentDetails?.action || "pay"}`;
    queryKeys = Object.keys(analysis.payload.fields || {}).map((k) => k.toLowerCase()).sort();
    if (analysis.payload.paymentDetails?.handle) tld = `@${analysis.payload.paymentDetails.handle}`;
  } else {
    try {
      const u = new URL(target);
      hostTemplate = templatize(u.hostname);
      pathTemplate =
        "/" +
        u.pathname
          .split("/")
          .filter(Boolean)
          .map((seg) =>
            /^\d+$/.test(seg) || /^[0-9a-f-]{8,}$/i.test(seg) || seg.length > 24
              ? "{id}"
              : templatize(seg)
          )
          .join("/");
      queryKeys = Array.from(new Set(Array.from(u.searchParams.keys()).map((k) => k.toLowerCase()))).sort();
      const parts = u.hostname.toLowerCase().split(".");
      if (parts.length >= 2) tld = `.${parts[parts.length - 1]}`;
    } catch {
      hostTemplate = templatize(analysis.payload.paymentDetails?.vpa || analysis.payload.type);
      pathTemplate = templatize(target.slice(0, 80));
      queryKeys = Object.keys(analysis.payload.fields).map((k) => k.toLowerCase()).sort();
    }
  }

  const brandText = `${target} ${analysis.anchorText || ""} ${analysis.payload.summary}`;
  const brandTarget = extractBrandTarget(brandText);
  const ruleCodes = Array.from(
    new Set(
      analysis.reasons
        .filter((r) => r.code !== "REPEAT_SCAM_PATTERN" && r.code !== "REPEAT_EXACT_MATCH" && r.penalty > 0)
        .map((r) => r.code)
    )
  ).sort();

  const fingerprintStr = `${hostTemplate}${pathTemplate}?${queryKeys.join("&")} ${brandTarget || ""} ${analysis.payload.type}`;
  const trigrams = toTrigrams(fingerprintStr);
  const now = analysis.timestamp || Date.now();
  const weight =
    feedbackState === "confirmed_scam"
      ? 1.5
      : feedbackState === "false_positive"
      ? 0
      : analysis.verdict === "dangerous"
      ? 1.05
      : 0.75;

  return {
    id: analysis.id,
    canonicalKey: canonicalKeys[0],
    canonicalKeys,
    source: analysis.source,
    payloadType: analysis.payload.type,
    lureArchetype: classifyArchetype(analysis),
    hostTemplate,
    pathTemplate,
    queryKeys,
    brandTarget,
    tld,
    ruleCodes,
    trigrams,
    verdict: analysis.verdict === "dangerous" ? "dangerous" : "caution",
    feedbackState,
    weight,
    encounters: 1,
    firstSeenAt: now,
    lastSeenAt: now,
    sampleTarget: analysis.displayTarget || target.slice(0, 96),
  };
}

function computeSimilarity(a, b) {
  if (a.payloadType !== b.payloadType && (!a.brandTarget || a.brandTarget !== b.brandTarget)) {
    return 0;
  }
  if (a.payloadType === "payment" && b.payloadType === "payment") {
    const scamCodes = new Set(["UPI_COLLECT_TRAP", "UPI_MANDATE_AUTOPAY", "PAYMENT_LURE", "DANGEROUS_EMBEDDED_SCHEME"]);
    const aHasScam = a.ruleCodes.some((c) => scamCodes.has(c));
    const bHasScam = b.ruleCodes.some((c) => scamCodes.has(c));
    const sameVpa = Boolean(a.hostTemplate && a.hostTemplate === b.hostTemplate);
    if (!sameVpa && !(aHasScam && bHasScam) && !(b.feedbackState === "confirmed_scam" && a.brandTarget && a.brandTarget === b.brandTarget)) {
      return 0;
    }
  }
  const aIsGenericShortener = URL_SHORTENERS.has((a.hostTemplate || "").replace(/^www\./, ""));
  const bIsGenericShortener = URL_SHORTENERS.has((b.hostTemplate || "").replace(/^www\./, ""));
  if (aIsGenericShortener && bIsGenericShortener && b.feedbackState !== "confirmed_scam") {
    return 0;
  }

  let tri = jaccard(a.trigrams, b.trigrams);
  const aIsMultiTenant = isMultiTenantHost(a.hostTemplate || "");
  const bIsMultiTenant = isMultiTenantHost(b.hostTemplate || "");
  if (aIsMultiTenant && bIsMultiTenant && a.hostTemplate !== b.hostTemplate) {
    tri *= 0.45;
  }
  const rules = jaccard(a.ruleCodes, b.ruleCodes);
  const qJac =
    a.queryKeys.length || b.queryKeys.length
      ? jaccard(a.queryKeys, b.queryKeys)
      : 0.4;
  const hostSim = a.hostTemplate === b.hostTemplate && !aIsGenericShortener ? 1 : 0;
  const pathSim = a.pathTemplate === b.pathTemplate ? 1 : 0;

  let weightSum = 0;
  let scoreAcc = 0;
  scoreAcc += 0.44 * tri; weightSum += 0.44;
  scoreAcc += 0.24 * rules; weightSum += 0.24;
  scoreAcc += 0.14 * qJac; weightSum += 0.14;
  scoreAcc += 0.18 * (0.65 * hostSim + 0.35 * pathSim); weightSum += 0.18;

  let pct = (scoreAcc / weightSum) * 100;
  if (a.brandTarget && b.brandTarget && a.brandTarget === b.brandTarget && (a.ruleCodes.length > 0 || b.feedbackState === "confirmed_scam")) {
    pct += 10;
  }
  if (a.lureArchetype === b.lureArchetype && a.payloadType === b.payloadType && (a.ruleCodes.length > 0 || b.feedbackState === "confirmed_scam")) {
    pct += 8;
  }
  if (b.feedbackState === "confirmed_scam") {
    pct *= 1.08;
  }
  return Math.min(99, Math.round(pct));
}

const SIM_THRESHOLD_RISKY = 62;
const SIM_THRESHOLD_SAFE = 72;
const MAX_PATTERNS = 600;
const MAX_SEEN_TARGETS = 2000;

function sanitizePatterns(patterns, allowlistDomains = []) {
  return patterns.filter((p) => {
    if (p.feedbackState !== "auto_observed" || p.payloadType !== "url") return true;
    return !(p.hostTemplate && !p.hostTemplate.includes("#") && isTrustedHost(p.hostTemplate, allowlistDomains));
  });
}

function createEmptyOnlineModel() {
  return {
    version: MODEL_VERSION,
    totalObserved: 0,
    safeObserved: 0,
    riskyObserved: 0,
    feedbackUpdates: 0,
    lastLearnedAt: 0,
    domainPriors: {},
    featureDeltas: {},
    seenTargets: {},
  };
}

function seedSeenTargetsFromHistory(model, history = []) {
  const next = {
    ...createEmptyOnlineModel(),
    ...(model || {}),
    domainPriors: { ...(model?.domainPriors || {}) },
    featureDeltas: { ...(model?.featureDeltas || {}) },
    seenTargets: { ...(model?.seenTargets || {}) },
  };
  if (!Array.isArray(history) || history.length === 0) return next;
  let added = 0;
  for (const item of history) {
    if (!item || !item.rawContent) continue;
    const keys = item.canonicalKeys || getCanonicalScanKeys(item.rawContent, item.resolvedUrl, item.payload);
    const k = keys[0];
    if (!k || next.seenTargets[k]) continue;
    next.seenTargets[k] = {
      id: item.id,
      key: k,
      target: String(item.displayTarget || item.rawContent).slice(0, 160),
      source: item.source || "link",
      lastSource: item.source || "link",
      payloadType: item.payload?.type || "url",
      verdict: item.verdict || "safe",
      score: typeof item.score === "number" ? item.score : 50,
      flaggedCount: item.verdict && item.verdict !== "safe" ? Math.max(1, item.scanCount || 1) : 0,
      totalCount: item.scanCount || 1,
      firstSeenAt: item.timestamp || Date.now(),
      lastSeenAt: item.lastSeenAt || item.timestamp || Date.now(),
      userFeedback: item.userFeedback || null,
    };
    added++;
    if (added >= MAX_SEEN_TARGETS) break;
  }
  return next;
}

function updateOnlineModel(model, analysis, explicitLabel = null) {
  const next = {
    ...createEmptyOnlineModel(),
    ...(model || {}),
    domainPriors: { ...(model?.domainPriors || {}) },
    featureDeltas: { ...(model?.featureDeltas || {}) },
    seenTargets: { ...(model?.seenTargets || {}) },
  };

  const now = Date.now();
  next.totalObserved += 1;
  next.lastLearnedAt = now;

  let targetY = null;
  let lr = 0.04;
  if (explicitLabel === "confirmed_scam") {
    targetY = 1;
    lr = 0.28;
    next.feedbackUpdates += 1;
    next.riskyObserved += 1;
  } else if (explicitLabel === "false_positive") {
    targetY = 0;
    lr = 0.28;
    next.feedbackUpdates += 1;
    next.safeObserved += 1;
  } else if (analysis.verdict === "dangerous") {
    targetY = 1;
    lr = 0.06;
    next.riskyObserved += 1;
  } else if (analysis.verdict === "caution") {
    targetY = 0.72;
    lr = 0.03;
    next.riskyObserved += 1;
  } else {
    targetY = 0;
    lr = 0.03;
    next.safeObserved += 1;
  }

  // Update exact target memory for immediate repeat recognition
  const keys =
    analysis.canonicalKeys || getCanonicalScanKeys(analysis.rawContent, analysis.resolvedUrl, analysis.payload);
  const storeKeys = keys.filter((k) => !k.startsWith("upi_vpa:")).slice(0, 3);
  if (analysis.payload?.type === "payment" && analysis.payload.paymentDetails?.vpa) {
    const vpaKey = `upi_vpa:${String(analysis.payload.paymentDetails.vpa).toLowerCase()}`;
    if (!storeKeys.includes(vpaKey) && (analysis.verdict !== "safe" || explicitLabel === "false_positive")) {
      storeKeys.push(vpaKey);
    }
  }
  const isRisky = explicitLabel === "confirmed_scam" || (explicitLabel !== "false_positive" && analysis.verdict !== "safe");
  for (const k of storeKeys) {
    const prev = next.seenTargets[k];
    if (explicitLabel === "false_positive") {
      next.seenTargets[k] = {
        id: analysis.id,
        key: k,
        target: String(analysis.displayTarget || analysis.rawContent).slice(0, 160),
        source: prev?.source || analysis.source,
        lastSource: analysis.source,
        payloadType: analysis.payload?.type || "url",
        verdict: "safe",
        score: Math.max(analysis.score || 94, 94),
        flaggedCount: 0,
        totalCount: (prev?.totalCount || 0) + 1,
        firstSeenAt: prev?.firstSeenAt || now,
        lastSeenAt: now,
        userFeedback: "false_positive",
      };
    } else {
      const stickyVerdict =
        prev?.userFeedback === "confirmed_scam" || analysis.verdict === "dangerous" || prev?.verdict === "dangerous"
          ? "dangerous"
          : analysis.verdict === "caution" || prev?.verdict === "caution"
          ? "caution"
          : "safe";
      next.seenTargets[k] = {
        id: analysis.id,
        key: k,
        target: String(analysis.displayTarget || analysis.rawContent).slice(0, 160),
        source: prev?.source || analysis.source,
        lastSource: analysis.source,
        payloadType: analysis.payload?.type || "url",
        verdict: stickyVerdict,
        score: Math.min(prev?.score ?? 100, analysis.score ?? 50),
        flaggedCount: (prev?.flaggedCount || 0) + (isRisky ? 1 : 0),
        totalCount: (prev?.totalCount || 0) + 1,
        firstSeenAt: prev?.firstSeenAt || now,
        lastSeenAt: now,
        userFeedback: explicitLabel || prev?.userFeedback || null,
      };
    }
  }

  // Prune seenTargets if above MAX_SEEN_TARGETS (evict oldest entries first)
  const seenKeys = Object.keys(next.seenTargets);
  if (seenKeys.length > MAX_SEEN_TARGETS) {
    seenKeys
      .sort((a, b) => (next.seenTargets[a]?.lastSeenAt || 0) - (next.seenTargets[b]?.lastSeenAt || 0))
      .slice(0, seenKeys.length - MAX_SEEN_TARGETS)
      .forEach((k) => {
        delete next.seenTargets[k];
      });
  }

  const targetUrl = analysis.resolvedUrl || analysis.payload?.url;
  if (targetUrl && /^https?:\/\//i.test(targetUrl)) {
    try {
      const host = new URL(targetUrl).hostname.toLowerCase();
      const reg = getRegistrableDomain(host);
      const key = isMultiTenantHost(host) ? host : reg;
      if (!isTrustedHost(host)) {
        const cur = next.domainPriors[key] || 0;
        const delta = targetY >= 0.7 ? lr * 1.4 : -lr * 0.45;
        const updated = Math.max(-0.85, Math.min(2.8, Number((cur * 0.98 + delta).toFixed(4))));
        if (Math.abs(updated) >= 0.01) {
          next.domainPriors[key] = updated;
        }
        const keysDom = Object.keys(next.domainPriors);
        if (keysDom.length > 1500) {
          delete next.domainPriors[keysDom[0]];
        }
      }
    } catch {
      // ignore invalid URL
    }
  }

  if (analysis.mlAssessment && targetY !== null) {
    const pred = (analysis.mlAssessment.scamProbability || 50) / 100;
    const err = targetY - pred;
    const tunable = new Set([
      "high_abuse_tld",
      "elevated_tld",
      "phishing_keywords",
      "url_shortener",
      "insecure_http",
      "high_entropy_dga",
      "deep_subdomains",
      "non_standard_port",
      "open_redirect_param",
      "multi_tenant_host",
      "qr_hidden_target",
    ]);
    for (const feat of analysis.mlAssessment.activeFeatures || []) {
      if (!tunable.has(feat)) continue;
      const cur = next.featureDeltas[feat] || 0;
      const updated = Math.max(-1.2, Math.min(1.8, Number((cur * 0.995 + lr * err).toFixed(4))));
      next.featureDeltas[feat] = updated;
    }
  }

  return next;
}

function applyLoopingFeedback(analysis, patterns, allowlistDomains = [], onlineModel = null) {
  const cleanPatterns = sanitizePatterns(patterns, allowlistDomains);
  const pat = extractPattern(analysis);
  const keys =
    analysis.canonicalKeys || getCanonicalScanKeys(analysis.rawContent, analysis.resolvedUrl, analysis.payload);

  let trusted = !!analysis.mlAssessment?.trustedDomainMatch;
  if (!trusted && analysis.payload.url) {
    try {
      const h = new URL(analysis.resolvedUrl || analysis.payload.url).hostname;
      trusted = isTrustedHost(h, allowlistDomains);
    } catch {
      trusted = false;
    }
  }

  // Check if user previously marked this exact destination safe ("false_positive")
  const fpHit =
    !analysis.threatFeedMatch &&
    cleanPatterns.find(
      (p) =>
        p.feedbackState === "false_positive" &&
        (p.id === pat.id ||
          (p.canonicalKey && keys.includes(p.canonicalKey)) ||
          (p.payloadType === pat.payloadType &&
            p.hostTemplate === pat.hostTemplate &&
            (p.payloadType === "url" || p.pathTemplate === pat.pathTemplate)))
    );
  const seenFp = lookupAnySeen(onlineModel, keys);
  if (!analysis.threatFeedMatch && (fpHit || seenFp?.userFeedback === "false_positive")) {
    const safeAnalysis = {
      ...analysis,
      verdict: "safe",
      score: Math.max(analysis.score, 92),
      headline: "Trusted by your TabScan feedback",
      recommendation:
        "You previously marked this destination as safe. Logged silently in your local history.",
      userFeedback: "false_positive",
      repeatScamMatch: undefined,
    };
    const nextModel = updateOnlineModel(onlineModel, safeAnalysis);
    return { analysis: safeAnalysis, updatedPatterns: cleanPatterns, updatedModel: nextModel };
  }

  // Exact pattern match check BEFORE skipping confirmed safe or checking fuzzy matches!
  const candidates = cleanPatterns.filter(
    (p) => p.feedbackState !== "false_positive" && (p.weight > 0 || p.feedbackState === "confirmed_scam" || p.verdict === "dangerous" || p.verdict === "caution")
  );
  const exactPatMatch = candidates.find(
    (c) =>
      c.id === pat.id ||
      (c.canonicalKey && keys.includes(c.canonicalKey)) ||
      (Array.isArray(c.canonicalKeys) && c.canonicalKeys.some((ck) => keys.includes(ck)))
  );
  const seenFlaggedHit = lookupSeenTarget(onlineModel, keys, false);

  if (
    trusted &&
    analysis.verdict === "safe" &&
    !analysis.threatFeedMatch &&
    !exactPatMatch &&
    !seenFlaggedHit
  ) {
    const nextModel = updateOnlineModel(onlineModel, analysis);
    return { analysis, updatedPatterns: cleanPatterns, updatedModel: nextModel };
  }

  let updatedAnalysis = analysis;
  const updatedPatterns = [...cleanPatterns];

  if (exactPatMatch || seenFlaggedHit) {
    const prevEncounters = Math.max(
      exactPatMatch?.encounters || 0,
      seenFlaggedHit?.flaggedCount || 0,
      seenFlaggedHit?.totalCount || 0,
      1
    );
    const prevWasUnsafe =
      exactPatMatch?.feedbackState === "confirmed_scam" ||
      exactPatMatch?.verdict === "dangerous" ||
      seenFlaggedHit?.userFeedback === "confirmed_scam" ||
      seenFlaggedHit?.verdict === "dangerous";
    const escalatedVerdict =
      prevWasUnsafe || analysis.verdict === "dangerous" || prevEncounters >= 2 ? "dangerous" : "caution";
    const penalty = escalatedVerdict === "dangerous" ? 72 : 42;
    const cappedScore = escalatedVerdict === "dangerous" ? Math.min(analysis.score, 22) : Math.min(analysis.score, 56);
    const archetype = exactPatMatch?.lureArchetype || pat.lureArchetype;
    const sample = exactPatMatch?.sampleTarget || seenFlaggedHit?.target || pat.sampleTarget;
    const lastSeenAt = Math.max(exactPatMatch?.lastSeenAt || 0, seenFlaggedHit?.lastSeenAt || 0) || Date.now();

    const repeatMatch = {
      matched: true,
      exactMatch: true,
      similarity: 100,
      matchedPatternId: exactPatMatch?.id || pat.id,
      matchedArchetype: archetype,
      previousVerdict: prevWasUnsafe ? "dangerous" : "caution",
      previousEncounters: prevEncounters,
      lastSeenAt,
      sampleTarget: sample,
      userConfirmed: exactPatMatch?.feedbackState === "confirmed_scam" || seenFlaggedHit?.userFeedback === "confirmed_scam",
      riskPenalty: penalty,
      explanation: `Exact repeat! This ${analysis.source === "qr" ? "QR code" : "link"} (${sample}) was already scanned before as ${
        prevWasUnsafe ? "Unsafe" : "Suspicious"
      } (${prevEncounters}× prior) and was automatically flagged.`,
    };

    const filteredReasons = analysis.reasons.filter((r) => r.code !== "REPEAT_EXACT_MATCH" && r.code !== "REPEAT_SCAM_PATTERN");
    const nextMl = analysis.mlAssessment
      ? {
          ...analysis.mlAssessment,
          scamProbability: Math.max(
            analysis.mlAssessment.scamProbability,
            escalatedVerdict === "dangerous" ? 88 : 66
          ),
          confidence: Math.max(analysis.mlAssessment.confidence || 90, 95),
          featureSummary: `Exact repeat of previously flagged ${prevWasUnsafe ? "unsafe" : "suspicious"} destination (${prevEncounters}× before)`,
        }
      : {
          modelVersion: MODEL_VERSION,
          scamProbability: escalatedVerdict === "dangerous" ? 90 : 68,
          confidence: 95,
          trustedDomainMatch: false,
          sameOriginNavigation: false,
          featureSummary: repeatMatch.explanation,
          topSignals: [
            {
              feature: "exact_repeat_flagged_target",
              label: repeatMatch.explanation,
              impact: escalatedVerdict === "dangerous" ? 4.8 : 3.0,
            },
          ],
          activeFeatures: ["exact_repeat_flagged_target"],
        };

    updatedAnalysis = {
      ...analysis,
      score: cappedScore,
      verdict: escalatedVerdict,
      headline:
        escalatedVerdict === "dangerous"
          ? `Previously Flagged Unsafe ${analysis.source === "qr" ? "QR" : "Link"} Seen Again`
          : `Previously Flagged Suspicious ${analysis.source === "qr" ? "QR" : "Link"} Seen Again`,
      recommendation:
        "TabScan's ML model recognized this exact QR code or link from an earlier flagged scan. Avoid entering credentials or authorizing payments.",
      repeatScamMatch: repeatMatch,
      mlAssessment: nextMl,
      reasons: [
        {
          code: "REPEAT_EXACT_MATCH",
          severity: escalatedVerdict === "dangerous" ? "critical" : "high",
          title: `Previously Flagged ${analysis.source === "qr" ? "QR Code" : "Link"} Seen Again (${prevEncounters}× Before)`,
          detail: repeatMatch.explanation,
          penalty,
        },
        ...filteredReasons,
      ],
    };

    if (exactPatMatch) {
      const idx = updatedPatterns.findIndex((p) => p.id === exactPatMatch.id);
      if (idx !== -1) {
        updatedPatterns[idx] = {
          ...updatedPatterns[idx],
          verdict: escalatedVerdict,
          encounters: updatedPatterns[idx].encounters + 1,
          weight: Math.min(2, Number(((updatedPatterns[idx].weight || 0.8) + 0.15).toFixed(2))),
          lastSeenAt: Date.now(),
        };
      }
    } else {
      updatedPatterns.unshift(extractPattern(updatedAnalysis, seenFlaggedHit?.userFeedback === "confirmed_scam" ? "confirmed_scam" : "auto_observed"));
    }
  } else {
    // Structural & Jaccard clone similarity across new burner domains
    let best = null;
    for (const cand of candidates) {
      if (cand.id === pat.id || (analysis.verdict === "safe" && cand.feedbackState !== "confirmed_scam")) {
        continue;
      }
      const sim = computeSimilarity(pat, cand);
      const threshold = analysis.verdict === "safe" ? SIM_THRESHOLD_SAFE : SIM_THRESHOLD_RISKY;
      if (sim >= threshold && (!best || sim > best.similarity)) {
        best = { pattern: cand, similarity: sim };
      }
    }

    if (best) {
      const { pattern: matchedPat, similarity } = best;
      const penalty = Math.min(
        42,
        Math.round((similarity / 100) * 32 * Math.min(1.35, matchedPat.weight))
      );
      const repeatMatch = {
        matched: true,
        exactMatch: false,
        similarity,
        matchedPatternId: matchedPat.id,
        matchedArchetype: matchedPat.lureArchetype,
        previousEncounters: matchedPat.encounters,
        lastSeenAt: matchedPat.lastSeenAt,
        sampleTarget: matchedPat.sampleTarget,
        userConfirmed: matchedPat.feedbackState === "confirmed_scam",
        riskPenalty: penalty,
        explanation: `${similarity}% similar to a ${matchedPat.lureArchetype} you encountered before (${matchedPat.sampleTarget} · seen ${matchedPat.encounters}×).`,
      };
      const newScore = Math.max(4, analysis.score - penalty);
      const newVerdict =
        newScore < 50 || matchedPat.feedbackState === "confirmed_scam"
          ? "dangerous"
          : newScore < 76
          ? "caution"
          : analysis.verdict;
      const alreadyHasRepeat = analysis.reasons.some((r) => r.code === "REPEAT_SCAM_PATTERN");

      updatedAnalysis = {
        ...analysis,
        score: newScore,
        verdict: newVerdict,
        headline:
          newVerdict === "dangerous"
            ? `Recurring scam pattern detected (${similarity}% match)`
            : `Similar to past suspicious QR/link (${similarity}% match)`,
        recommendation:
          "TabScan's looping feedback model recognized this structure from a scam you saw earlier. Do not enter credentials or authorize payments.",
        repeatScamMatch: repeatMatch,
        reasons: alreadyHasRepeat
          ? analysis.reasons
          : [
              {
                code: "REPEAT_SCAM_PATTERN",
                severity: newVerdict === "dangerous" ? "critical" : "high",
                title: `Similar Scam Seen Before (${similarity}% Match)`,
                detail: repeatMatch.explanation,
                penalty,
              },
              ...analysis.reasons,
            ],
      };

      const idx = updatedPatterns.findIndex((p) => p.id === matchedPat.id);
      if (idx !== -1) {
        updatedPatterns[idx] = {
          ...updatedPatterns[idx],
          encounters: updatedPatterns[idx].encounters + 1,
          weight: Math.min(2, Number((updatedPatterns[idx].weight + 0.15).toFixed(2))),
          lastSeenAt: Date.now(),
        };
      }
    }

    const isRoutinePaymentCaution =
      updatedAnalysis.payload.type === "payment" &&
      updatedAnalysis.verdict === "caution" &&
      !updatedAnalysis.reasons.some((r) => r.severity === "critical");
    if (updatedAnalysis.verdict !== "safe" && !trusted && !isRoutinePaymentCaution) {
      const existingIdx = updatedPatterns.findIndex((p) => p.id === pat.id || (p.canonicalKey && keys.includes(p.canonicalKey)));
      const nextPat = extractPattern(updatedAnalysis, "auto_observed");
      if (existingIdx !== -1) {
        const prev = updatedPatterns[existingIdx];
        updatedPatterns[existingIdx] = {
          ...nextPat,
          feedbackState: prev.feedbackState,
          weight: Math.max(prev.weight, nextPat.weight),
          encounters: prev.encounters + 1,
          firstSeenAt: prev.firstSeenAt,
          lastSeenAt: Date.now(),
        };
      } else {
        updatedPatterns.unshift(nextPat);
      }
    }
  }

  const updatedModel = updateOnlineModel(onlineModel, updatedAnalysis);
  return {
    analysis: updatedAnalysis,
    updatedPatterns: updatedPatterns.slice(0, MAX_PATTERNS),
    updatedModel,
  };
}

function applyUserFeedback(analysis, label, patterns, onlineModel = null) {
  const pat = extractPattern(analysis, label);
  const keys =
    analysis.canonicalKeys || getCanonicalScanKeys(analysis.rawContent, analysis.resolvedUrl, analysis.payload);
  let nextPatterns = [...patterns];
  if (label === "false_positive") {
    nextPatterns = nextPatterns.filter(
      (p) =>
        !(
          p.feedbackState === "auto_observed" &&
          (p.id === pat.id ||
            (p.canonicalKey && keys.includes(p.canonicalKey)) ||
            (p.payloadType === pat.payloadType && p.hostTemplate === pat.hostTemplate))
        )
    );
  }
  const idx = nextPatterns.findIndex((p) => p.id === pat.id || (p.canonicalKey && keys.includes(p.canonicalKey)));
  if (idx !== -1) {
    nextPatterns[idx] = {
      ...nextPatterns[idx],
      ...pat,
      feedbackState: label,
      weight: label === "confirmed_scam" ? 1.65 : 0,
      encounters: nextPatterns[idx].encounters + 1,
      firstSeenAt: nextPatterns[idx].firstSeenAt,
      lastSeenAt: Date.now(),
    };
  } else {
    nextPatterns.unshift({
      ...pat,
      feedbackState: label,
      weight: label === "confirmed_scam" ? 1.65 : 0,
    });
  }

  const updatedAnalysis =
    label === "confirmed_scam"
      ? {
          ...analysis,
          verdict: "dangerous",
          score: Math.min(analysis.score, 15),
          headline: "Confirmed scam — saved to feedback loop",
          recommendation:
            "TabScan will immediately flag this exact item and similar QR/link structures whenever they reappear.",
          userFeedback: "confirmed_scam",
        }
      : {
          ...analysis,
          verdict: "safe",
          score: Math.max(analysis.score, 94),
          headline: "Marked safe & trusted by you",
          recommendation:
            "Saved as trusted in TabScan. Future visits to this destination stay silent.",
          userFeedback: "false_positive",
          repeatScamMatch: undefined,
        };

  const updatedModel = updateOnlineModel(onlineModel, updatedAnalysis, label);
  return {
    updatedAnalysis,
    updatedPatterns: nextPatterns.slice(0, MAX_PATTERNS),
    updatedModel,
  };
}

function localSimpleSummary(analysis) {
  const kind = analysis.source === "qr" ? "QR code" : "link";
  const label = analysis.verdict === "dangerous" ? "UNSAFE" : analysis.verdict === "caution" ? "SUSPICIOUS" : "SAFE";
  if (analysis.repeatScamMatch?.exactMatch) {
    const prevWord = analysis.repeatScamMatch.previousVerdict === "dangerous" ? "unsafe" : "suspicious";
    return `Watch out: TabScan saw this exact ${kind} before and flagged it as ${prevWord} (${analysis.repeatScamMatch.previousEncounters}× prior). It is ${label}.`;
  }
  if (analysis.payload.type === "wifi") {
    const ssid = analysis.payload.fields.SSID || "a Wi-Fi network";
    const sec = analysis.payload.fields.Security || "unknown security";
    return analysis.verdict === "safe"
      ? `This QR code connects your device to Wi-Fi "${ssid}" (${sec}). It looks ${label}.`
      : `This QR code asks your device to join Wi-Fi "${ssid}" (${sec}). It is ${label} because untrusted or open Wi-Fi networks can expose your browsing data.`;
  }
  if (analysis.payload.type === "payment") {
    const pd = analysis.payload.paymentDetails || {};
    const payee = pd.payeeName || analysis.payload.fields["Person / Payee"] || analysis.payload.fields["UPI ID (VPA)"] || analysis.payload.fields.Address || "an external recipient";
    const appText = pd.appName ? ` via ${pd.appName}` : "";
    const vpaText = pd.vpa ? ` (${pd.vpa})` : "";
    const amt = pd.hasFixedAmount ? ` for ${pd.amount}` : "";
    if (pd.action === "collect") {
      return `DANGER: This is a UPI Collect Request from "${payee}"${vpaText}${appText}${amt}. Entering your UPI PIN will DEDUCT money, not receive it!`;
    }
    return `This ${kind} opens a${appText} payment to "${payee}"${vpaText}${amt}. Marked ${label} — verify the exact person and UPI ID before paying.`;
  }
  if (analysis.payload.type === "dangerous_scheme") {
    return `This ${kind} tries to run hidden browser code (${analysis.payload.fields.Scheme || "script"}) instead of opening a normal website. It is UNSAFE — do not open it.`;
  }
  if (analysis.payload.type === "sms" || analysis.payload.type === "phone") {
    return `This ${kind} tries to send a text or start a phone call (${analysis.payload.summary}). Marked ${label} — confirm the number before proceeding.`;
  }
  if (analysis.payload.type === "contact") {
    return `This QR code shares a contact card (${analysis.payload.summary}). Verdict: ${label}.`;
  }
  if (analysis.payload.type === "calendar") {
    return `This QR code adds a calendar event (${analysis.payload.summary}). Verdict: ${label}.`;
  }

  let host = analysis.displayTarget;
  try {
    host = new URL(analysis.resolvedUrl || analysis.payload.url || "").hostname;
  } catch {
    // keep displayTarget
  }
  if (analysis.repeatScamMatch?.matched) {
    return `This ${kind} leads to "${host}" and looks ${analysis.repeatScamMatch.similarity}% like a scam you saw before. It is ${label} — do not enter passwords or pay.`;
  }
  if (analysis.verdict === "dangerous") {
    const reason = analysis.reasons[0]?.title || "phishing or spoofing signs";
    return `This ${kind} tries to send you to "${host}", which is UNSAFE (${reason.toLowerCase()}). Do not click or enter any personal details.`;
  }
  if (analysis.verdict === "caution") {
    const reason = analysis.reasons[0]?.title || "unverified destination";
    return `This ${kind} opens "${host}", which is SUSPICIOUS (${reason.toLowerCase()}). Check who sent it before trusting it.`;
  }
  return `This ${kind} opens "${host}". It looks SAFE with no signs of phishing, fake branding, or harmful downloads.`;
}


// Local Vault ZIP Builder & Simple Words Summarizer
// =========================================================================

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[i] = c >>> 0;
}
function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(files) {
  const enc = new TextEncoder();
  const parts = [];
  const centrals = [];
  let offset = 0;
  const now = new Date();
  const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() >> 1) & 31);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);

  for (const f of files) {
    const nameBytes = enc.encode(f.name);
    const data = typeof f.content === "string" ? enc.encode(f.content) : f.content;
    const sum = crc32(data);
    const local = new Uint8Array(30);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 2048, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, sum, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    parts.push(local, nameBytes, data);

    const central = new Uint8Array(46);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 2048, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, sum, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centrals.push(central, nameBytes);
    offset += local.length + nameBytes.length + data.length;
  }

  let centralSize = 0;
  for (const c of centrals) centralSize += c.length;
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const out = new Uint8Array(offset + centralSize + end.length);
  let pos = 0;
  for (const p of parts) { out.set(p, pos); pos += p.length; }
  for (const c of centrals) { out.set(c, pos); pos += c.length; }
  out.set(end, pos);
  return out;
}

function buildCsv(history) {
  const header = "timestamp,source,verdict,score,payload_type,target,repeat_scam_match_pct,user_feedback,source_page\n";
  const rows = history.map((item) =>
    [
      new Date(item.lastSeenAt || Date.now()).toISOString(),
      item.source,
      item.verdict,
      item.score,
      `"${item.payload.label.replace(/"/g, '""')}"`,
      `"${item.rawContent.replace(/"/g, '""')}"`,
      item.repeatScamMatch?.matched ? `${item.repeatScamMatch.similarity}%` : "",
      item.userFeedback || "",
      `"${(item.sourcePageUrl || "").replace(/"/g, '""')}"`,
    ].join(",")
  );
  return header + rows.join("\n");
}

function buildVaultZip({ history, patterns, storageStatus, mlModel }) {
  const exportedAt = new Date().toISOString();
  const manifest = {
    app: "TabScan",
    exportedAt,
    totalScans: history.length,
    safeScans: history.filter((i) => i.verdict === "safe").length,
    suspiciousScans: history.filter((i) => i.verdict === "caution").length,
    unsafeScans: history.filter((i) => i.verdict === "dangerous").length,
    scamPatternsLearned: patterns.length,
    mlLoopStats: {
      totalObserved: mlModel?.totalObserved || 0,
      safeObserved: mlModel?.safeObserved || 0,
      riskyObserved: mlModel?.riskyObserved || 0,
      feedbackUpdates: mlModel?.feedbackUpdates || 0,
    },
    storagePolicy: {
      primary: "Host computer local archive (ZIP + JSON)",
      fallback: "500 MB local extension IndexedDB vault (unlimitedStorage)",
      currentMode: storageStatus?.mode || "extension_fallback_500mb",
      usedBytes: storageStatus?.usedBytes || 0,
      fallbackLimitBytes: storageStatus?.fallbackLimitBytes || 500 * 1024 * 1024,
    },
  };
  const readme = `TabScan Local QR & Link Scan Vault
==================================
Exported: ${exportedAt}
Total Scans: ${manifest.totalScans} (Safe: ${manifest.safeScans}, Suspicious: ${manifest.suspiciousScans}, Unsafe: ${manifest.unsafeScans})
Learned Scam Feedback Patterns: ${manifest.scamPatternsLearned}
Continuous ML Loop Observations: ${manifest.mlLoopStats.totalObserved} (Safe: ${manifest.mlLoopStats.safeObserved}, Risky: ${manifest.mlLoopStats.riskyObserved})

Included Files:
- scan-history.json            Complete local log of all scanned QR codes and links
- scam-feedback-patterns.json  Learned scam fingerprints from the TabScan looping feedback model
- ml-online-model.json         Adaptive online ML weights and domain priors
- scan-summary.csv             Spreadsheet-ready CSV export
- vault-manifest.json          Storage health, fallback quota (500 MB), and export metadata

All data stays strictly local on your host computer (with an automatic 500 MB fallback inside the TabScan extension if host disk storage is unavailable).
`;
  return buildZip([
    { name: "README.txt", content: readme },
    { name: "vault-manifest.json", content: JSON.stringify(manifest, null, 2) },
    { name: "scan-history.json", content: JSON.stringify(history, null, 2) },
    { name: "scam-feedback-patterns.json", content: JSON.stringify(patterns, null, 2) },
    { name: "ml-online-model.json", content: JSON.stringify(mlModel || createEmptyOnlineModel(), null, 2) },
    { name: "scan-summary.csv", content: buildCsv(history) },
  ]);
}

const NVIDIA_ENDPOINT = "https://integrate.api.nvidia.com/v1/chat/completions";

async function summarizeScan(analysis, opts) {
  const apiKey = (opts.apiKey || "").trim();
  const model = (opts.model || "nvidia/nemotron-3.5-bolt-e4b").trim();
  const fallback = localSimpleSummary(analysis);
  if (!apiKey) return { summary: fallback, provider: "local_simple" };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 8000);
  const verdictWord = analysis.verdict === "dangerous" ? "UNSAFE" : analysis.verdict === "caution" ? "SUSPICIOUS" : "SAFE";
  const topReasons = analysis.reasons.slice(0, 3).map((r) => `${r.title}: ${r.detail}`).join(" | ");
  const prompt = [
    `Source: ${analysis.source === "qr" ? "QR Code" : "Web Link"}`,
    `Verdict: ${verdictWord} (Trust Score: ${analysis.score}/100${analysis.mlAssessment ? `, ML Risk: ${analysis.mlAssessment.scamProbability}%` : ""})`,
    `Payload Type: ${analysis.payload.label}`,
    `Content: ${analysis.rawContent.slice(0, 320)}`,
    analysis.resolvedUrl && analysis.resolvedUrl !== analysis.payload.url ? `Redirects To: ${analysis.resolvedUrl.slice(0, 220)}` : "",
    analysis.repeatScamMatch?.matched ? `Past Scam Match: ${analysis.repeatScamMatch.explanation}` : "",
    `Detected Findings: ${topReasons}`,
    "",
    "Write 1 to 2 very simple, friendly sentences explaining what this QR code or link contains and whether it is safe, suspicious, or unsafe. Use everyday words a non-technical person understands immediately. No markdown bullets.",
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await fetch(NVIDIA_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are TabScan, a helpful security assistant. Summarize QR codes and links in super simple, plain English (max 45 words) so anyone instantly understands what it opens and whether it is safe, suspicious, or unsafe.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.2,
        max_tokens: 110,
      }),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const msg = await res.text().catch(() => `HTTP ${res.status}`);
      return { summary: fallback, provider: "local_simple", error: `NVIDIA API returned ${res.status}: ${msg.slice(0, 120)}` };
    }
    const text = (await res.json()).choices?.[0]?.message?.content?.trim();
    return text
      ? { summary: text.replace(/\s+/g, " ").trim(), provider: "nvidia_ai", model }
      : { summary: fallback, provider: "local_simple", error: "NVIDIA API returned an empty response." };
  } catch (err) {
    return { summary: fallback, provider: "local_simple", error: err instanceof Error ? err.message : String(err) };
  } finally {
    clearTimeout(timer);
  }
}

async function summarizeAllHistory(history, opts) {
  const safeCount = history.filter((i) => i.verdict === "safe").length;
  const cautionCount = history.filter((i) => i.verdict === "caution").length;
  const dangerCount = history.filter((i) => i.verdict === "dangerous").length;
  const qrCount = history.filter((i) => i.source === "qr").length;
  const linkCount = history.length - qrCount;
  const fallback =
    history.length === 0
      ? "No QR codes or links have been scanned yet."
      : `You have scanned ${history.length} items (${qrCount} QR codes and ${linkCount} links): ${safeCount} safe, ${cautionCount} suspicious, and ${dangerCount} unsafe.${
          dangerCount > 0
            ? ` Watch out for unsafe items like "${history.find((i) => i.verdict === "dangerous")?.displayTarget.slice(0, 60)}".`
            : " Everything looks clean so far!"
        }`;

  const apiKey = (opts.apiKey || "").trim();
  const model = (opts.model || "nvidia/nemotron-3.5-bolt-e4b").trim();
  if (!apiKey || history.length === 0) return { summary: fallback, provider: "local_simple" };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 12000);
  const lines = history.slice(0, 25).map((item, idx) => {
    const v = item.verdict === "dangerous" ? "UNSAFE" : item.verdict === "caution" ? "SUSPICIOUS" : "SAFE";
    return `${idx + 1}. [${item.source.toUpperCase()} | ${v} | ${item.score}/100] ${item.payload.label}: ${item.displayTarget.slice(0, 90)} (${item.reasons[0]?.title || "clean"})`;
  });

  try {
    const res = await fetch(NVIDIA_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are TabScan. Summarize a user's recent scanned QR codes and links in 3 short, super simple everyday sentences. Clearly state how many are safe vs risky and highlight any scam or payment traps to avoid.",
          },
          {
            role: "user",
            content: `Totals: ${history.length} total (${safeCount} safe, ${cautionCount} suspicious, ${dangerCount} unsafe).\nRecent scans:\n${lines.join("\n")}\n\nSummarize all of these in very simple words:`,
          },
        ],
        temperature: 0.25,
        max_tokens: 180,
      }),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const msg = await res.text().catch(() => `HTTP ${res.status}`);
      return { summary: fallback, provider: "local_simple", error: `NVIDIA API returned ${res.status}: ${msg.slice(0, 120)}` };
    }
    const text = (await res.json()).choices?.[0]?.message?.content?.trim();
    return text
      ? { summary: text.replace(/\s+/g, " ").trim(), provider: "nvidia_ai", model }
      : { summary: fallback, provider: "local_simple", error: "NVIDIA API returned an empty summary." };
  } catch (err) {
    return { summary: fallback, provider: "local_simple", error: err instanceof Error ? err.message : String(err) };
  } finally {
    clearTimeout(timer);
  }
}


globalScope.TabScanEngine = {
  normalizeUrlInput,
  parsePayload,
  getRegistrableDomain,
  isTrustedHost,
  analyzeScan,
  extractPattern,
  createEmptyOnlineModel,
  updateOnlineModel,
  applyLoopingFeedback,
  applyUserFeedback,
  buildVaultZip,
  localSimpleSummary,
  summarizeScan,
  MODEL_VERSION,
  NVIDIA_MODELS
};
})(typeof globalThis !== "undefined" ? globalThis : window);
