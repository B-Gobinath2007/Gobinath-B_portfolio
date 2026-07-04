# Gobinath B — Portfolio Website

A premium personal portfolio for Gobinath B, AI & ML Engineer and Full Stack Developer.

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React Icons
- react-intersection-observer

## Local Development

```bash
npm install
npm run dev
```
Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to GitHub
2. Go to https://vercel.com → New Project → Import your repo
3. Framework: Vite — click Deploy ✅

## Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

Or drag the `dist/` folder to https://app.netlify.com/drop

## Folder Structure

```
gobinath-portfolio/
├── public/
│   └── resume_Gobinath_B.pdf
├── src/
│   ├── assets/images/index.js   ← All photos & certs embedded
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollToTop.jsx
│   ├── data/portfolio.js        ← Edit your info here
│   ├── hooks/useScrollProgress.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Updating Content

All personal data is in **`src/data/portfolio.js`** — edit that file to update any text, projects, or experience entries.
