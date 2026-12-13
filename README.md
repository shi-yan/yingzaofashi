# 營造法式 · Yingzao Fashi

https://github.com/user-attachments/assets/5c07dabd-2811-4d14-b192-76086e1d2ed0

[Open Pavilion Studio](https://shi-yan.github.io/yingzaofashi/) · [Browse Timber Atlas](https://shi-yan.github.io/yingzaofashi/atlas.html)

Traditional Chinese timber buildings can look intricate, yet many of their parts fit together like LEGO bricks. In the *Yingzao Fashi* (營造法式, *Treatise on Architectural Methods*), published in 1103 during the Song dynasty, Li Jie (李誡) described how to size, shape, and assemble these standardized timber parts. This project brings those rules into 3D. Timber Atlas is a digital library of individual components. Pavilion Studio is a parametric building model you can adjust and pull apart to see how the pieces fit together.

中國傳統木構建築看似繁複，許多構件卻像樂高積木一樣，依照統一的規格彼此組合。北宋李誡所著的《營造法式》於 1103 年刊行，記載了木構件的尺寸、形制與組裝方法。本計畫將這些規則轉化為三維模型。您可以在「構件圖錄」中逐件查看數位化的木構件，也可以在「樓閣工坊」中調整建築參數，逐層拆解模型，觀察各構件如何相互配合。

[Project guide · 使用指南](GUIDE.md) · [Structure · 大木作](inventory-damuzuo.md) · [Joinery · 小木作](inventory-xiaomuzuo.md) · [Sources · 出處](sources.md)

Original architectural models, drawings, and documentation are licensed under [CC BY-NC-SA 4.0](LICENSE).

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
