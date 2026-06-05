# NexusCorp Corporate Website

A fully responsive, production-ready corporate organisation website built with semantic HTML5, modern CSS3, and vanilla JavaScript. Designed for NexusCorp — a fictional global strategic consulting and technology solutions firm.

## 🌐 Live Demo

> Deploy to GitHub Pages, Netlify, or Vercel to get your live URL.

---

## 📁 Project Structure

```
nexuscorp-website/
├── index.html              # Home page
├── css/
│   └── style.css           # Complete design system & styles
├── js/
│   └── main.js             # All interactivity & animations
└── pages/
    ├── about.html          # About Us
    ├── services.html       # Services (6 practice areas)
    ├── projects.html       # Projects / Portfolio (filterable)
    ├── team.html           # Team & Leadership
    ├── news.html           # News & Blog
    ├── careers.html        # Careers & Job Listings
    ├── contact.html        # Contact Us (with form)
    ├── testimonials.html   # Client Testimonials
    ├── faqs.html           # FAQs (accordion)
    ├── privacy.html        # Privacy Policy
    └── terms.html          # Terms & Conditions
```

---

## 📄 Pages (12 Total)

| # | Page | Description |
|---|------|-------------|
| 1 | **Home** | Hero with typewriter effect, services overview, stats, testimonials preview, news preview, CTA |
| 2 | **About Us** | Company story, timeline, mission/vision/values, awards |
| 3 | **Services** | 6 practice areas with sticky sub-navigation: Strategy, Technology, Finance, Operations, People, ESG |
| 4 | **Projects** | 9 case studies with filterable categories and impact metrics |
| 5 | **Team** | Executive leadership profiles, senior consultants grid |
| 6 | **News & Blog** | Articles with sidebar (categories, newsletter, popular posts) |
| 7 | **Careers** | Job listings by department, hiring process, company culture |
| 8 | **Contact Us** | Functional contact form, global office locations |
| 9 | **Testimonials** | 9 detailed client testimonials with ratings and attribution |
| 10 | **FAQs** | Accordion FAQ across 5 categories (About, Services, Engagement, Pricing, Careers) |
| 11 | **Privacy Policy** | Full GDPR-compliant privacy policy with 11 sections |
| 12 | **Terms & Conditions** | Complete T&Cs with 11 clauses |

---

## ✨ Features

### Design & UI
- **Custom design system** with CSS variables for consistent theming
- **Dark luxury aesthetic** — deep black/charcoal with gold (#c9a84c) accents
- **Typography**: Syne (display) + DM Sans (body) from Google Fonts
- **Responsive grid system** — 4/3/2/1 column layouts adapting across breakpoints
- **Micro-animations**: fade-in on scroll, hover effects, page transitions

### Navigation
- Fixed navbar with scroll-triggered background blur
- Dropdown menus for Services section
- Active page highlighting
- Hamburger menu with animated mobile drawer
- Breadcrumb navigation on all inner pages

### Interactivity
- **Typewriter effect** cycling through key words on the hero
- **Counter animations** — numbers count up when scrolled into view
- **FAQ accordion** — smooth open/close with icon rotation
- **Portfolio filter** — filter projects by category
- **Contact form** — validation + simulated submission feedback
- **Newsletter form** — subscription confirmation
- **Cookie consent banner** — with localStorage persistence
- **Back to top button** — appears after scrolling 400px
- **Apply job modal** — triggered on Careers page

### SEO & Performance
- Semantic HTML5 structure (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Meta description and Open Graph tags on every page
- Descriptive `alt` attributes
- Page titles optimised for search
- Zero external JavaScript dependencies
- Minimal, optimised CSS (~600 lines)
- Google Fonts loaded via `@import` with display swap

---

## 🚀 Deployment

### Option 1 — GitHub Pages (Free)

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, select **Deploy from a branch**
4. Choose `main` branch and `/ (root)` folder
5. Click **Save** — your site will be live at `https://yourusername.github.io/repo-name/`

### Option 2 — Netlify (Recommended, Free Tier)

1. Go to [netlify.com](https://netlify.com) and sign up
2. Click **"Add new site" → "Import an existing project"**
3. Connect your GitHub repository
4. Set **Publish directory** to `/` (root)
5. Click **Deploy** — live in under 60 seconds

### Option 3 — Vercel (Free Tier)

1. Go to [vercel.com](https://vercel.com) and sign up
2. Click **"Add New → Project"**
3. Import your GitHub repository
4. No build configuration needed — click **Deploy**

---

## 🛠 Local Development

No build tools required. Simply open `index.html` in a browser.

For a local server (recommended to avoid CORS issues):

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code
# Install "Live Server" extension and click "Go Live"
```

Then visit `http://localhost:8000`

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `> 1024px` | Full desktop — 4-column grids, side-by-side layouts |
| `768px – 1024px` | Tablet — 2-column grids, footer 2×2 |
| `< 768px` | Mobile — single column, hamburger nav, stacked forms |
| `< 480px` | Small mobile — full-width buttons, reduced padding |

---

## 🎨 Design Tokens

```css
--black:    #0a0a0a    /* Page background */
--white:    #f5f3ee    /* Primary text */
--gold:     #c9a84c    /* Brand accent */
--charcoal: #1c1c1e    /* Card/section backgrounds */
--slate:    #2e2e33    /* Image placeholder backgrounds */
--mid:      #5a5a65    /* Secondary text */
--light:    #9a9aa5    /* Tertiary text / paragraphs */
```

---

## 📋 Assignment Compliance

| Requirement | Status |
|------------|--------|
| Home Page | ✅ |
| About Us | ✅ |
| Services | ✅ |
| Projects / Portfolio | ✅ |
| Team / Management | ✅ |
| News / Blog | ✅ |
| Careers | ✅ |
| Contact Us | ✅ |
| FAQs | ✅ |
| Testimonials | ✅ |
| Privacy Policy | ✅ |
| Terms and Conditions | ✅ |
| Responsive Design | ✅ Mobile + Tablet + Desktop |
| Modern UI/UX | ✅ Premium dark luxury design system |
| Functional Navigation | ✅ Dropdowns, mobile menu, breadcrumbs |
| Contact Form Integration | ✅ With validation & submission feedback |
| SEO-friendly Structure | ✅ Semantic HTML, meta tags, OG tags |
| Fast-loading Pages | ✅ Zero dependencies, optimised CSS/JS |

---

## 📦 Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, Animations
- **Vanilla JavaScript (ES6+)** — No frameworks or libraries
- **Google Fonts** — Syne + DM Sans

---

## 👤 Author

Built as a final project submission for the Corporate Website Development assignment (May 23, 2026).

© 2026 NexusCorp. All rights reserved.
