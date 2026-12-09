# BIQlikJufa.ca

Marketing website for **BI Qlik Jufa**, a Qlik and business intelligence consulting and training firm in the Greater Toronto Area. The site is plain HTML/CSS/JS with no build step, in English and French.

## Structure

| English | French | Purpose |
|---|---|---|
| `index.html` | `fr/index.html` | Home |
| `services.html` | `fr/services.html` | Consulting services |
| `training.html` | `fr/formation.html` | Course catalogue |
| `clients.html` | `fr/clients.html` | Clients and example engagements |
| `about.html` | `fr/a-propos.html` | About |
| `contact.html` | `fr/contact.html` | Contact form (FormSubmit, emails bi@biqlikjufa.ca) |
| `thank-you.html` | `fr/merci.html` | Form success page |
| `404.html` | `fr/404.html` | Not found |

Shared styles are in `assets/css/styles.css` (colours are CSS variables at the top). Behaviour (mobile menu, scroll effects) is in `assets/js/main.js`.

The header and footer are repeated in every page. When you change the nav, email, or phone number, update all 16 HTML files (search and replace works well).

## Run locally

```sh
npx serve .
```

Then open http://localhost:3000. Pages use root-relative paths (`/assets/...`), so opening the files directly with `file://` will not load the styles.

## Deploy (Netlify)

1. In Netlify, choose **Add new site → Import from Git** and pick this repo. Leave the build command empty and set the publish directory to `.`.
2. Add the custom domain `biqlikjufa.ca`.

## Contact form

The contact forms use [Netlify Forms](https://docs.netlify.com/forms/setup/): Netlify detects the `data-netlify` forms at deploy time and stores each submission (forms `contact` and `contact-fr`). To have enquiries emailed to bi@biqlikjufa.ca, in the Netlify dashboard enable form detection (Project configuration → Forms), redeploy, then add an email notification under Forms → Form notifications for each form. After sending, visitors land on `/thank-you.html` or `/fr/merci.html` (the form's `action`).

## Before launch: replace placeholders

- [ ] Email `bi@biqlikjufa.ca` and phone `+1 (416) 303-7888` (header, footer, contact pages)
- [ ] LinkedIn URL (footer)
- [ ] Testimonials and example engagements (marked with orange "Placeholder" labels)
- [ ] Founding story, team bios and photos (about pages)
- [ ] Course dates and pricing, if you want to publish them
- [ ] Review of the French copy by a native speaker
- [ ] Check that each listed client is comfortable being named publicly
