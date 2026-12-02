# IndexNow

IndexNow tells search engines (Bing, Yandex, and others that support the protocol) about URLs on [www.glowguide.love](https://www.glowguide.love) as soon as they change, instead of waiting for a crawl.

## Key file

The public key lives at:

`public/36aa92fd35a411f411964d581507db86.txt`

It must contain **exactly** the 32-character hex key (no trailing newline preferred). IndexNow keys are public by design — anyone can read the file; ownership is proven because it is hosted on our domain.

Live check: https://www.glowguide.love/36aa92fd35a411f411964d581507db86.txt

## Manual ping

```bash
npm run indexnow
```

The script (`scripts/indexnow-ping.mjs`):

1. Reads the committed key and confirms `public/<key>.txt` matches
2. Fetches `https://www.glowguide.love/sitemap.xml`
3. Collects every `<loc>` URL
4. POSTs one batch to `https://api.indexnow.org/indexnow` with `{ host, key, keyLocation, urlList }`
5. Logs the HTTP status (`200` / `202` = success)

It is safe to re-run. Optional env overrides: `INDEXNOW_KEY`, `INDEXNOW_HOST`, `INDEXNOW_SITEMAP`.

## Automatic ping after production deploys

GitHub Action: `.github/workflows/indexnow.yml`

- Triggers on push to `main` (and manual `workflow_dispatch`)
- Waits until the production key URL returns HTTP 200 with the expected key body (polls up to ~5 minutes), then waits one more minute for the deploy to settle
- Runs `npm run indexnow`
- Uses `continue-on-error: true` on the ping step so a failed IndexNow request does **not** fail the workflow
- Needs **no secrets**

Do **not** call IndexNow from the Vercel build step — the new pages are not live yet, so engines would fetch stale or missing URLs.

## Notes

- An older key file may still exist under `public/` from an earlier Bing experiment; the script and Action use `36aa92fd35a411f411964d581507db86` as the canonical key.
- Submitting the full sitemap on each main push is intentional and cheap; IndexNow deduplicates.
