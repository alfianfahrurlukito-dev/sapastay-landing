# SapaStay landing page

Marketing landing page for SapaStay (WhatsApp AI receptionist for hotels and villas).
Next.js app served on the apex domain (`sapastay.ai.id`); conversion CTAs point to
hotel self sign-up on the app subdomain (`https://app.sapastay.ai.id/signup`), and the
interactive demo stays on the page itself (`#demo`).

## Run locally

```bash
npm ci
npm run dev
```

## Deploy (Coolify)

Dockerfile app on port 3000. Attach `sapastay.ai.id` and `www.sapastay.ai.id`
(HTTPS) to the service; DNS for both must point at the server (DNS-only in
Cloudflare, not proxied, so Coolify Traefik can terminate TLS).
