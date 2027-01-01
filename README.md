# Tharunraj B — 3D Animated Professional Portfolio

Personal portfolio website of **Tharunraj B**, B.Tech Artificial Intelligence &
Data Science student (2025–2029) at Renganayagi Varatharaj College of
Engineering (Anna University), from Ramanathapuram, Tamil Nadu.

Cinematic red/black design inspired by a 3D portfolio reel the owner shared:
loading-screen intro, huge stacked name title, red geometric hero with a
photo-effect 3D tilt card with the owner's photo embedded, marquee strip,
stats (CGPA 8.4), a PROJECTS gallery that rotates in 3D as you scroll
(all five GitHub projects with repository links; EcoCharge AI live on
Render), ABOUT with the owner's edited TJ chair photo (blue/purple shirt photo seated in the chair, TJ lion logo), SKILLS bars and knowledge
tags, MY TOOLKIT tiles, CERTIFICATIONS (all 20 from the My Certificate
Gallery repo, each with a View Certificate link), RESUME timeline with
print/download button, and CONTACT
with phone, email, LinkedIn and GitHub from the owner's resume. The contact
form opens the visitor's mail app addressed to the owner. Ember particles
and light-glow canvas background; cards tilt in 3D with the mouse. No frameworks, no external
assets — everything is in one file. (preview-v1.html keeps the earlier
blue/violet design.)

## Files

| File | Purpose |
| --- | --- |
| `app.py` | Single-file Python web server (standard library only), portfolio HTML embedded |
| `Tharunraj-B-Resume.pdf` | ATS-friendly black and white downloadable resume (also embedded in the HTML for the download buttons) |
| `tharunraj-tj-chair-photo.jpg` | Edited TJ chair photo used in About (also embedded in the HTML) |
| `tharunraj-gt-chair-photo.jpg` | Edited GT chair photo used in About (also embedded in the HTML) |
| `tharunraj-theme-photo.jpg` | Owner's GT theme photo (also embedded in the HTML) |
| `tharunraj-photo.jpg` | Owner's hero photo (also embedded in the HTML, so the single file works alone) |
| `preview.html` | Same portfolio as a standalone page for quick preview |
| `requirements.txt` | Empty of packages — nothing to install |
| `Procfile` | Start command for Procfile-based hosts |
| `render.yaml` | Render blueprint with the exact deploy settings below |
| `.gitignore` | Keeps caches and secrets out of Git |

## Run locally

```bash
python app.py
# opens http://127.0.0.1:8000
```

## Deploy on Render (free plan)

1. Push these files to a GitHub repository (branch `main`).
2. On Render: **New → Web Service**, connect that repository.
3. Settings:
   - **Name:** `tharunraj-portfolio`
   - **Runtime:** Python 3
   - **Branch:** `main`
   - **Root Directory:** leave blank (files are at the repo root)
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `python app.py`
   - **Plan:** Free

### Advanced settings (important)

| Setting | Value | Why |
| --- | --- | --- |
| Health Check Path | `/healthz` | Render pings this to confirm the service is alive; `app.py` answers `{"status": "ok"}` |
| `PYTHON_VERSION` (env var) | `3.12.7` | Pins the Python version so deploys don't break when Render's default changes. This is a plain setting, **not a secret** |
| `PORT` (env var) | set automatically by Render | The host tells the app which port to listen on. Do **not** add your own `PORT` value — `app.py` reads it and binds `0.0.0.0:$PORT`. A fixed `127.0.0.1:8000` bind is the usual reason a deploy fails |
| Auto-Deploy | On (optional) | Every push to `main` redeploys automatically |

No API keys or secrets are needed for this site. Never commit real secrets
to the repository; if a future feature needs a key, add it under Render →
Environment as a secret env var.

Note: on Render's free plan the service sleeps when idle, so the first load
after a break can take ~30–60 seconds. That is normal, not an error.

## Links

- GitHub: https://github.com/tharunrajb-2007
- Instagram (TJ Tech): https://www.instagram.com/tj_tech._
- EcoCharge AI (live): https://ecocharge-ai.onrender.com
