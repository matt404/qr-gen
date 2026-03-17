# QR Code Generator

A simple, dark-themed QR code generator built with React, TypeScript, and React Bootstrap.

## Supported QR Types

- **URL** — web links with automatic `https://` prepending
- **WiFi** — network credentials (SSID, password, WPA/WEP/None)
- **vCard** — contact cards in vCard 3.0 format
- **Email** — `mailto:` links with optional subject and body
- **SMS** — `smsto:` links with optional message
- **Plain Text** — any arbitrary text

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check and build for production |
| `npm test` | Run all tests |
| `npm run lint` | Lint with ESLint |
| `npm run preview` | Preview production build |

## Tech Stack

- React 19 + TypeScript
- Vite
- React Bootstrap (dark theme)
- qrcode.react — QR code rendering
- html-to-image — PNG export
- Vitest + React Testing Library — testing
- fast-check — property-based testing

## Project Structure

```
src/
├── types.ts          # Shared type definitions
├── encoders.ts       # Pure encoding functions per QR type
├── validators.ts     # Pure validation functions per QR type
├── components/
│   ├── TypeSelector.tsx    # QR type picker
│   ├── InputForm.tsx       # Form container (routes to sub-forms)
│   ├── PreviewPanel.tsx    # Live QR code preview
│   ├── DownloadButton.tsx  # PNG download
│   └── forms/              # Type-specific input forms
│       ├── UrlForm.tsx
│       ├── WifiForm.tsx
│       ├── VCardForm.tsx
│       ├── EmailForm.tsx
│       ├── SmsForm.tsx
│       └── PlainTextForm.tsx
├── App.tsx
└── main.tsx
```
