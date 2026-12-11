# Ruth Rovel — ISE Student Portfolio

A responsive React portfolio built with Vite.

## Requirements
- Node.js (LTS)
- Git (optional, for GitHub publishing)

## Run locally
1. Extract this ZIP.
2. Open the extracted `ruth-rovel-portfolio` folder in VS Code.
3. Open Terminal in VS Code.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Before publishing
Update `src/main.jsx`:
- Replace `YOUR_EMAIL@example.com` with your professional email.
- Confirm the LinkedIn and GitHub URLs.
- Confirm the current internship title, organisation and responsibilities.
- Confirm the showcase award wording or remove it if it is not relevant.
- Add a CV PDF named `Ruth-Rovel-CV.pdf` to the `public` folder, or remove the CV link.
- Add approved project screenshots / a project repository link if available.

## Build check
```bash
npm run build
```

## Publish
Push the project to GitHub, then import that repository into Vercel. Use the default Vite settings:
- Build command: `npm run build`
- Output directory: `dist`
