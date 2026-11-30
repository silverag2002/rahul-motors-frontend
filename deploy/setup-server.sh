#!/usr/bin/env bash
# One-time setup on the shop server (run as root):
#   bash setup-server.sh            -> installs the nginx site
#   bash setup-server.sh https      -> adds the HTTPS certificate (run after GoDaddy DNS points here)
set -euo pipefail

if [ "${1:-}" = "https" ]; then
  certbot --nginx -d rahulmotors.in -d www.rahulmotors.in --redirect
  echo "Done. Check: curl -I https://rahulmotors.in"
  exit 0
fi

cat > /etc/nginx/sites-available/rahulmotors.conf <<'CONF'
server {
    listen 80;
    listen [::]:80;
    server_name rahulmotors.in www.rahulmotors.in;

    gzip on;
    gzip_proxied any;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/json application/javascript image/svg+xml;

    location / {
        proxy_pass http://127.0.0.1:3103;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
    }
}
CONF
ln -sf /etc/nginx/sites-available/rahulmotors.conf /etc/nginx/sites-enabled/rahulmotors.conf
nginx -t
systemctl reload nginx
echo "nginx site installed. Check the container: curl -sI http://127.0.0.1:3103 | head -1"
