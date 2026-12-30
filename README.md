# Frugal With Seth — Website

Responsive, static website prepared for GitHub and Vercel.

## Publish

1. Extract this ZIP. Upload its contents (not the enclosing directory) to a GitHub repository.
2. Import that repository into Vercel. Framework preset: **Other**. No build command needed. Output directory: project root.
3. Connect your desired domain in Vercel after reviewing the preview.

## Pages

- `index.html`: Homepage featuring coast hero, latest video, travel topics, About Seth and newsletter.
- `about.html`: Seth's story.
- `videos.html`: YouTube feature and channel link.
- `resources.html`: Travel-tip categories.
- `contact.html`: Contact form.

The newsletter form appears only on the homepage (`/#newsletter`) and the contact form only on `/contact`. Other pages link to them from the header and footer.

## Update the featured video

Replace `C8rj8Rt1wAU` in `index.html` and `videos.html` with the new YouTube video ID. The featured video is currently **manually curated**; it does not automatically update upon a new upload. In `videos.html`, also update the `VideoObject` block in the head (name, description, thumbnail, upload date, length and embed link).

## Forms

The GHL newsletter iframe uses form ID `gMBdgS7zAOevqR2bqvjG` and loads GoHighLevel's form embed script. Test the form, opt-in consent, subscription workflow, thank-you action and mobile iframe before launch. The heading is provided outside the embedded form.

## Imagery

- Seth's own photos are in `assets/photos/` (cropped and compressed for the web), plus `assets/seth-japan.jpg`.
- The homepage hero is `assets/photos/seth-coast.webp`, set in `styles.css` (desktop and small-screen rules) and preloaded in `index.html`.
- Pages load the `.webp` copies of photos, previews, and the Wayfinder logo, plus `assets/logo-small.png`. The `.jpg`/`.png` originals are kept as sources, so make a new `.webp` whenever you change one. Images are cached for a day.
- Both supplied logos are local in `/assets`.

## Launch checklist

- Confirm rights/authorization for all photos used.
- Confirm embedded YouTube video and GHL form both work on live HTTPS domain.
- Approve Seth's first-person copy and newsletter claims.
- Verify privacy policy/terms and unsubscribe/consent requirements before collecting emails; add appropriate footer links when available.
- Verify Wayfinder credit and link.
- Replace generic / contact page with an actual email or contact form if Seth supplies one.


## Legal pages (October 29, 2026)
Added `/privacy-policy`, `/terms-of-service`, `/sms-opt-in-policy`, and `/anti-spam-policy`, linked from every page footer. These routes are directories containing `index.html` to support clean URLs on Vercel. Review actual SMS opt-in form checkbox language, STOP/HELP support, analytics/cookie configuration, physical mailing address requirements for email, vendor practices, and legal identity prior to publication. This release does not modify the embedded GHL form or establish SMS consent by itself.

## Articles

Articles live at `/articles` (`articles/index.html`). Each article is its own page at `/articles/<slug>` (`articles/<slug>.html`).

To add an article:

1. Copy `templates/article.html` to `articles/<slug>.html`, using a short lowercase slug with dashes, e.g. `articles/iceland-on-a-budget.html`.
2. Replace the title (in `<title>`, the `og:title` tag and the `<h1>`), the description tags, `article-slug` in the `og:url` and canonical tags, the category, date and reading time, and the article body.
3. Put photos in `assets/articles/` and point the cover and any inline images at them. Delete the cover `<img>` if the article has none.
4. In `articles/index.html`, copy the commented article card template to just after the comment (newest first) and fill it in. Add the article to the `blogPost` list in the page's JSON-LD too.
5. Add the article to `sitemap.xml`.

`articles/gowild-pass-worth-it.html` is a finished example with a quick answer box, tables, a table of contents, FAQ and JSON-LD. The FAQ answers are repeated word for word in the JSON-LD, so edit both. The pages set `<base href="/">`, so links to a section need the full path, like `/articles/<slug>#faq`.

`templates/` is listed in `.vercelignore`, so the template is never published.
