# TabScan Website v2

This folder contains the verified production build of the redesigned TabScan website.

The redesign uses simple copy and Motion Sites-inspired scroll storytelling:

- Scroll progress rail and section-level parallax
- Floating parallax layers for the hero and history showcase
- Reduced-motion support
- Short explanations for scanning, warnings, privacy, feedback learning, and local history
- Visible actions for installing TabScan and opening the live testbench
- Camera QR scanning, local history, and the v1.4.0 extension download

## Contents

- `index.html` and `assets/` — production static website build
- `downloads/tabscan-extension-v1.4.0.zip` — TabScan extension package
- `source/Home.tsx` — updated homepage source
- `source/MotionPrimitives.tsx` — reusable parallax and scroll-progress primitives

The existing extension files and `docs/` website were intentionally left unchanged. This is a separate website snapshot for review or future deployment.
