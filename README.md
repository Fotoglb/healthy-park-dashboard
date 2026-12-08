# Healthy Park Dashboard

A modern frontend dashboard for Healthy Park.

## Tech Stack

- Vue 3
- Vite
- Pinia
- Vue Router
- Tailwind CSS
- Axios

## Project Structure

```text
healthy-park-dashboard/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── composables/
│   ├── layouts/
│   ├── router/
│   ├── services/
│   ├── stores/
│   ├── utils/
│   ├── views/
│   ├── App.vue
│   └── main.js
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

## Text encoding

Keep source files in UTF-8. EditorConfig and workspace editor settings enforce this
for compatible editors. Run `npm run check:encoding` to detect invalid UTF-8,
replacement characters, and common double-encoding artifacts. This check also runs
before development, builds, and linting. It reports suspicious text without
automatically rewriting it.

Windows PowerShell 5.1 does not default to UTF-8 when reading files without a BOM.
Always use `Get-Content -Encoding UTF8` or
`[System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)`.
Use `apply_patch` for source edits; never read using the default encoding and then
save that text as UTF-8. This permanently stores the misdecoded characters.
If only terminal output looks garbled, inspect the source with an explicit UTF-8
reader before changing it. Do not rewrite healthy Arabic text to fix terminal output.
