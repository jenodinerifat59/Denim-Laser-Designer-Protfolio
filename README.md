# Shahidar — Professional Denim Laser Designer Portfolio

A fully responsive, single-page portfolio built for a denim laser designer.
The design uses a denim-blue palette, woven CSS textures, contrast-stitch
dividers, rivet accents and a subtle animated laser beam.

## Tech stack

- React 19 (JavaScript, no TypeScript) + Vite
- Tailwind CSS v4 via `@tailwindcss/vite` (theme tokens in `src/index.css`, **no** `tailwind.config.js`)
- Framer Motion for light scroll reveals and modal transitions
- Lucide React icons
- Google Fonts: Manrope (headings) + Poppins (body)
- EmailJS browser SDK (optional, with a working `mailto:` fallback)

## Setup

```bash
# 1. Install dependencies (this project is already scaffolded)
npm install

# 2. Start the dev server
npm run dev
```

If you are creating the project from scratch instead:

```bash
npm create vite@latest shahidar-portfolio -- --template react
cd shahidar-portfolio
npm install
npm install framer-motion lucide-react @emailjs/browser
npm install -D tailwindcss @tailwindcss/vite
```

Then add the Tailwind plugin to `vite.config.js`:

```js
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

And in `src/index.css`:

```css
@import "tailwindcss";

@theme {
  --color-denim: #246b9e;
  --color-sky: #58a6dc;
  --color-navy: #102b46;
  --color-mist: #f3f8fc;
  --font-heading: "Manrope", sans-serif;
  --font-body: "Poppins", sans-serif;
}
```

## Project structure

```text
src/
  components/
    Navbar.jsx, Hero.jsx, About.jsx, Skills.jsx, Portfolio.jsx,
    DesignCard.jsx, VideoCard.jsx, VideoModal.jsx, Education.jsx,
    Contact.jsx, Footer.jsx, SectionHeading.jsx, Reveal.jsx,
    AssetImage.jsx, Modal.jsx, BrandIcons.jsx, FloatingActions.jsx
  data/siteData.js        ← all editable content
  data/media.js           ← resolves image/video files with graceful fallbacks
  assets/images/
  assets/videos/
  App.jsx
  main.jsx
  index.css
public/
  favicon.svg
  og-image.png            ← social share card (1200×630)
  Shahidar-CV.pdf         ← replace with your real CV
```

After deploying, update the `og:image` and `twitter:image` tags in
`index.html` to the full URL (for example
`https://your-domain.com/og-image.png`) so social platforms can load the card.

`AssetImage.jsx`, `Modal.jsx`, `BrandIcons.jsx` and `FloatingActions.jsx` are
small shared helpers added to keep the components reusable and accessible.

## Where to put your files

```text
src/assets/images/shahidar-portrait.jpg
src/assets/images/jenologia-machine.jpg
src/assets/images/design-whisker.jpg
src/assets/images/design-vintage-wash.jpg
src/assets/images/design-3d-texture.jpg

src/assets/videos/laser-print-1.mp4   + laser-print-1-thumb.jpg
src/assets/videos/laser-print-2.mp4   + laser-print-2-thumb.jpg
src/assets/videos/laser-print-3.mp4   + laser-print-3-thumb.jpg

public/Shahidar-CV.pdf
```

Any missing image or video shows a clean denim-textured placeholder with a
label — never a broken asset. Videos are referenced through Vite's asset
pipeline, so just dropping the files in is enough.

## Editing content

Everything editable lives in **`src/data/siteData.js`**:

- `profile` — name, title, bio, years of experience, specialization, portrait
- `stats` — hero stats strip
- `skills` — seven skills and percentages
- `services` — laser artwork, whisker design, wash effects, file preparation
- `designs` — exactly 3 Photoshop samples (add more and the grid grows)
- `videos` — exactly 3 MP4 clips (add more and the grid grows)
- `education` — timeline entries + professional training
- `contact` — email, phone, WhatsApp, Facebook, LinkedIn, location
- `social` — footer social links
- `sections` — section headings and intro copy

Search for `PLACEHOLDER` in that file and replace the demo values (bio numbers,
education entries, contact details and video titles) with your real details.

## Contact form / EmailJS

1. Create a free account at <https://www.emailjs.com>.
2. Add an email service and a template using these variables:
   `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`.
3. Copy `.env.example` to `.env` and fill in:

```bash
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
```

4. Restart `npm run dev` after changing `.env`.

Until the keys are added, the form validates, shows a loading state and opens
the visitor's email client with the message pre-filled. A commented Formspree
alternative is included inside `handleSubmit` in `src/components/Contact.jsx`.

## Run & build

```bash
npm run dev       # local development
npm run build     # production build in /dist
npm run preview   # preview the production build
```

## Quality notes

- Mobile-first layouts with no horizontal scroll; tested at mobile, tablet and desktop widths.
- Semantic landmarks, alt text, visible focus styles, keyboard-trapped modals, Escape/backdrop close and a skip link.
- `prefers-reduced-motion` is respected by CSS and Framer Motion.
- Lazy-loaded images and `preload="metadata"` on videos.
- SEO + Open Graph meta tags and Person structured data in `index.html`.
