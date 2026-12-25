# anekplastics.com

Static website for Anek Industrial Plastics, built with [Eleventy](https://www.11ty.dev/) and hosted free on GitHub Pages. Every push to `main` rebuilds and publishes the site automatically (see `.github/workflows/deploy.yml`).

## Common edits

| Task | File |
|---|---|
| Add / edit / remove a product | `src/_data/products.json` |
| Phone, email, address, WhatsApp | `src/_data/site.json` |
| Home page text | `src/index.njk` |
| About Us text | `src/about.njk` |
| Colours, fonts, layout | `src/assets/css/style.css` |
| Images | `src/assets/img/` (use `.webp`, max ~1600 px wide) |

### Adding a product

Add an entry to `products.json` (top level = a menu category). To nest products under a category, put them in its `children` list – any depth works. The menu, category pages, product pages, breadcrumbs and `sitemap.xml` all update automatically.

```json
{
  "slug": "hdpe-coils",
  "name": "HDPE Coils",
  "short": "One line shown on cards and in the menu.",
  "description": "Two or three lines shown on the product page.",
  "image": "/assets/img/p-hdpe-coils.webp",
  "zoom": "/assets/img/p-hdpe-coils-lg.webp",
  "brochure": "/assets/pdf/hdpe-coils.pdf",
  "features": ["Feature 1", "Feature 2"],
  "specs": { "Size range": "20–110 mm", "Material": "PE100" },
  "applications": ["Water supply"],
  "children": []
}
```

`body` (optional) is a list of paragraphs shown on the product page instead of `description`; you can use `<strong>bold</strong>` inside them. `description` is still used for Google.

`specTable` (optional) shows a spec table with one column per model, in place of `specs`:
`"specTable": {"models": ["P110", "P160"], "rows": [["Welding range", "40–110", "50–160"]]}`

`compatible` (optional) adds a list under Applications, e.g. `"compatible": {"title": "Compatible to Weld Below Brand Fittings", "items": ["KPS", "OPW"]}`

`seoTitle` / `seoDescription` (optional) override the Google title and description for a page without changing its visible name.

`faq` (optional) adds a Frequently Asked Questions section (and Google FAQ data): `"faq": [{"q": "Question?", "a": "Answer."}]`

`sizeChart` (optional) adds a size table below the specs: `{"title": "…", "columns": ["ID (mm)", "Length"], "rows": [["75", "6 m"]], "note": "…"}`

`zoom` (optional) is a larger photo shown when the product image is clicked; without it the normal image is enlarged.

`slug` becomes the page address (`/products/hdpe-coils/`) – lowercase, hyphens, never change it once live.

## Contact form

The form sends enquiries through Web3Forms (`site.json → formKey`), which emails them to sales@anekplastics.com. The access key is safe to keep public.

## Run locally

```
npm install
npm start      # http://localhost:8080
```
