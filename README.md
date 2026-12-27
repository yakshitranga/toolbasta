# ToolBasta

**71 everyday file tools that run 100% in your browser.** Your files never leave your device—no uploads, no accounts, no backend, and no API keys required.

**Live site:** [toolbasta.vercel.app](https://toolbasta.vercel.app) (deployed on Vercel)

ToolBasta is an installable, offline-ready Progressive Web App (PWA) designed for both phones and desktops, with light paper and dark chalkboard modes and adjustable text sizes.

---

## Highlights

- **100% private & local:** All PDF, Word, PowerPoint, image, audio, video, OCR, and daily utility processing happens directly in your browser.
- **Offline-ready PWA:** Installable on Android, iOS, and desktop via cached service worker assets (`vite-plugin-pwa`).
- **Mobile-first design:** Compact sticky header, safe-area support for notched screens, touch-friendly sliders and drag controls, responsive A4 resume preview, and zero horizontal overflow on small phones.
- **Zero configuration:** No backend server or environment variables needed.
- **Searchable tool grid:** Quickly filter across all 71 tools or browse the 8 categories from the home screen.

---

## Tools Included (71)

| Category | Count | Tools |
| :--- | :---: | :--- |
| **PDF** | 15 | Merge PDF, Compress PDF, Split PDF, Rotate PDF, Reorder PDF, Delete Pages, Extract Pages, E-Sign PDF, Fill Forms, Watermark PDF, Page Numbers, Crop PDF, Redact PDF, Compare PDFs, Repair PDF |
| **To PDF** | 7 | Word to PDF (`.docx`), PPT to PDF (`.pptx`), Excel to PDF (`.xlsx`/`.xls`/`.csv`), JPG / PNG / HEIC to PDF, Text to PDF, HTML to PDF, Markdown to PDF |
| **Images** | 14 | Resize Image, Compress Image, iPhone HEIC to JPG / PNG, Convert Format, Crop Image, Rotate & Flip, Polaroid (single fit or 4-up A4), Photo Collage, Passport Photo, Signature Resize, Watermark Image, Remove Metadata, Upscale Image, Meme Maker (draggable & adjustable captions) |
| **Word / PPT** | 3 | Merge Word, Merge PPT, Compress Word & PPT |
| **Video** | 3 | MOV to MP4 (plus MKV/AVI/WEBM via FFmpeg WASM), Video to GIF, Extract Frames |
| **Audio** | 5 | Voice Recorder, Cut Audio, Merge Audio, Noise Removal, Volume Boost |
| **Smart** | 6 | Offline OCR, Speech to Text, Text to Speech, Summarize, Grammar Check, Resume Builder |
| **Daily** | 18 | QR Maker, QR Scanner, ZIP / Unzip, Colour Picker, Password Generator, Word Counter, Age Calculator, EMI Calculator, GST Calculator, Percentage, CGPA Calculator, Unit Converter, Currency Converter, Time Zone Converter, Case Converter, Barcode Maker, Timer, Screen Recorder |

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Run Locally
```bash
npm install
npm run dev
```
The dev server starts at `http://localhost:3000`.

### Scripts
| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Remove the `dist/` build directory |

### Unit Tests
```bash
npx tsx --test src/utils/toolbook.test.ts
```

---

## Deploy on Vercel

ToolBasta is ready to deploy as a static Vite site with the included `vercel.json`:

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **Vercel**.
3. Leave the defaults as detected:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. No environment variables are required. Click **Deploy**.

`vercel.json` configures cache headers for immutable `/assets/*` bundles and always-fresh `sw.js`, `workbox-*.js`, `manifest.webmanifest`, and HTML files for reliable PWA updates.

---

## Tech Stack

- **UI & Build:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide icons
- **PWA & Offline:** `vite-plugin-pwa` (Workbox)
- **Documents & PDF:** `pdf-lib`, `pdfjs-dist`, `docx-preview`, `mammoth`, `xlsx`, `jszip`, `html2canvas`, `marked`
- **Media & Vision:** `@ffmpeg/ffmpeg`, `heic2any`, `gifenc`, `tesseract.js`, `qrcode`, `jsqr`, `jsbarcode`
- **Typography:** `@fontsource/atkinson-hyperlegible`, `@fontsource/patrick-hand`

---

## Project Structure

```text
├── public/               # Icons, manifest assets, FFmpeg & Tesseract static files
├── src/
│   ├── components/       # Header, OfflineBanner, PdfPagePreviews, SketchPrimitives
│   ├── hooks/            # PWA install & online-status hooks
│   ├── tools/            # Lazy-loaded tool modules grouped by category
│   │   ├── audio/
│   │   ├── daily/
│   │   ├── data/         # ZIP / Unzip & Colour Picker (shown under Daily)
│   │   ├── images/
│   │   ├── office/
│   │   ├── pdf/
│   │   ├── smart/
│   │   ├── to-pdf/
│   │   └── video/
│   ├── utils/            # Pure converters, renderers, layout helpers, and unit tests
│   ├── App.tsx           # Search, categories, navigation, theme, and text scale shell
│   ├── index.css         # Theme tokens, sketchbook UI styles, and mobile rules
│   ├── registry.ts       # Central registry of categories and all 71 tools
│   └── types.ts          # Shared TypeScript interfaces
├── index.html            # Entry HTML, metadata, viewport & PWA meta tags
├── vercel.json           # Vercel framework & caching configuration
└── vite.config.ts        # Vite + Tailwind + PWA build configuration
```

---

## Privacy Note

ToolBasta does not include analytics, tracking scripts, or server-side uploads. Every file is processed strictly in memory inside your browser tab.

---

Made by **Yakshit Ranga** · Live at [toolbasta.vercel.app](https://toolbasta.vercel.app)
