# Dr. Afra Askar Ibrahim — Website

Static website (HTML + CSS + JavaScript). No build step, works on GitHub Pages for free.

## Files

```
index.html        page content
style.css         design (colours, fonts, layout)
script.js         mobile menu, scroll fade-in, WhatsApp booking form
images/
  dr-afra.jpg     her portrait
  og-image.jpg    preview image shown when the link is shared on WhatsApp/LinkedIn
  favicon.svg     browser tab icon
```

## Things to fill in before going live

1. **Podcast link** — in `index.html`, search for `TODO` and replace `href="#"` with the Beyond Title episode link.
2. **Domain** — once the domain is bought, add a file named `CNAME` (no extension) containing only the domain, e.g. `drafraibrahim.com`.
3. **Share image** — after the domain works, change `content="images/og-image.jpg"` to the full URL, e.g. `https://drafraibrahim.com/images/og-image.jpg`, so WhatsApp/LinkedIn previews show the image.

## Publish on GitHub Pages

1. Create a new **public** repository on GitHub (e.g. `dr-afra-website`).
2. Upload all files, keeping the `images` folder as it is.
3. Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
4. After 1–2 minutes the site is live at `https://<username>.github.io/dr-afra-website/`.

## Connect the domain (GoDaddy)

In GoDaddy → **DNS** for the domain:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | `<username>.github.io` |

Then in GitHub **Settings → Pages → Custom domain**, enter the domain, save, and tick **Enforce HTTPS** once it becomes available (can take up to 24 hours).
