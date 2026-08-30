# shakthiprakashj.github.io

Personal portfolio of **Shakthi Prakash Jayashankar** — Master of Artificial Intelligence, RMIT University, Melbourne.

Live site: **https://shakthiprakashj.github.io**

## Stack

Pure static site — no build step, no framework. GitHub Pages serves it directly.

- `index.html` — single-page layout: hero, about, skills, projects, education, contact
- `styles.css` — dark vibrant theme, glassmorphism, scroll-driven animations
- `script.js` — particle network canvas, typing rotator, scroll reveals, project filtering, live star counts from the GitHub API

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Deploy

Push to the `main` branch of the `shakthiprakashj.github.io` repository — GitHub Pages publishes it automatically (Settings → Pages → Deploy from branch → `main`).
