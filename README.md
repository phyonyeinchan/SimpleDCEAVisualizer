# Simple DCEA Visualizer

## Overview
A premium, dark‑theme web application that visualises **Distributional Cost‑Effectiveness Analysis (DCEA)** results for health interventions.  It lets clinicians and health‑economists explore the cost and QALY differences of **Catheter Ablation** vs **Medical Therapy** across age strata.

- **Built with**: HTML, CSS (glassmorphism, dark‑mode), JavaScript, and Chart.js.
- **No build step** – just open `index.html` on a web server.
- **Responsive** and works on desktop and mobile.

## Features
- Interactive dropdowns for **intervention** and **outcome** selection.
- Bar chart that updates instantly.
- Dynamic summary box showing average values.
- SEO‑friendly meta tags and high‑quality typography (Inter font).

## Project Structure
```
SimpleDCEAVisualizer/
├─ index.html          # Main page (English UI)
├─ style.css           # Premium dark theme with glassmorphism
├─ script.js           # Chart.js logic & UI handlers
├─ README.md           # You are reading it!
├─ sample_data.json    # Example DCEA dataset (optional)
└─ .gitignore          # Common ignores
```

## Getting Started
1. **Clone / copy the repository** to your machine.
2. **Install a simple static server** (if you don’t have one):
   ```bash
   npm install -g serve   # one‑time global install
   ```
   *Or use the built‑in `npx serve` without installing globally.*
3. **Run the app locally**:
   ```bash
   npx -y serve ./
   ```
   This will start a server (usually on http://localhost:3000). Open the URL in a browser.
4. **Open `index.html` directly** – the app works without a server for quick preview, but Chart.js may request assets that need a server context.

## Deploying to Vercel (free & instant)
1. Sign‑up / login at https://vercel.com.
2. Import the GitHub repository (or push a new repo containing these files).
3. Vercel detects a static site and deploys automatically.
4. Your live URL will be something like `https://simple-dcea-visualizer.vercel.app`.

## Customising the Data
- Edit `sample_data.json` or the `dceaData` object in `script.js` to reflect your own cost/QALY numbers.
- For a **dynamic data load**, replace the hard‑coded `dceaData` with a `fetch('./sample_data.json')` call.

## License & Credits
- © 2026 Dr. Phyonyeinchan – All rights reserved.
- Chart.js is licensed under the MIT License.
- Google Fonts – Inter.

---
*Built with the Google Antigravity IDE and the GPT‑OSS 120B model.*
