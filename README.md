# Lazyposter

Private social media post assistant for Wefton Copper (Instagram and Facebook).
Claude writes the media prompts and post copy, the owner makes the media, and
Lazyposter publishes after approval. Runs at `lazyposter.carowsle.com`.

## Layout

| Path | What |
| --- | --- |
| `web/` | Mobile-first website (React + TypeScript + Vite) |
| `firestore.rules`, `storage.rules` | Single-owner security rules |
| `firebase.json` | Hosting, Firestore and Storage config |
| `.github/workflows/deploy.yml` | Builds every PR; deploys `main` to Firebase |

## Access

Only one account can use the app. Its address is stored in the Firestore
document `config/access` (field `ownerEmail`), written once with admin
credentials, so it never appears in this repository. Security rules check it on
every read and write.

## GitHub settings needed for deploys

- Secret `FIREBASE_SERVICE_ACCOUNT`: the service account key JSON.
- Variables `VITE_FIREBASE_*` (see `web/.env.example`): the public web config.

## Local run

```sh
cd web
cp .env.example .env.local   # fill in the values
npm install
npm run dev
```
