# APS Viewer Web

Angular frontend for APS Viewer. Signed-in Autodesk users browse ACC hubs, projects and folders, and view models. Intended for internal use.

API: [aps-viewer-api](https://github.com/mgen-india/aps-viewer-api)

**Stack:** Angular 21, Node.js 22, nginx 1.27 (production image).

## Environment variables

None. The app calls `/api/v1` on its own hostname, so one build works in every environment. API settings are in the API repository.

## Local development without Docker

Start the API first (port 3000), then:

```bash
npm ci
npm start -- --proxy-config proxy.conf.json
```

Open `http://localhost:4200`. The API needs the matching callback and frontend URLs; see its README.

Do not expose the development server to a network.

`Dockerfile.dev` builds the development image. The Compose file that uses it is kept outside this repository.

## Build and test

```bash
npm test -- --watch=false
npm run build
npm audit --omit=dev
```

## Production

```bash
docker build --platform linux/amd64 -t aps-viewer-web .
```

The container serves the app on port 80 over plain HTTP. Its `nginx.conf` also proxies `/api` to `http://api:3000`, so as built it expects the API under the host name `api`. If a shared proxy routes `/api` instead, remove that block once the proxy is in place.

The server must provide HTTPS and restrict access (office or VPN IPs, or a password).

The GitHub workflow `deploy.yml` deploys on every push to `main`. Keep it disabled until the deployment target is decided.

## Routes

| Path | Purpose |
|---|---|
| `/login` | Sign in with Autodesk |
| `/browser` | Hubs, projects, folders and files |
| `/view/auth/:urn` | Model viewer |

Public share links are disabled in this release.
