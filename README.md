# CV — Nam Tran

Online portfolio for Nam Tran, published with GitHub Pages: a QA automation
engineer moving into IT Helpdesk, with content taken directly from his CV.

## Site

- `index.html` — single-page portfolio: hero, about, skills, experience, projects, education and certifications, contact
- `css/styles.css` — styling in the visual language of Brittany Chiang's well-known
  portfolio ([brittanychiang.com](https://brittanychiang.com), MIT): dark navy palette,
  mint-green accent, numbered monospace sections, fixed social rails
- `js/main.js` — enhancements only: `/` command palette (also available from the
  header Search button), mobile navigation toggle, scroll-reveal and scrollspy
  (both respect `prefers-reduced-motion`), footer year

The design is re-implemented from scratch in plain HTML, CSS and JavaScript —
no build step, no external assets, no framework code copied.

## Enabling GitHub Pages

After merging this branch into `main`:

1. Open the repository on GitHub: **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **`main`** and folder **`/ (root)`**, then **Save**.
4. The site is published at `https://namthtran98.github.io/CV/`.

No Actions workflow is needed; the site is static.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```
