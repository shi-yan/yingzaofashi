# Development · 開發指南

## Localized builds

Run `./dev_host.sh` after installing dependencies with `npm ci`. It refreshes the localized pages and serves `dist/` on all IPv4 interfaces at port 8736. Open [localhost](http://localhost:8736/) or use the host’s LAN address from another device on a trusted network. Press Ctrl+C to stop.

The published site pairs Traditional Chinese with English, Korean, Japanese, Spanish, French, German or Vietnamese. Open a language-neutral URL for browser detection or use an explicit path such as `ja/atlas.html#hua`. A manual selection is remembered when browser storage is available. Serve **dist/** for a local preview. The source HTML files are Chinese/English build templates.

With Node 22, npm and Python 3 available, run `npm ci` and then choose a build.

| Command | Result |
| --- | --- |
| `npm run i18n:check` | Validate the translation inventory against the current sources |
| `npm run build:pages` | Regenerate and check 21 localized pages from existing model and manual data |
| `npm run build:offline` | Refresh the pages and generate standalone viewer pairs under `offline/<language>/` |
| `bash assets/scripts/deploy.sh --offline` | Rebuild the models, original English/Chinese bundles, localized pages and offline pairs, including verification |

The script prepares files locally. The GitHub Pages workflow publishes only `dist/` on pushes to main or a manual workflow run. Keep the seven sibling folders together when sharing the offline pack so the language menu can find the other files. The render worker needs HTTP and is available on the website.

### Translation maintenance

The [translation catalogs](i18n/) are committed inputs. The six new languages include machine-assisted drafts and need specialist review before use as authoritative translations. The build uses no translation service. See the [localization skill](.agents/skills/localize-yingzao/SKILL.md) and [icon guide](assets/fonts/README.md).
