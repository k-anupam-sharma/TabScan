import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Download,
  Eye,
  FlaskConical,
  QrCode,
  Repeat2,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { CameraQrScanner } from "@/components/CameraQrScanner";
import { HeroViewportDemo } from "@/components/HeroViewportDemo";
import { HistoryPopupShowcase } from "@/components/HistoryPopupShowcase";
import { LiveSafetySandbox } from "@/components/LiveSafetySandbox";
import {
  MagneticPillButton,
  ParallaxLayer,
  ParallaxSection,
  ScrollProgressRail,
  TiltGlassCard,
} from "@/components/MotionPrimitives";
import { TryTabScanModal } from "@/components/TryTabScanModal";
import { TabScanLogo } from "@/components/VigilLogo";

const STEPS = [
  {
    number: "01",
    title: "Scan",
    text: "TabScan watches visible links and QR codes.",
    icon: ScanLine,
    color: "text-emerald-600",
    surface: "card-mint",
  },
  {
    number: "02",
    title: "Understand",
    text: "It reads the destination, payload, and risk signals.",
    icon: QrCode,
    color: "text-sky-600",
    surface: "card-sky",
  },
  {
    number: "03",
    title: "Warn",
    text: "Safe scans stay quiet. Risky scans get a clear alert.",
    icon: ShieldCheck,
    color: "text-violet-600",
    surface: "card-lavender",
  },
];

const FEATURES = [
  {
    title: "Repeat-scam memory",
    text: "Learns safe evidence and scam patterns locally.",
    icon: Repeat2,
    surface: "card-lavender",
  },
  {
    title: "Simple explanations",
    text: "NVIDIA AI explains scans in everyday words.",
    icon: Eye,
    surface: "card-sky",
  },
  {
    title: "Private by default",
    text: "History stays on your computer with a 500 MB fallback.",
    icon: Database,
    surface: "card-aqua",
  },
];

const TECH_CHIPS = [
  "Chrome · Brave · Edge",
  "Manifest V3",
  "On-device ML",
  "Camera QR scan",
  "UPI · Wi-Fi · vCard",
  "Local ZIP vault",
];

