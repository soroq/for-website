# Soroq website

The website, 13 guides, operator console and CLI browser login run in one Next.js 16 application. NGINX routes public hostnames to a single Node.js process on the VM. Firebase verifies Google identities. The Soroq control plane remains a separate service.

## Local development

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [the website](http://localhost:3000/), [the guides](http://localhost:3000/docs), [the console](http://localhost:3000/operator) or [CLI login](http://localhost:3000/cli/login). CLI login needs a loopback callback from the CLI. The public site, demo and docs work without credentials. The console requires the runtime settings below. Development navigation stays on localhost. Production links use the canonical Soroq domains.

```sh
npm run check
npm test
npm run build
```

The first command runs Next route generation, TypeScript, ESLint with zero warnings and Prettier. Tests use Vitest with local fixtures for Firebase and the control plane.

### Formatting and spacing

Prettier uses four-space indentation, a 100-column target, one JSX attribute per
line, and separate closing brackets for multiline tags. It preserves intentionally
multiline objects and blank lines between JSX sections.

ESLint Stylistic adds blank lines after imports and directives, around functions,
components, classes, types, interfaces, exports, control-flow blocks, and multiline
variable declarations, and before return statements. Function overloads stay together.
Consecutive simple declarations and imports can remain grouped.

`npm run format` applies Prettier. ESLint fixes on save (or `npm run lint:fix`)
insert the code-section gaps; Prettier itself preserves blank lines rather than
inventing them. Keep a blank line between meaningful JSX sections, such as a heading,
filters, actions, and status. Inline text and icons can stay together.

## VM routing

Use [deploy/soroq.conf](deploy/soroq.conf) inside the NGINX `http` block. This example assumes NGINX runs on the VM host. Set the certificate paths for all four names, point their DNS records at the origin or its proxy and validate with `nginx -t` before reloading. If using Cloudflare, use Full (strict) TLS and bypass caching for `/api/*`. Keep the container port bound to loopback.

| Public request                                          | NGINX destination         | Purpose                                                     |
| ------------------------------------------------------- | ------------------------- | ----------------------------------------------------------- |
| `soroq.dev/`                                            | `127.0.0.1:3000/`         | Marketing site and interactive patch demo                   |
| `docs.soroq.dev/`                                       | `127.0.0.1:3000/docs`     | Guide index                                                 |
| `docs.soroq.dev/<slug>`                                 | Same path on port 3000    | Static guide, including `/cli`                              |
| `console.soroq.dev/`                                    | `127.0.0.1:3000/operator` | Dashboard with app, tab, release and patch query parameters |
| `soroq.dev/cli/login`                                   | Same path on port 3000    | Terminal approval and loopback return                       |
| Any of the three app hosts, `/api/*`                    | Same path on port 3000    | Next.js route handlers                                      |
| Any of the three app hosts, `/_next/*` and public files | Same path on port 3000    | Bundles, fonts, images and the search index                 |
| `www.soroq.dev/*`                                       | 308 to the apex domain    | Preserves path and query                                    |
| `api.soroq.dev`                                         | Existing control plane    | Configured separately by infrastructure                     |

Only the root URL changes internally for docs and console. The browser retains the public path and query. The NGINX file includes legacy HTML and short URL redirects. The browser shares the explicit theme choice across Soroq subdomains. The default is dark.

## Container

```sh
docker build -t soroq-website:v2 .
docker run -d --name soroq-website --restart unless-stopped \
  -p 127.0.0.1:3000:3000 --env-file /etc/soroq/website.env soroq-website:v2
curl -fsS http://127.0.0.1:3000/ -o /dev/null
```

The multi-stage Alpine build copies the traced Next.js standalone server, static files and public assets into the runtime image. It runs as the unprivileged Node user. The build context excludes environment files and local outputs. Supply secrets at runtime. Make the env file readable only by the deployment account. Use `/` for HTTP liveness. The operator health endpoint requires authentication.

## Runtime configuration

Use a local `.env.local` during development. On the VM, provide one variable per line in the runtime env file. Authorize the website, console and any other login hosts in Firebase Authentication and enable Google sign-in.

| Variables                                                                                                 | Role                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_APP_ID`                      | Required browser Firebase configuration                                                                                                                                                                     |
| `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_MEASUREMENT_ID`                      | Optional public Firebase fields                                                                                                                                                                             |
| `FIREBASE_SERVICE_ACCOUNT_JSON_BASE64`                                                                    | Server-only service account. Alternatives are `FIREBASE_SERVICE_ACCOUNT_JSON` or `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY` with the project ID. Use escaped newlines in a single-line private key. |
| `SOROQ_CONTROL_PLANE_BASE_URL`                                                                            | Defaults to `https://api.soroq.dev`. Point this at the control plane itself to avoid proxy loops.                                                                                                           |
| `SOROQ_CONTROL_PLANE_OPERATOR_TOKEN`                                                                      | Server-only upstream credential. Falls back to `SOROQ_OPERATOR_TOKEN`.                                                                                                                                      |
| `SOROQ_OPERATOR_ALLOWED_EMAILS`, `SOROQ_OPERATOR_ADMIN_EMAILS`                                            | Comma-separated operator allowlist and administrator list. An empty allowlist permits any verified Google identity through the console login check. The control plane enforces resource access.             |
| `SOROQ_MARKETING_URL`, `SOROQ_DOCS_URL`, `SOROQ_CONSOLE_URL`, `SOROQ_API_URL`, `SOROQ_HOSTED_SURFACE_URL` | Optional workspace report values. Public navigation uses `src/lib/config/product.ts`.                                                                                                                       |

## HTTP endpoints

All operator requests except Firebase configuration require a Firebase bearer token. The server checks Google as the provider and requires a verified email. Upstream requests use the normalized operator email and the configured server credential.

| Browser endpoint                                 | Handler or upstream path                                                                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| GET `/api/operator/firebase-config`              | Public Firebase fields only                                                                                                           |
| GET `/api/operator/me`                           | Verified email and admin flag                                                                                                         |
| GET `/api/operator/healthz`                      | `/healthz`                                                                                                                            |
| GET `/api/operator/apps`                         | `/v1/apps`                                                                                                                            |
| GET `/api/operator/releases`                     | `/v1/releases` with optional `app_id`                                                                                                 |
| GET `/api/operator/patches`                      | `/v1/patches` with `app_id`, `release_id`, `runtime_id`, `channel` and `track` filters                                                |
| GET `/api/operator/analytics?app_id=…`           | `/v1/analytics`                                                                                                                       |
| GET `/api/operator/patch-health?patch_id=…`      | `/v1/patches/{id}/health`                                                                                                             |
| POST `/api/operator/rollback?patch_id=…`         | `/v1/patches/{id}/rollback`                                                                                                           |
| GET `/api/operator/product-readiness`            | Workspace report built from accessible inventory and configured domain labels                                                         |
| POST `/api/cli/authorize`                        | Verifies the Firebase ID token in the body and posts the approval request to `/v1/cli/auth/authorize`                                 |
| GET `/api/v1/patches/{id}/manifest` or `/bundle` | Streams the corresponding `/v1/patches/{id}` artifact using its query ticket and optional byte range. No site credential is attached. |

Non-admin requests for releases or patches without an app ID return an empty list. Test the console with an authorized account before routing production traffic to a new deployment.

## Source layout

- `src/app` holds route entries, shared layouts and API handlers.
- `src/components` contains the page trees, their local helpers, shared components and shadcn UI primitives.
- `src/hooks` and `src/context` handle browser state and TanStack Query.
- `src/network-calls` contains the shared Axios client, Firebase browser integration and server requests.
- `src/lib/config`, `src/lib/server` and `src/lib/utils` hold configuration, identity checks, response handling and common utilities.
- `src/constants` and `src/types` group definitions by feature. Tests live in `src/tests`.
