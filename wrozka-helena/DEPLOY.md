# Deploying Wróżka Helena on the Contabo VPS

The site runs as one Docker container (`wrozka`) behind a shared Caddy reverse proxy.
No ports are published by the app; Caddy reaches it over the Docker network `web`.

```
internet ──► Caddy (proxy, :80/:443, TLS) ──► wrozka:3000   (this app, network "web")
                                          ├─► frontend:8501 (Smart School, its own network)
                                          └─► /srv/sites/*  (static sites)
```

## 1. Shared proxy (one-time)

Caddy currently lives inside the Smart School compose. Move it to its own folder so
restarting one project never takes the other sites down.

```bash
docker network create web
mkdir -p ~/proxy && cd ~/proxy
```

`~/proxy/docker-compose.yml` (volume/network names: check with `docker volume ls` and
`docker network ls` — they are usually `<project>_<name>`):

```yaml
services:
  caddy:
    image: caddy:2.10.0
    restart: unless-stopped
    ports: ["80:80", "443:443", "443:443/udp"]
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - ~/sites:/srv/sites:ro
      - caddy_data:/data          # existing certificates are reused
      - caddy_config:/config
    networks: [web, smartschool]

volumes:
  caddy_data:   { external: true, name: smartschool_caddy_data }
  caddy_config: { external: true, name: smartschool_caddy_config }

networks:
  web:         { external: true }
  smartschool: { external: true, name: smartschool_default }
```

`~/proxy/Caddyfile`: copy `~/smartschool/Caddyfile`, then add:

```
wrozkahelena.com {
	encode zstd gzip
	reverse_proxy wrozka:3000
}

www.wrozkahelena.com {
	redir https://wrozkahelena.com{uri} permanent
}
```

Switch over (a few seconds of downtime):

```bash
cd ~/smartschool && docker compose stop caddy && docker compose rm -f caddy
cd ~/proxy && docker compose up -d && docker compose logs -f caddy   # Ctrl+C when certs look fine
```

Then delete the `caddy` service from `~/smartschool/docker-compose.yml` so it does not come back.
Reload Caddy after editing the Caddyfile: `docker compose exec caddy caddy reload --config /etc/caddy/Caddyfile`.

## 2. The app

```bash
git clone https://github.com/beraerr/ai-fortune-teller.git ~/wrozka
cd ~/wrozka/wrozka-helena
cp .env.example .env && nano .env      # see below
docker compose up -d --build
docker compose logs -f wrozka          # "Ready" = OK
```

`.env` on the server:

```
NEXT_PUBLIC_APP_URL=https://wrozkahelena.com
NEXT_PUBLIC_CONTACT_EMAIL=...
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=...                  # a NEW key, not the one used during development
STRIPE_SECRET_KEY=sk_test_...          # sk_live_... once the account is activated
STRIPE_WEBHOOK_SECRET=whsec_...        # from the production webhook (step 4)
RESEND_API_KEY=...                     # optional
EMAIL_FROM="Wróżka Helena <wrozba@wrozkahelena.com>"
```

`NEXT_PUBLIC_*` values are baked in at build time: after changing them run
`docker compose up -d --build`. Other values only need `docker compose up -d`.

Check it from the proxy before touching DNS:

```bash
docker compose exec caddy wget -qO- http://wrozka:3000 | head -c 200    # in ~/proxy
```

Update later:

```bash
cd ~/wrozka && git pull && cd wrozka-helena && docker compose up -d --build
```

## 3. DNS (Porkbun)

Replace the Vercel records with:

| Type | Host | Answer |
|------|------|--------|
| A | (empty / @) | 161.97.148.68 |
| A | www | 161.97.148.68 |

Caddy obtains the certificate on the first request.

## 4. Stripe webhook

Dashboard → Developers → Webhooks → Add endpoint `https://wrozkahelena.com/api/webhook`, events:
`checkout.session.completed`, `checkout.session.async_payment_succeeded`,
`checkout.session.async_payment_failed`, `checkout.session.expired`.
Put its signing secret into `STRIPE_WEBHOOK_SECRET` and run `docker compose up -d`.

## 5. Backups

Orders live in the `wrozka-helena_wrozka-data` volume (`orders.db`). Daily copy via cron
(`crontab -e`):

```
15 3 * * * docker run --rm -v wrozka-helena_wrozka-data:/data -v $HOME/backups:/backup alpine sh -c 'cp /data/orders.db /backup/orders-$(date +\%F).db' && find $HOME/backups -name 'orders-*.db' -mtime +30 -delete
```

Plus Contabo snapshots from the control panel.
