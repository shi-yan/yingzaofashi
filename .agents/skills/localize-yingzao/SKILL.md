---
name: localize-yingzao
description: Maintain Traditional Chinese plus secondary-language UI, audit Material Symbols, or regenerate and verify the localized GitHub Pages site and offline Studio and Atlas bundles in yingzaofashi. Use for viewer text changes and release preparation.
---

# Localize Yingzao Fashi

Work at the repository root. Inspect the working tree before regenerating tracked model and HTML files.

- Edit source HTML, viewer scripts and the JSON catalogs in i18n/. Preserve the Chinese wording and stable model IDs. Keep each English source phrase unique across files. A source change requires updating every language in the same row. Review historical terms with the original Chinese and preserve numerical values, technical units and qualifications.
- Run npm run i18n:check to identify unregistered phrases or missing languages. Review the extractor in assets/scripts/messages.mjs for new rendering patterns. Inspect generated pages for missed fragments, especially concatenated messages and attributes. Never translate code, keys, shader strings, citations or URLs.
- Use the shared Material Symbols Outlined font for UI icons except the GitHub repository link (assets/img/github.svg) and the three inline SVG footprint drawings in studio.js. Review assets/fonts/README.md before changing its subset. Keep actual measurements and architectural drawings intact.
- Run npm run build:pages for text-only previews from existing generated data. Use npm run build for the complete GitHub Pages build. For distributable offline files run npm run build:offline after the full build. Keep all language directories together so the selector can switch between them.
- Serve dist/ locally and test a neutral URL, an explicit language, a manual switch, a deep link, and narrow and wide layouts. Test a Studio design, an Atlas part and Render. Open a generated offline file without a server. Confirm language selection, preserved model state, visible symbols and working links. Check generated changes with git status.
- The existing Pages workflow publishes dist/ on push to main. Keep generation local unless publishing is requested. Report any untranslated content, uncertain terminology, untested exports or deployment failures.
