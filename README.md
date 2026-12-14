<p align="center">
  <img src="assets/tabscan-banner.svg" alt="TabScan — Automatic QR Code & Link Scam Detector" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Manifest-V3-4F46E5?style=for-the-badge" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/ML%20Engine-TabScan%20v3.0-047857?style=for-the-badge" alt="TabScan ML v3.0" />
  <img src="https://img.shields.io/badge/Browsers-Chrome%20%7C%20Brave%20%7C%20Edge%20%7C%20Arc-0F172A?style=for-the-badge" alt="Supported Browsers" />
  <img src="https://img.shields.io/badge/Storage-Local%20500%20MB%20Vault-B45309?style=for-the-badge" alt="Local 500 MB Vault" />
</p>

# TabScan — Automatic QR Code & Link Scam Detector

**TabScan** is a privacy-first Chromium browser extension that protects you from **quishing** (QR code phishing), fake login links, malicious downloads, and payment/Wi-Fi traps in real time.

Unlike traditional scanners that force you to take screenshots or manually upload links, TabScan automatically inspects QR codes (`<img>`, `<canvas>`, `<svg>`) and links across every webpage you visit, plus includes a **Live Camera & Photo QR Scanner**, **on-device machine learning (`TabScan-ML-v3.0`)**, a **continuous looping feedback model** that learns as you surf, and optional **NVIDIA AI plain-English explanations**.

---

## Why TabScan?

Attackers increasingly hide phishing URLs inside QR codes because humans cannot read a QR matrix with the naked eye, and many email or web filters ignore images. TabScan bridges that blind spot directly inside your browser:

- **Zero clutter on safe sites:** Safe links and QR codes are logged silently to your local history without annoying pop-ups.
- **Instant compact warnings on threats:** Suspicious or unsafe QR codes and links surface a compact, `X`-dismissible floating alert card with a clear Trust Score, reasons, one-click **Open** button, and feedback controls.
- **Continuously learns while you surf:** Every page navigation, link, and QR code feeds TabScan's on-device adaptive learner and structural scam-fingerprint loop so repeat scams are caught even on brand-new burner domains.

---

## How the Scoring & Verdict System Works

<p align="center">
  <img src="assets/verdict-pipeline.svg" alt="TabScan Trust Score Tiers and 25+ On-Device Signals" width="100%" />
</p>

---

## End-to-End Scanning Flowchart

```mermaid
flowchart TD
    A["User Browses Web / Opens Camera Scanner"] --> B{"Source Type"}
    B -->|Webpage DOM| C["Intersection & Mutation Observers<br/>(IMG, Canvas, SVG, a[href], Active URL)"]
    B -->|Live Camera / Upload| D["BarcodeDetector + jsQR Decoder<br/>(16px Quiet-Zone + Dark-Mode Inversion)"]

    C --> E["Payload Parser<br/>(URL, Bare Domain, Wi-Fi, UPI/Crypto, SMS, vCard, Script)"]
    D --> E

    E --> F["Background Analysis Pipeline"]
    F --> G["1. Unshortener<br/>(HEAD/GET + Meta/JS Redirects)"]
    G --> H["2. TabScan-ML-v3.0<br/>(25+ Lexical, Brand, Multi-Tenant & IDN Features)"]
    H --> I["3. URLhaus Live Threat Feed<br/>(abuse.ch Malware Check)"]
    I --> J["4. Continuous Looping Feedback ML<br/>(Fingerprint Memory + Online Weights)"]

    J --> K{"Trust Score & Severity"}
    K -->|"76–100 · SAFE"| L["Log Silently in History<br/>Update Safe Baseline in ML Loop"]
    K -->|"45–75 · SUSPICIOUS"| M["Amber Compact Alert + Element Outline<br/>Save Fingerprint + Open-with-Caution Button"]
    K -->|"0–44 or Critical · UNSAFE"| N["Red Persistent Alert + Element Outline<br/>Save Threat Pattern + Optional Auto-ZIP Backup"]

    M --> O{"Optional NVIDIA NIM Key?"}
    N --> O
    O -->|Yes| P["Plain-English AI Summary"]
    O -->|No| Q["Instant Local Simple-Words Summary"]
```

