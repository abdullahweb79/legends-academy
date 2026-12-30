# LEGENDS ACADEMY — Website

A premium, fully responsive, static public website for LEGENDS ACADEMY, a tuition
academy. Built with plain HTML, CSS and JavaScript — no build tools, frameworks,
or backend required — so it deploys directly to GitHub Pages for free.

**This is a public-facing marketing website only.** It does not include a
login system, student management, fee management, attendance tracking, or a
database, by design.

## Technologies

- HTML5 (semantic markup)
- CSS3 (custom properties / design tokens, no framework)
- Vanilla JavaScript (no dependencies)
- Google Fonts: Playfair Display (headings) + Inter (body)

## Folder Structure

```
legends-academy/
├── index.html              ← the entire one-page site (anchor navigation)
├── css/
│   └── style.css           ← all styling and design tokens
├── js/
│   └── script.js           ← site config + interactivity (see below)
├── images/
│   ├── logo/                ← academy logo + favicon
│   ├── founder/              ← founder / director photo
│   └── og-image/              ← social share preview image
├── sitemap.xml
├── robots.txt
└── README.md
```

A one-page architecture with anchor navigation (`#about`, `#classes`, etc.)
was used instead of separate pages, since it gives visitors faster access to
every section while keeping full SEO support (semantic headings, meta tags,
JSON-LD, sitemap).

## Editing Site Content

### 1. Academy name, tagline & wording
Edit the text directly inside `index.html`. Section headings and copy are
clearly commented and grouped (Hero, About, Classes, Subjects, Why Us,
Testimonials, Contact, Footer).

### 2. Phone, WhatsApp, email, address, opening hours
All contact details are centralized in **one place** so you never have to
hunt through the HTML: open `js/script.js` and edit the `ACADEMY_CONFIG`
object at the top of the file.

```js
const ACADEMY_CONFIG = {
  phone: "0370 7893891",
  whatsapp: "",              // add in international format, digits only, e.g. "923707893891"
  email: "abdullahcs093@gmail.com",
  address: "123 Example Street, Your City",
  hours: "Mon–Sat, 9:00 AM – 7:00 PM",
  formEndpoint: "",           // optional Formspree/other endpoint
  social: { instagram: "", facebook: "", youtube: "" }
};
```

Leaving any field blank automatically hides it on the site (e.g. no
WhatsApp number = no WhatsApp button; no social links = no social icons).

### 3. Replacing the logo
Replace `images/logo/logo.svg` with your real logo file. If you'd rather use
a PNG/JPG, add it to `images/logo/` and update the `<img src="...">`
references in the header, mobile menu, and footer inside `index.html`, plus
the favicon `<link>` tags in `<head>`.

### 4. Replacing the founder / director photo
Replace `images/founder/founder-placeholder.svg` with a real photo, ideally
named `images/founder/founder.jpg`, and update the corresponding `<img
src="...">` in the "Meet the Founder" section of `index.html`. Then replace
the `[Founder Name]`, role, and introduction placeholder text in the same
section.

### 5. Hero & about section design
The hero and About sections are intentionally photo-free — they use the
academy logo and typography only. The only photograph on the site is the
founder/organiser portrait (see below). If you'd like a photo back in the
hero or About section later, add an `<img>` inside `.hero-panel` or the
About column in `index.html`.

### 6. Editing SEO metadata
All SEO tags live at the top of `index.html` inside `<head>`:
- `<title>` and `<meta name="description">`
- `<link rel="canonical">` — update once you have a final domain
- Open Graph / Twitter tags
- The `EducationalOrganization` JSON-LD block (fill in phone, email,
  address, and social profile URLs once available)

Also update `sitemap.xml` and `robots.txt` with your final site URL.

### 7. Testimonials & results sections
The Testimonials section currently contains **placeholder** quotes clearly
marked for replacement. Do not publish the site with fake testimonials —
replace them with genuine student/parent feedback, or delete the section
(`<section ... id="testimonials">`) if you don't have any yet.

## Deploying to GitHub Pages

1. Create a new GitHub repository and upload the contents of this folder.
2. Go to your repository's **Settings → Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then **Save**.
5. GitHub will publish your site at `https://<your-username>.github.io/<repo-name>/`.
6. Update `index.html`'s canonical/OG URLs, `sitemap.xml`, and `robots.txt`
   with that final URL (or your custom domain, if you add one later).

## Notes on Honesty & Accuracy

Per the project brief, this site intentionally avoids inventing any student
numbers, results, awards, teacher bios, testimonials, or contact details.
Every such area is marked with an editable placeholder — please replace
placeholders with verified information before publishing, and hide any
section you don't yet have real content for (Results/Achievements and
Testimonials are the two most likely candidates).


## Live demo

> **Live demo:** [Add the deployed URL here after deployment has completed and the site has been tested.]

This placeholder is intentional. Do not publish an unverified URL. For server-backed applications, deploy the backend and database before adding a public demo link.
