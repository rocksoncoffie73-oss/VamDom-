# VAMDOM

VAMDOM is an ambitious browser and creative-platform project. This repository is being built in reviewable stages so that previews stay honest about what is and is not connected.

## Deployment

The GitHub Pages deployment workflow is ready. Enable **Settings → Pages → Build and deployment → Source → GitHub Actions** once in the repository to activate publishing. After that, pushes to `main` deploy automatically to <https://rocksoncoffie73-oss.github.io/VamDom-/>.

## Stage 1 — Foundation preview

**Status: implemented**

- React + TypeScript + Vite application foundation
- Responsive, accessible VAMDOM homepage and design system
- Directory of the 15 proposed departments, clearly labeled as planned
- Client-side department-directory filtering
- Preview-stage disclosures; no simulated AI, account, browser, reward, or provider integrations

The homepage is a visual product preview. Department cards are not live services. A browser-based application also cannot provide native-browser capabilities such as unrestricted downloads, system-wide tab management, or privileged browsing controls.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; inspect it locally with `npm run preview`.

## Product direction

The longer-term scope includes secure backend and database services, real AI-provider integrations, a coding studio, browser/search experiences within web-platform constraints, entertainment and creative tools, and data rewards/Lite mode. Those features are **not implemented** in Stage 1. Provider-based rewards require authorized telecom integrations; AI features require server-side credential handling and a configured provider.

The 1,000+ item feature roadmap and implementation tracker are intentionally deferred until the Stage 1 preview is reviewed. No later-stage functionality is represented as complete here.
