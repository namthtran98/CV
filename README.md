# CV — Nam Tran

Online portfolio for Nam Tran, published with GitHub Pages: a QA automation
engineer moving into IT Helpdesk, with content taken directly from his CV.

## Site

- `index.html` — single-page portfolio: about, skills, projects, experience, education and certifications, contact
- `css/styles.css` — styling, responsive layout, dark-mode aware via `prefers-color-scheme`
- `js/main.js` — small enhancements only: mobile navigation toggle and footer year

No build step, no external assets — plain HTML, CSS and JavaScript.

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
