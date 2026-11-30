# Keycloak Learning Frontend

Next.js client for the local `learning` realm. It signs in through `learning-web` using Authorization Code + PKCE (S256), then calls the protected `GET /members` API with the access token.

## Run

Start the API and Keycloak with Docker Compose from the repository root. For local frontend development, create the environment file and start Next.js:

```bash
cp front/.env.example front/.env.local
npm --prefix front run dev
```

Open http://localhost:3000 and sign in with a user in the `learning` realm. The browser calls the API at `NEXT_PUBLIC_API_BASE_URI`; Spring Security CORS allows the configured frontend origin.

To run the frontend in Docker instead:

```bash
cp front/.env.example .env
docker compose up -d --build
```

Compose passes `NEXT_PUBLIC_*` values as Docker build arguments because Next.js embeds them in the browser bundle at build time.

## Configuration

`front/.env.example` contains local development values. The same file can be copied to the repository root as `.env` for Compose interpolation. Override these values for another environment:

- `NEXT_PUBLIC_API_BASE_URI`: browser-accessible API URL; defaults to `http://localhost:8080`.
- `NEXT_PUBLIC_OIDC_AUTHORITY`: OIDC issuer; defaults to `http://localhost:8000/realms/learning`.
- `NEXT_PUBLIC_OIDC_CLIENT_ID`: public client ID; defaults to `learning-web`.
- `APP_SECURITY_CORS_ALLOWED_ORIGINS`: allowed browser origin for the API; defaults to `http://localhost:3000`.

`NEXT_PUBLIC_*` values are public client configuration. Do not put a client secret in this frontend.

API requests are sent directly from the browser, so the API CORS filter must allow the frontend origin. For local development, use `http://localhost:3000` consistently; `127.0.0.1` is a different origin.