---

## Continuous Looping Feedback ML Architecture

TabScan does not rely on a frozen rule list. It runs **two cooperating learning loops** locally on your device:

1. **Online Adaptive Logistic Learner (`tabscan_ml_model_v1`):** Continuously updates domain reputation priors (`domainPriors`) and bounded feature weights (`featureDeltas`) from every safe and risky QR/link observed while surfing, plus stronger supervised updates whenever you click **Confirm Scam** or **Mark Safe**.
2. **Structural Scam Fingerprint Loop (`tabscan_patterns_v1`):** Extracts host/path templates, query parameter keys, brand targets, character trigrams, and triggered rule codes (up to `600` fingerprints) so if an attacker rotates to a brand-new burner domain with the same phishing structure, TabScan flags it immediately with a similarity percentage.

```mermaid
flowchart LR
    S["Every QR & Link Seen While Surfing"] --> M["TabScan-ML-v3.0 Classifier"]
    M --> L["Online Adaptive Learner<br/>(Updates domainPriors & featureDeltas)"]
    M --> F["Structural Fingerprint Engine<br/>(Host/Path Templates + Trigrams + Rules)"]
    U["User Action<br/>(Confirm Scam / Mark Safe)"] -->|Strong Supervised Update| L
    U -->|Verified Weight / Subdomain Isolation| F
    L -->|Adjusted Risk Priors| M
    F -->|Repeat Scam Match Penalty| M
    L --> V["Vault & Loop Telemetry<br/>(Total Observed · Safe · Risky · Last Learned)"]
```

---

## Extension Architecture & Data Flow

```mermaid
sequenceDiagram
    autonumber
    participant Page as Webpage / Camera Scanner
    participant CS as Content Script (content.js)
    participant BG as Service Worker (background.js)
    participant Net as Shorteners / URLhaus / NVIDIA AI
    participant Store as Local Vault (IndexedDB 500 MB + Host ZIP)

    Page->>CS: Visible QR (IMG/Canvas/SVG) or Link / Navigation
    CS->>CS: Decode QR (BarcodeDetector + jsQR) & Queue Scan
    CS->>BG: ANALYZE_AND_RECORD
    BG->>Net: Expand short URLs & check URLhaus (if enabled)
    BG->>BG: Score with TabScan-ML-v3.0 + Looping Feedback
    opt QR code or Suspicious/Unsafe + NVIDIA Key Configured
        BG->>Net: Request plain-English summary (NVIDIA NIM)
    end
    BG->>Store: Persist scan history, fingerprints & ML weights
    BG-->>CS: Return verdict, score, reasons & simple summary
    alt Suspicious or Unsafe
        CS-->>Page: Show compact X-dismissible alert + Open button
    else Safe
        CS-->>Page: Stay silent (logged in Popup History)
    end
```

---

## Supported QR & Link Payloads

| Payload Type | Example | What TabScan Checks |
| :--- | :--- | :--- |
| **Web Links & Bare Domains** | `https://...`, `hxxps://...`, `example.club/login` | Brand spoofing, typosquats, concatenated brand lures (`paypalsecure.com`), Punycode/IDN, `@` authority masking, multi-tenant hosting (`github.io`, `vercel.app`, `forms.gle`), open redirects, LAN/public IPs, executable downloads |
| **Executable / Script Schemes** | `javascript:...`, `data:...`, `vbscript:...`, `file:` | Immediately flagged **Unsafe** (`CRITICAL`) to block script injection |
| **Wi-Fi Config QRs** | `WIFI:T:nopass;S:Free_Airport_WiFi;;` | Flags unencrypted/WEP networks and evil-twin public hotspot lures |
| **Payment QRs (UPI & Crypto)** | `upi://pay?...`, `bitcoin:...`, `ethereum:...`, `solana:...` | Surfaces payee name, VPA/address, amount, and flags KYC/refund/prize payment lures |
| **SMS & Phone Triggers** | `smsto:...`, `sms:...`, `tel:...` | Flags unsolicited SMS/call triggers and marks OTP/URL lure messages **Unsafe** |
| **Contacts & Calendar** | `BEGIN:VCARD`, `MECARD:`, `BEGIN:VEVENT` | Extracts embedded `URL:` / `NOTE:` / `LOCATION:` links and runs full URL analysis |
| **2FA & App Deep-Links** | `otpauth://...`, `intent://...`, `android-app://...` | Warns on external app handler hijacks and unauthorized 2FA provisioning |

