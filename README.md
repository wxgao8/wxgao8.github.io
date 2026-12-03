# Wenxi Gao

Personal academic homepage: **https://wxgao8.github.io/**

Biography, publications, internship and contact information.

## Update the website

- Edit `public/profile.js` for biography, links and publications.
- Edit `public/style.css` for appearance.
- Add images to `public/assets/`.
- Push to `main`; GitHub Actions deploys `public/` to GitHub Pages.

## Local preview

```sh
python3 -m http.server 8080 --directory public
```

Open http://localhost:8080.

The QR code in `public/assets/website-qr.png` links to this homepage.

`worker/` and `scripts/` contain optional backend utilities; GitHub Pages serves the static website only.
