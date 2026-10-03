# Uptime Kuma status page

`status-page.css` themes the public Kuma v2 status page (`status.thanakorn.site/status/main`) from the design system's tokens. It is working UI, so it is flat: Light by default, Graphite when Kuma sets `body.dark`, one lagoon accent rule under the overall status.

## Apply

The CSS lives in `status_page.custom_css` in Kuma's SQLite database, and the database is only written with Kuma stopped. On the VPS, as root:

```bash
cp -p /home/deploy/uptime-kuma/data/kuma.db /home/deploy/backups/kuma.db.bak-$(date +%Y%m%d-%H%M)
docker stop uptime-kuma
python3 - <<'PY'
import sqlite3
css = open("/tmp/status-page.css", encoding="utf-8").read()
c = sqlite3.connect("/home/deploy/uptime-kuma/data/kuma.db")
c.execute("update status_page set custom_css=? where slug='main'", (css,))
c.commit()
PY
docker start uptime-kuma
```

Copy the file first with `scp integrations/uptime-kuma/status-page.css vps-deploy:/tmp/`. Alternatively paste it into Edit Status Page, Custom CSS, which needs no restart.

## Look

<img src="../../assets/status-page-graphite.png" alt="Status page in Graphite" width="900">
