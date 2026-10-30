"""Initially install elpro52 alongside the existing test-server services."""
from datetime import datetime, timezone
from pathlib import Path
import shutil
import subprocess

root = Path('/opt/test-server')
compose = root / 'compose.yaml'
caddy = root / 'Caddyfile'
compose_text = compose.read_text()
caddy_text = caddy.read_text()
if 'elpro52' in compose_text or 'elpro52' in caddy_text:
    raise SystemExit('elpro52 already configured; inspect before changing')
if compose_text.count('\nvolumes:\n') != 1 or caddy_text.count('    redir /chechik ') != 1:
    raise SystemExit('Unexpected server configuration; nothing changed')
if not (root / 'apps/elpro52/.output/server/index.mjs').is_file():
    raise SystemExit('Missing elpro52 build')

backup = root / 'releases' / ('elpro52-config-' + datetime.now(timezone.utc).strftime('%Y%m%d-%H%M%S'))
backup.mkdir(parents=True)
shutil.copy2(compose, backup / compose.name)
shutil.copy2(caddy, backup / caddy.name)
service = '''  elpro52:
    image: node:22-bookworm-slim
    working_dir: /app
    user: node
    command: ["node", ".output/server/index.mjs"]
    environment:
      NODE_ENV: production
      HOST: 0.0.0.0
      PORT: "3000"
    volumes:
      - ./apps/elpro52/.output:/app/.output:ro
    mem_limit: 192m
    pids_limit: 100
    restart: unless-stopped
    networks:
      - web
'''
routes = '''    redir /elpro52 /elpro52/ 308
    @elpro52_static path /elpro52/assets/* /elpro52/favicon.ico /elpro52/robots.txt
    handle @elpro52_static {
        uri strip_prefix /elpro52
        reverse_proxy elpro52:3000
    }
    handle /elpro52/* {
        reverse_proxy elpro52:3000
    }
'''

def run(*args):
    subprocess.run(args, cwd=root, check=True)

try:
    compose.write_text(compose_text.replace('\nvolumes:\n', '\n' + service + 'volumes:\n'))
    caddy.write_text(caddy_text.replace('    redir /chechik ', routes + '    redir /chechik '))
    run('docker', 'compose', 'config', '--quiet')
    run('docker', 'compose', 'up', '-d', '--no-deps', 'elpro52')
    run('docker', 'compose', 'exec', '-T', 'caddy', 'caddy', 'validate', '--config', '/etc/caddy/Caddyfile')
    run('docker', 'compose', 'exec', '-T', 'caddy', 'caddy', 'reload', '--config', '/etc/caddy/Caddyfile')
except Exception:
    shutil.copy2(backup / compose.name, compose)
    shutil.copy2(backup / caddy.name, caddy)
    subprocess.run(['docker', 'compose', 'exec', '-T', 'caddy', 'caddy', 'reload', '--config', '/etc/caddy/Caddyfile'], cwd=root)
    raise
print('Configuration backup:', backup)
