GEM-GHUB Symposium 2026 — Website Package
==========================================

website/index.html
    The complete website in a single file (all CSS, JavaScript, and images
    embedded). Upload this one file to any web server — no other files are
    needed. It is identical to GEM-GHUB_Symposium_2026.html delivered in chat.

assets/hero.jpg
    The hero photograph cropped from the official poster (1080 x 586 px).
assets/poster.jpg
    The official poster, lightly recompressed for web use (1080 x 1350 px).
    (These are already embedded inside index.html; they are provided
    separately in case you want to reuse them elsewhere.)

source/template.html
    The editable source of the website. It is the same HTML but with
    {{HERO}} and {{POSTER}} placeholders instead of the large base64 image
    data, so it is easy to edit. To rebuild index.html after editing,
    replace the placeholders with data URLs of the images, e.g.:

        python3 - <<'PY'
        import base64
        html = open("template.html").read()
        for ph, f in [("{{HERO}}", "hero.jpg"), ("{{POSTER}}", "poster.jpg")]:
            b64 = base64.b64encode(open(f, "rb").read()).decode()
            html = html.replace(ph, "data:image/jpeg;base64," + b64)
        open("index.html", "w").write(html)
        PY

source/shot.js, source/shot2.js
    Playwright scripts used to take the verification screenshots.

screenshots/
    Desktop and mobile renderings used for visual verification.

Notes
-----
- Program content was transcribed from "GEMGHUB Symposium 2026 Program BW 1.docx"
  and machine-checked against it (all 32 time slots, 31 speaker names, and all
  titles match).
- Registration contact: Gemtrainingcenter@gem.eg (advance registration required).
- Fonts are loaded from Google Fonts; if offline, the site falls back to
  system fonts automatically.