---

## Key Features

- **Apple San Francisco Typography:** Cleanly styled with **SF Pro** (`Display` for titles, `Text` for body, `Rounded` for interactive controls & tabular stats) and **SF Compact** (`Text` & `Rounded` for tight badges, chips, and compact metadata).
- **Live Camera & Photo QR Scanner ([scanner.html](file:///c:/Users/Anupam/Downloads/scamlens-extension/scanner.html)):** Scan physical QR codes on posters, standees, or phone screens via webcam, or upload any QR screenshot.
- **One-Click `Open` Button on Every Scanned QR:** Open any scanned link directly in a new browser tab from the extension popup, live scanner, session history, or floating alert card (with confirmation prompts for `Unsafe` links).
- **Compact `X`-Dismissible Alerts:** Floating shadow-DOM cards stay viewport-bounded, pin a crisp `X` close icon at the top, and support `Escape`-key dismissal.
- **500 MB Local Vault & Host Export:** All history, learned scam fingerprints, and adaptive ML weights stay strictly local inside IndexedDB (`unlimitedStorage` up to 500 MB) with one-click export to `.ZIP` (CSV + JSON + manifest) or `.JSON` on your computer.
- **Optional NVIDIA NIM Integration:** Bring your own NVIDIA API key (`nvapi-...`) in Settings for plain-English summaries powered by Nemotron / Llama / Mistral—with instant offline fallback when no key is set.

---

## Installation (Under 30 Seconds)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/k-anupam-sharma/TabScan.git
   ```
2. Open your Chromium browser and go to `chrome://extensions` (or `brave://extensions`, `edge://extensions`).
3. Toggle **Developer mode** ON (top-right corner).
4. Click **Load unpacked** and select the cloned `TabScan` folder containing `manifest.json`.
5. Pin **TabScan** to your browser toolbar.

---

## Project Structure

```text
TabScan/
├── manifest.json          # Extension Manifest V3 configuration & permissions
├── background.js          # Service worker: TabScan-ML-v3.0, unshortener, URLhaus, looping ML, 500 MB Vault & ZIP builder
├── content.js             # Webpage QR/link/navigation observers, jsQR decoder & compact Shadow DOM alert HUD
├── popup.html / .css / .js # Toolbar extension popup (History, Open buttons, Vault & Loop stats, Settings)
├── scanner.html / .css / .js # Full-page Live Camera & Upload QR Scanner web app
├── icons/                 # Extension icons (16, 32, 48, 128 px)
├── assets/                # README SVG graphics (banner & trust-score pipeline)
├── INSTALL.txt            # Quick-start installation notes
└── .gitignore             # Ignored local exports, secrets, temp & OS files
```

---

## Privacy & Local Storage Policy

TabScan does **not** run third-party analytics or upload your browsing history to any proprietary backend.
- QR decoding, URL classification, and looping feedback ML run **100% locally** in your browser.
- Optional network calls occur only if enabled in Settings: URL shortener expansion, `urlhaus-api.abuse.ch` threat lookups, and `integrate.api.nvidia.com` plain-English summaries when you provide your own API key.
- Legacy `ScamLens` storage data is automatically migrated to `TabScan` keys (`tabscan_*`) on first run.
