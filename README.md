# Lumen Walls

A free stock library of travel destinations, themed collections, and short 1080p video clips for people making videos, thumbnails, and designs. No signup. Hosting on GitHub Pages is free.

Intended live URL (after the steps below):

https://phunggiakhanhevn-dot.github.io/lumen-walls/

The site is ready to deploy. This project account can read GitHub as `phunggiakhanhevn-dot` but cannot create a repository or push files. Khánh needs to create the public repo and turn on Pages (one-time, free).

## What’s in this folder

- `index.html`, `destinations/`, `destination/`, `collections/`, `collection/`, `photo/`, `videos/`, `video/` — the public pages
- `license.html`, `about.html`, `contact.html`, `privacy.html`
- `css/`, `js/` — layout and a contact-form helper (the form uses `phunggiakhanh.evn@gmail.com`)
- `images/full/desktop/`, `images/full/phone/`, `images/thumbs/` — optimized WebP
- `videos/full/` — 1080p MP4 and WebM clips
- `images/originals/` — source JPEGs used to rebuild sizes (optional on Pages; can be omitted to shrink the upload)
- `sitemap.xml`, `robots.txt`, `ads.txt`, `.nojekyll`
- `catalog.json`, `build.py`, `optimize.py`, `make_videos.py` — rebuild the site if assets or copy change
- `GROWTH.md`, `pinterest/pins.md` — internal traffic and ads plan; not needed on the live site

## Deploy on GitHub Pages (free)

Do this while signed into GitHub as **phunggiakhanhevn-dot** (or another account you control):

1. On GitHub, click **New repository**.
2. Name it exactly `lumen-walls`. Make it **Public**. Do not add a README, license, or `.gitignore` (the folder already has the site files).
3. Upload this site:
   - **Easiest on a computer:** install [GitHub Desktop](https://desktop.github.com/) or use git:
     ```bash
     git init
     git add css js images/full images/thumbs videos/full destinations destination collections collection photo videos video index.html license.html about.html contact.html privacy.html sitemap.xml robots.txt ads.txt .nojekyll
     git commit -m "Lumen Walls stock library"
     git branch -M main
     git remote add origin https://github.com/phunggiakhanhevn-dot/lumen-walls.git
     git push -u origin main
     ```
     You can also upload the same files in the GitHub website (Add file → Upload files). Skip `images/originals`, `GROWTH.md`, and `pinterest/` if you want a smaller repo; they are not required for the site to work.
4. In the repo, open **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
6. Wait one or two minutes, then open:

   https://phunggiakhanhevn-dot.github.io/lumen-walls/

If the pages 404, confirm `.nojekyll` is in the repo root (it disables Jekyll so folders publish correctly) and that you used `/ (root)`, not `/docs`.

## After it is live

1. **Contact.** The public contact form and the About, License, and Privacy pages already use `phunggiakhanh.evn@gmail.com`.
2. **Optional traffic.** Follow `GROWTH.md` for Pinterest copy, Search Console, and group-posting rules. Nothing has been posted yet.
3. **Ads later.** Apply for Google AdSense in your own name once the site has been public for a while. After approval, replace `ads.txt` and uncomment the AdSense snippets (see `GROWTH.md`). Do not add a payment method through the bot.

## Rebuild locally

```bash
python3 optimize.py      # if originals changed
python3 make_videos.py   # if video sources changed
python3 build.py         # regenerates HTML, sitemap, ads.txt, robots.txt
```

Travel destination stills are landscape 1920×1080. Collection images also have a 1080×1920 phone download when a phone original exists.

## Library contents

- **20 destinations** (4 photos each): Ha Long Bay, Hoi An, Sa Pa, Da Lat, Phu Quoc, Saigon, Hanoi, Ninh Binh, Hue, Mekong Delta, Paris, Tokyo, Kyoto, Santorini, Bali, Swiss Alps, New York, London, Rome, Iceland.
- **8 collections:** Nature, Vietnam scenery, Minimal, Abstract, Illustration, Space, Cars, Cute animals.
- **15 short videos:** 8-second 1080p MP4 and WebM clips from the travel stills.

Photos and clips are free for personal and commercial use. Do not redistribute the files as-is. See `license.html`.
