# Ashika S.S — Portfolio

A modern, animated personal portfolio built with React. Yellow + blue
gradient theme, scroll-reveal animations, a light/dark toggle, and a
fully responsive layout.

## Run it locally

You'll need [Node.js](https://nodejs.org) (v16+) installed.

```bash
npm install
npm start
```

This opens the site at `http://localhost:3000` with hot-reload enabled.

To create an optimized production build:

```bash
npm run build
```

The output goes to the `build/` folder, ready to deploy to Netlify,
Vercel, GitHub Pages, or any static host.

## Project structure

```
src/
  components/
    Navbar.js / Navbar.css         Sticky nav, mobile menu, theme toggle
    Hero.js / Hero.css             Landing section with parallax graphic
    Squiggle.js                    Signature hand-drawn underline mark
    About.js / About.css           Intro + quick-fact chips
    Skills.js / Skills.css         Code & design skill groups
    Experience.js / Experience.css Timeline: internship + workshops
    Achievements.js / Achievements.css  Paper presentation spotlight
    Projects.js / Projects.css     Placeholder project cards
    Contact.js / Contact.css       Contact info + animated form
    Footer.js / Footer.css
    Reveal.js                      Scroll-reveal wrapper component
  hooks/
    useScrollReveal.js             IntersectionObserver hook
  App.js / App.css                 Composes all sections, holds theme state
  index.js / index.css             Entry point + design tokens & resets
```

## Things to personalize before publishing

A few sections use clearly-marked placeholder content since exact
details weren't provided — search the code for `TODO` comments:

- **Experience.js** — add the real internship title/company and the
  two workshop topics/dates.
- **Achievements.js** — add your paper's title and a short summary.
- **Projects.js** — replace the three placeholder cards with your
  actual projects (title, description, tags, and links).
- **Contact.js** — swap in your real email, phone number, and social
  links (LinkedIn, GitHub, Instagram, Behance).
- The contact form currently just shows a confirmation message in the
  UI. To actually receive messages, wire it up to a service like
  [EmailJS](https://www.emailjs.com/) or [Formspree](https://formspree.io/).
- **Hero.js** — the circular "AS" monogram is a placeholder avatar.
  Swap it for an `<img>` of your photo if you'd like.

## Customizing the design

All colors, fonts, spacing, and radii are defined as CSS custom
properties at the top of `src/index.css` — change a value there and
it updates everywhere. Dark mode overrides live in the `[data-theme='dark']`
block right below it.
