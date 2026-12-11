# Easy As Idiom

Easy As Idiom is a static English–Chinese idiom translation research site. It
supports keyword search, aligned subtitle examples, KWIC views, data
visualisations, an idiom trainer, three interface languages, a project report,
a coding codebook, and an AI use declaration.

## Public site

The site is designed for GitHub Pages with `index.html` at the repository root.
All runtime content is static HTML, CSS, JavaScript, JSON, and image data. No
server, database, PHP, or Node backend is required to view the site.

## Local preview

Run a static file server from the repository root:

```powershell
python -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## Published pages

- `index.html`: main website
- `codebook.html`: coding codebook
- `ai-declaration.html`: AI use declaration
- `data/`: corpus and visualisation JSON files

The public GitHub Pages version uses a static notice in place of server-backed
feedback submission.
