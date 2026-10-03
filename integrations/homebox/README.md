# Homebox theme

Homebox 0.26 has no custom CSS setting, so a small nginx container (`homebox-theme`) sits in front of it and injects `theme/homebox.css` into every HTML page. Homebox itself is untouched, which keeps upgrades clean.

- `theme/homebox.css` overrides Homebox's shadcn variables (HSL triplets) with values from `tokens.json`. Light is the default. Pick the **black** theme in Homebox settings to get Graphite.
- The login page's blue band and wave become a flat ink band, because `action` is never decoration. The box sprite replaces the "o" in the Homebox name.
- The favicon, PWA and apple-touch icons are the `box` sprite (`brand/sprites/`).

## Deployment (VPS)

| What | Where |
| --- | --- |
| Files | `/opt/selfhosted/homebox-theme/{nginx.conf,theme/}` |
| Service | `homebox-theme` in `/opt/selfhosted/compose.yaml`, `nginx:1.27-alpine`, port `127.0.0.1:7746`, tunnel network |
| Public route | tunnel `bundled-contabo`: `inventory.thanakorn.site` → `http://homebox-theme:80` (was `http://homebox:7745`) |
| Monitor | Kuma "Homebox theme proxy (Internal)", on the status page under Charles de Gaulle DC |

To update the theme, copy the files to the VPS. nginx serves them live, and browsers pick them up within 5 minutes (`max-age=300`):

```bash
scp integrations/homebox/theme/* vps-deploy:/opt/selfhosted/homebox-theme/theme/
```

Changes to `nginx.conf` need `cd /opt/selfhosted && docker compose restart homebox-theme`.

To roll back, point the tunnel route back at `http://homebox:7745`, then run `docker compose stop homebox-theme`.
