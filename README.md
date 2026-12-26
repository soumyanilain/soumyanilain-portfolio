# Soumyanil Ain — Portfolio Website

**Live site:** <https://soumyanilain-portfolio.netlify.app>

My personal portfolio. The layout is modeled on corporate executive bio pages: a photo-and-summary hero, then sections for my background, experience and projects. It's plain HTML, CSS and vanilla JavaScript modules with no framework and no build step. It's hosted on Netlify and redeploys automatically whenever I push to `main`.

## What's on the site

- **Hero:** photo, current role, location, contact, LinkedIn and GitHub
- **About:** a short bio covering PwC, my MS at UNC Charlotte and what I'm looking for next, with quick-fact cards and the roles I'm open to
- **At a glance:** areas of focus, education and certifications (AWS Cloud Practitioner, Azure Fundamentals)
- **Experience:** a timeline, newest first, with current roles highlighted: Graduate Teaching Assistant at UNC Charlotte, MS in Computer Science, and three years at PwC Acceleration Centers
- **Selected work:** equal-size cards, each with a screenshot of the live site, a headline number, and live demo and GitHub links. Filter buttons narrow the list to AI & ML, Full-stack, Data, Cloud & DevOps or Embedded.
  - [Resume Matcher](https://resume-matcher.graydune-a427ccde.eastus.azurecontainerapps.io): team project that ranks 111,199 LinkedIn postings against an uploaded resume with Apache Spark (PySpark, MLlib, Structured Streaming), deployed on Azure Container Apps ([code](https://github.com/soumyanilain/resume-job-matcher-spark))
  - [Sourcebook — NotebookLM Clone](https://notebooklm-clone-wbot2pofva-uc.a.run.app): RAG app with cited answers, reports, quizzes and flashcards (Python, ChromaDB, Gradio), deployed to Google Cloud Run with GitHub Actions ([code](https://github.com/soumyanilain/notebooklm-clone))
  - [MotionLCM](https://huggingface.co/spaces/soumyanilain/MotionLCM): real-time text-to-motion generation (ECCV 2024), on Hugging Face Spaces
  - [MatchTARA](https://matchtara.netlify.app/): full-stack TA/RA hiring platform (React, Node.js, PostgreSQL, Prisma)
  - [Netflix Viewing Behavior](https://observable-prep-work.observablehq.cloud/netflix-viewing-behavior-analysis): interactive EDA dashboard (Observable, D3.js)
  - [Tableau Portfolio](https://public.tableau.com/app/profile/soumyanil.ain/vizzes): five public workbooks of business analytics dashboards
  - [Ember RTOS](https://soumyanilain.github.io/ember-rtos/): preemptive real-time kernel for ARM Cortex-M3 (C, ARM assembly) ([code](https://github.com/soumyanilain/ember-rtos))
  - [Cortex-M3 Simulator](https://soumyanilain.github.io/cortex-m3-sim/): ARM processor simulator with an in-browser debugger (C++17, WebAssembly) ([code](https://github.com/soumyanilain/cortex-m3-sim))
- **Toolkit:** skills in seven groups: languages, frameworks, generative AI & RAG, machine learning, cloud & DevOps, data & visualization, and embedded systems
- **Contact:** a panel with an email button and my GitHub and LinkedIn. I'm seeking 2027 New Grad and Spring 2027 Co-op roles.

## Features

- **Five color themes and dark mode:** Forest green (default), Orange, Blue, Burgundy and Charcoal, each in light and dark. The palette menu has an Auto / Light / Dark switch; Auto follows the visitor's device setting. Both choices are saved in the browser and applied before the page paints, so there's no flash.
- **"Ask AI" chat:** a real AI (Groq, through a Netlify Function) that answers questions about my experience, projects, stack and job search from the facts in `js/chat/knowledge.js`. If the AI isn't reachable it falls back to built-in keyword answers, so it never breaks.
- **Fit check:** "Is he a fit for my role?" in the chat, or "Check my fit for your role" in the contact panel. Paste a job description and the AI lists matches, gaps and the projects worth opening. If the AI isn't reachable, a keyword comparison runs in the browser instead.
- **Role links:** the same site with the most relevant projects, skills and intro first. Nothing is hidden.
  - [`?role=embedded`](https://soumyanilain-portfolio.netlify.app/?role=embedded) for embedded and firmware
  - [`?role=ai`](https://soumyanilain-portfolio.netlify.app/?role=ai) for AI, ML and RAG
  - [`?role=data`](https://soumyanilain-portfolio.netlify.app/?role=data) for data engineering and analytics
  - [`?role=cloud`](https://soumyanilain-portfolio.netlify.app/?role=cloud) for cloud, DevOps and SRE
  - [`?role=fullstack`](https://soumyanilain-portfolio.netlify.app/?role=fullstack) for software engineering and full-stack
- **Preview clips:** hovering a project card plays a short silent clip of the live app. Clips download only on hover, and are off on touch screens and for visitors who prefer reduced motion.
- **Wake-up notes:** demos on free hosting that sleep when idle (Resume Matcher, Sourcebook, MatchTARA) say how long the first load can take
- **Scroll extras:** a progress bar along the top, a back-to-top button, and a nav bar that hides while scrolling down
- **Cards throughout:** every section uses the same card style as the projects. Cards fade in as you scroll to them (off for visitors who prefer reduced motion), and project cards can be filtered by area
- **Responsive:** works from wide desktops down to phones
- **"Page updated" date:** a small info button in the footer; click it to see when the site was last published. The date is stamped automatically on every deploy.
- **Search and link previews:** meta and Open Graph tags with a 1200×630 share image, structured data for my profile, `robots.txt` and `sitemap.xml`
- **Custom 404 page** in the site's style, for any address that doesn't exist
- **Fast and accessible:** right-sized WebP images and a small favicon set. Lighthouse scores 97 / 100 / 100 / 100 on mobile and 100 across the board on desktop (performance, accessibility, best practices, SEO), and text passes contrast checks in every theme, light and dark

## Tech

HTML · CSS (custom properties, grid) · JavaScript ES modules · IBM Plex fonts · Netlify (hosting + one serverless function) · Groq

## Project structure

```
├── index.html                  The whole page: content, meta tags, structured data
├── 404.html                    Page shown for addresses that don't exist (uses /-rooted paths)
├── favicon.ico                 Browser tab icon for browsers that ask for /favicon.ico
├── robots.txt                  Crawler rules + sitemap location
├── sitemap.xml                 Single-page sitemap
├── netlify.toml                Netlify settings: publish folder, the date-stamp build step, functions folder
├── netlify/
│   └── functions/
│       └── chat.mjs            "Ask AI" backend at /api/chat: sends the chat to Groq with my facts
├── scripts/
│   └── stamp-updated-date.sh   Writes the deploy date into the page, structured data and sitemap
├── assets/
│   ├── profile.jpg             Hero photo, original (fallback for old browsers, structured data)
│   ├── profile-*.webp          Hero photo in three sizes; the browser picks the right one
│   ├── og-image.jpg            1200x630 share image for LinkedIn, Slack, X and iMessage previews
│   ├── icons/                  Browser tab icon (full photo) and the iPhone home-screen icon (also the chat avatar)
│   ├── clips/                  Short silent clips of each live project (800x360 MP4), played on hover
│   └── projects/               Screenshots of each live project at 960x600, plus 640px versions for smaller screens
├── css/                        Loaded in this order from index.html
│   ├── base.css                Color tokens, theme variants, reset, typography
│   ├── layout.css              Nav, hero, footer
│   ├── components.css          Theme picker, buttons, scroll bar, back-to-top
│   ├── sections.css            About, glance, experience timeline, projects, toolkit, contact
│   ├── widgets.css             AI chat widget
│   └── responsive.css          Every screen-size rule plus reduced motion (loaded last so it wins)
├── js/
│   ├── main.js                 Entry point, starts every feature below
│   ├── themePicker.js          Color theme + Auto/Light/Dark switch, saved preferences
│   ├── scrollFx.js             Progress bar + hide-on-scroll nav
│   ├── backToTop.js            Back-to-top button
│   ├── reveal.js               Card entrance animation (project cards and anything with class="reveal")
│   ├── roleView.js             ?role= links: project order, toolkit order and intro for each role
│   ├── previewClips.js         Plays a project's clip while its card is hovered
│   ├── projectFilter.js        Project filter buttons, their counts and the About project count
│   ├── footerUpdated.js        Footer info button that reveals the "Page updated" date
│   ├── chat.js                 Chat widget controller
│   └── chat/
│       ├── config.js           Chat mode (proxy on the live site) and its settings
│       ├── knowledge.js        Facts about me that the AI uses (also bundled into the Netlify Function)
│       ├── api.js              Response logic, including the keyword fallback answers
│       ├── fitLocal.js         Fit check by keyword, for when the AI isn't reachable
│       └── ui.js               Message rendering helpers
```

## Running locally

The JavaScript uses ES module imports, so double-clicking `index.html` (a `file://` URL) won't run the scripts. Serve the folder instead:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. `npx serve` or the VS Code Live Server extension work too.

If JavaScript fails to load, all the content still shows; you just lose the animations, themes and chat.

A plain local server has no Netlify Functions, so the chat uses its keyword answers there. To try the real AI locally, run `npx netlify dev` with `GROQ_API_KEY` set.

## Updating the site

| To change... | Edit |
|---|---|
| Hero, about, experience, projects, contact | `index.html` |
| Add a project card | `index.html`: copy a card in `#projects`, set its `data-categories` (`ml`, `fullstack`, `data`, `cloud`, `embedded`) and add a 960x600 screenshot to `assets/projects/`. The filter counts and the "live projects" number in About update themselves. |
| Clip on a project card | An MP4 in `assets/clips/`, named in `data-clip` on the card's `.project-shot` link |
| Role links | `ROLES` in `js/roleView.js` (uses the `data-project` and `data-toolkit` ids in `index.html`) |
| Fit check | `FIT_RULES`, `SOURCES` and `PROJECT_URLS` in `netlify/functions/chat.mjs`, and the skill lists in `js/chat/fitLocal.js` |
| Icons used in several places | The icon sprite at the top of `<body>` in `index.html` (`#icon-github`, `#icon-linkedin`, `#icon-mail`, `#icon-arrow`) |
| Layout on smaller screens | `css/responsive.css`, ordered from widest to narrowest screen |
| Timeline look | `css/sections.css` (`.timeline-*`), plus the phone layout in `css/responsive.css` |
| Theme colors or the default theme | `css/base.css` (`--accent`, `--accent-dark`, `--accent-tint`, `--highlight`, `--accent-light`, `--accent-deep`) and `DEFAULT_THEME` in `js/themePicker.js` |
| Dark mode colors | `css/base.css`, the `:root[data-mode="dark"]` blocks (neutrals plus lighter accents for each theme) |
| Wake-up note on a project card | `index.html`: the `<p class="project-wake">` line above the card's links |
| Share image | `assets/og-image.jpg` (1200x630); if you rename it, update `og:image` and `twitter:image` in the `<head>` |
| What the chat knows | `js/chat/knowledge.js` **and** the fallback answers in `js/chat/api.js` |
| Chat quick-question buttons | `index.html`, search for `chat-suggestion` |
| Search result / link preview text | The `<head>` of `index.html` |

When something about me changes, update `knowledge.js` (what the AI knows) and, for anything important, the matching fallback answer in `api.js`.

## Deploying

Netlify is connected to this repo, so every push to `main` goes live in about 30 seconds. The only build step is `scripts/stamp-updated-date.sh`, which sets the "Page updated" date, the structured-data `dateModified` and the sitemap `<lastmod>` to the deploy date (US Eastern). You never need to edit those dates by hand:

```bash
git add .
git commit -m "Describe the change"
git push
```

## AI chat setup

The chat runs in **`proxy`** mode (`js/chat/config.js`): the browser posts the conversation to `/api/chat`, and `netlify/functions/chat.mjs` asks Groq using the facts in `knowledge.js`. The Groq key stays on Netlify and never reaches the browser.

One-time setup in Netlify: **Site configuration → Environment variables → Add a variable**, key `GROQ_API_KEY`, value your key from <https://console.groq.com/keys>. Then trigger a redeploy (Deploys → Trigger deploy). Optional: `GROQ_MODELS`, a comma-separated list of models to try in order (default: `openai/gpt-oss-120b`, `openai/gpt-oss-20b`). Groq retires models now and then, so check its [deprecations page](https://console.groq.com/docs/deprecations) if answers get worse.

Guardrails in the function: it only answers requests from pages on this site, sends at most the last 12 messages (1,000 characters each), caps replies at 900 tokens (6,000 characters and 2,000 tokens for a fit check), sticks to questions about me, and tries the next model if one is rate-limited or retired. Until the key is set, or whenever Groq can't be reached, visitors get the keyword answers from `api.js` instead of an error.

The other modes are still there: **`fallback`** (keyword answers only, no network) and **`direct`** (the browser calls Anthropic with a key in `config.js`; for local testing only, never deploy it).

## Contact

Soumyanil Ain · [soumyanilain@gmail.com](mailto:soumyanilain@gmail.com) · [LinkedIn](https://www.linkedin.com/in/soumyanilain) · [GitHub](https://github.com/soumyanilain)

© 2026 Soumyanil Ain