export default function Home() {
  const [installOpen, setInstallOpen] = useState(false);

  return (
    <div className="relative min-h-screen px-3 py-4 sm:px-6 sm:py-7 lg:px-8">
      <ScrollProgressRail />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="animate-aurora-a absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-indigo-400/35 blur-[110px]" />
        <div className="animate-aurora-b absolute top-1/3 -right-24 h-[480px] w-[480px] rounded-full bg-emerald-300/35 blur-[115px]" />
        <div className="animate-aurora-c absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-violet-400/28 blur-[120px]" />
      </div>

      <div className="glass-shell relative mx-auto max-w-[1320px] overflow-hidden rounded-[30px]">
        <header className="sticky top-0 z-40 border-b border-white/70 bg-white/60 px-5 py-4 backdrop-blur-2xl sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <a href="#top" aria-label="TabScan home">
              <TabScanLogo size="md" />
            </a>
            <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
              <a href="#how-it-works" className="transition hover:text-[#0A0D14]">How it works</a>
              <a href="#try-it" className="transition hover:text-[#0A0D14]">Try it</a>
              <a href="#privacy" className="transition hover:text-[#0A0D14]">Privacy</a>
            </nav>
            <div className="flex items-center gap-2.5">
              <Link
                href="/testbench"
                className="hidden items-center gap-1.5 rounded-full border border-[#0A0D14]/70 bg-white/75 px-4 py-2 text-sm font-semibold text-[#0A0D14] transition hover:bg-white sm:inline-flex"
              >
                <FlaskConical className="h-3.5 w-3.5" />
                Testbench
              </Link>
              <MagneticPillButton onClick={() => setInstallOpen(true)} className="px-4 py-2 text-sm">
                <Download className="h-3.5 w-3.5" />
                Try TabScan
              </MagneticPillButton>
            </div>
          </div>
        </header>

        <main id="top" className="relative z-10 space-y-20 px-5 py-10 sm:px-8 sm:py-14">
          <ParallaxSection className="grid items-center gap-10 lg:grid-cols-12" offset={18}>
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="glass-pill-bar inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#0A0D14]"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" />
                Quiet for safe scans · loud on risk
              </motion.div>

              <h1 className="mt-5 max-w-xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-[#0A0D14] sm:text-6xl">
                Scan first.
                <span className="block bg-gradient-to-r from-indigo-600 via-violet-600 to-teal-600 bg-clip-text text-transparent">
                  Click safely.
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                TabScan checks QR codes and links before you open them. It tells you what they do, warns you about risk, and keeps safe browsing quiet.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticPillButton onClick={() => setInstallOpen(true)} className="px-6 py-3.5 text-base">
                  <Download className="h-4 w-4" />
                  Get TabScan
                  <ArrowRight className="h-4 w-4" />
                </MagneticPillButton>
                <Link
                  href="/testbench"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0A0D14]/70 bg-white/75 px-5 py-3.5 text-sm font-bold text-[#0A0D14] backdrop-blur-md transition hover:bg-white"
                >
                  <FlaskConical className="h-4 w-4 text-indigo-600" />
                  Try a demo
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                {TECH_CHIPS.slice(0, 3).map((chip) => (
                  <span key={chip} className="glass-pill-bar rounded-full px-3 py-1.5">{chip}</span>
                ))}
              </div>
            </div>

            <ParallaxLayer className="lg:col-span-6" distance={34}>
              <HeroViewportDemo />
            </ParallaxLayer>
          </ParallaxSection>

          <ParallaxSection id="how-it-works" offset={20}>
            <div className="mb-7 max-w-2xl">
              <span className="glass-pill-bar inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                How it works
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0A0D14] sm:text-4xl">Three steps. No guesswork.</h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">See the result, then decide.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <TiltGlassCard key={step.number} delay={index * 0.08} className={`p-5 ${step.surface}`}>
                    <div className="flex items-start justify-between">
                      <div className="icon-tile flex h-11 w-11 items-center justify-center rounded-xl">
                        <Icon className={`h-5 w-5 ${step.color}`} />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-400">{step.number}</span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-[#0A0D14]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
                  </TiltGlassCard>
                );
              })}
            </div>
          </ParallaxSection>

          <ParallaxSection id="try-it" offset={26}>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="glass-pill-bar inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  Try it now
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[#0A0D14] sm:text-4xl">Test a link or QR code.</h2>
                <p className="mt-2 text-sm text-slate-600">Use the live sandbox before installing.</p>
              </div>
              <Link href="/testbench" className="inline-flex items-center gap-2 rounded-full border border-[#0A0D14]/70 bg-white/75 px-4 py-2 text-sm font-bold text-[#0A0D14] hover:bg-white">
                Open full testbench <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <LiveSafetySandbox />
          </ParallaxSection>

          <ParallaxSection id="camera-scanner" offset={18}>
            <div className="mb-7 max-w-2xl">
              <span className="glass-pill-bar inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                Live camera
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0A0D14] sm:text-4xl">Point. Scan. Know.</h2>
              <p className="mt-2 text-sm text-slate-600">Scan a physical QR code from your camera.</p>
            </div>
            <CameraQrScanner />
          </ParallaxSection>

          <ParallaxSection id="privacy" offset={22}>
            <div className="mb-7 max-w-2xl">
              <span className="glass-pill-bar inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                Your data
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0A0D14] sm:text-4xl">Private local history.</h2>
              <p className="mt-2 text-sm text-slate-600">Your scans stay on your computer.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <TiltGlassCard key={feature.title} delay={index * 0.08} className={`p-5 ${feature.surface}`}>
                    <div className="icon-tile flex h-10 w-10 items-center justify-center rounded-xl">
                      <Icon className="h-4 w-4 text-[#0A0D14]" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0A0D14]">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.text}</p>
                  </TiltGlassCard>
                );
              })}
            </div>
          </ParallaxSection>

          <ParallaxSection offset={30}>
            <div className="glass-inner-frame rounded-[26px] p-5 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="glass-pill-bar inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                    Extension history
                  </span>
                  <h2 className="mt-3 text-3xl font-bold text-[#0A0D14] sm:text-4xl">Everything in one place.</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Safe, suspicious, and unsafe scans. Export as ZIP or JSON. If your computer is low on space, TabScan keeps a 500 MB local fallback.
                  </p>
                  <div className="mt-5 space-y-2 text-sm font-semibold text-slate-700">
                    {["Safe scans stay silent", "Risk scans explain why", "Feedback improves future matches"].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <ParallaxLayer className="lg:col-span-7" distance={24}>
                  <HistoryPopupShowcase />
                </ParallaxLayer>
              </div>
            </div>
          </ParallaxSection>

          <ParallaxSection offset={18}>
            <div className="card-periwinkle relative overflow-hidden rounded-[26px] px-6 py-12 text-center sm:px-12">
              <div aria-hidden="true" className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full bg-indigo-400/25 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-emerald-300/35 blur-3xl" />
              <div className="relative z-10 mx-auto max-w-xl">
                <ShieldCheck className="mx-auto h-8 w-8 text-emerald-600" />
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0A0D14] sm:text-4xl">Ready to scan smarter?</h2>
                <p className="mt-3 text-sm text-slate-600">Install TabScan and browse with less guesswork.</p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <MagneticPillButton onClick={() => setInstallOpen(true)} className="px-6 py-3.5 text-base">
                    <Download className="h-4 w-4" />
                    Get TabScan
                  </MagneticPillButton>
                  <Link href="/testbench" className="inline-flex items-center gap-2 rounded-full border border-[#0A0D14]/70 bg-white/80 px-5 py-3.5 text-sm font-bold text-[#0A0D14] hover:bg-white">
                    <FlaskConical className="h-4 w-4 text-indigo-600" />
                    Try demo
                  </Link>
                </div>
              </div>
            </div>
          </ParallaxSection>
        </main>

        <footer className="relative z-10 border-t border-white/80 bg-white/45 px-5 py-6 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <TabScanLogo size="sm" />
            <p className="text-center text-xs text-slate-600">TabScan v1.4.0 · QR and link safety for Chromium browsers.</p>
            <button type="button" onClick={() => setInstallOpen(true)} className="rounded-full bg-[#0A0D14] px-3.5 py-1.5 text-xs font-bold text-white hover:opacity-90">
              Get TabScan
            </button>
          </div>
        </footer>
      </div>

      <TryTabScanModal open={installOpen} onClose={() => setInstallOpen(false)} />
    </div>
  );
}
