# Movie's Router

API-driven movie & TV website built with **Next.js (App Router) + TMDB**, following the
*Movie Website Architecture & Canadian VPS Deployment Guide*.

Metadata, posters, cast and trailers are fetched server-side from TMDB — no media
files are hosted by this app. Trailers are official YouTube embeds only.

## 1. Get a TMDB token (do this now, not after hosting)

1. Create a free account at https://www.themoviedb.org
2. Go to **Settings → API** and create an API key / copy the **API Read Access Token**
3. If TMDB asks for an application URL, enter `http://localhost:3000` for now —
   you can edit it later after deployment. A token does **not** require a hosted site.
4. Copy `.env.example` to `.env.local` and paste the token:

```bash
TMDB_READ_TOKEN=your_token_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Without a token the site runs in **demo mode** with sample titles, so you can
build and preview the full UI first.

## 2. Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
npm start       # run the production build
```

After adding/changing the token in `.env.local`, restart the server.

## 3. Pages

| Route | Description |
|---|---|
| `/` | Hero + Trending / Popular Movies / Popular TV / Top Rated rows |
| `/movies` | Popular + Top Rated movies grid |
| `/tv` | Popular TV shows grid |
| `/movie/[id]` | Movie details, cast, similar titles, YouTube trailer, Where to Watch (SEO metadata per title) |
| `/tv/[id]` | TV show details, cast, similar titles, YouTube trailer, Where to Watch |

**Streaming:** TMDB does not host video. Detail pages show TMDB/JustWatch
streaming, rent and buy providers per country (`?region=CA|IN|US|GB`, default
`CA`) and link out to the official provider; trailers stream from YouTube.
| `/search?q=` | Search across movies & TV |
| `/sitemap.xml`, `/robots.txt` | Generated SEO files |

## 4. Deploy on a Canadian VPS with Docker (recommended)

Flow: `git push` → GitHub Actions → SSH into VPS → `docker compose up -d --build`
→ Nginx (host) → Certbot HTTPS.

Ubuntu 24.04 LTS, 2 GB+ RAM (OVH Beauharnois / DigitalOcean Toronto / Vultr Toronto).
On a 2 GB VPS, add swap if builds run out of memory
(`sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile`).

### 4a. One-time VPS setup

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx git
# Docker (official convenience script)
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER   # log out/in after this

git clone https://github.com/YOUR_USERNAME/movies-router.git /var/www/movies-router
cd /var/www/movies-router

# Secrets / config — this file lives ONLY on the VPS, never in Git:
cp .env.example .env
nano .env   # set TMDB_READ_TOKEN and NEXT_PUBLIC_SITE_URL=https://yourdomain.com

docker compose up -d --build
docker compose ps
```

### 4b. Nginx + free SSL (host, in front of the container)

Install `deploy/nginx-movies-router.conf` as
`/etc/nginx/sites-available/movies-router` (replace `yourdomain.com`),
point your domain's DNS **A record** to the VPS IP, then:

```bash
sudo ln -s /etc/nginx/sites-available/movies-router /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl restart nginx
sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw enable
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

The container only listens on `127.0.0.1:3000`, so all public traffic must come
through Nginx/HTTPS.

### 4c. Automatic deploys (GitHub Actions)

In your GitHub repo → **Settings → Secrets and variables → Actions**, add:

| Secret | Value |
|---|---|
| `VPS_HOST` | VPS IP address |
| `VPS_USER` | SSH username (the user that cloned the repo) |
| `VPS_SSH_KEY` | Private SSH key whose public key is in `~/.ssh/authorized_keys` on the VPS |
| `VPS_PORT` | SSH port (optional, defaults to 22) |

`.github/workflows/deploy.yml` then deploys on every push to `main`.
Manual deploy on the VPS is just:

```bash
cd /var/www/movies-router && git pull && docker compose up -d --build
```

Useful commands: `docker compose logs -f web`, `docker compose restart web`,
`docker compose down`.

### Alternative: PM2 (no Docker)

`ecosystem.config.js` + the same Nginx config also work with a host Node.js
install (`npm ci && npm run build && pm2 start ecosystem.config.js`) if you
prefer not to use Docker.
