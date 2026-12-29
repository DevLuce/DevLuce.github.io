# Vendored libraries for /kasom-compare/

Copied unmodified from the official npm registry tarballs on 2026-12-29. Per-file hashes: `SHA256SUMS` (checked by `scripts/verify-site.mjs`).

| Package | Version | License | npm tarball integrity |
| :-- | :-- | :-- | :-- |
| pdfjs-dist | 6.5.438 | Apache-2.0 | `sha512-vg8Pw1x+AFKy4AMDvhuWl5cOYV8d698UoEANoFFhc79hqXDnZQqnOXoxw3HG907WHOg1JYOvLhP756boddFxpA==` |
| fflate | 0.8.4 | MIT | `sha512-31zLjOeUJqsPvFbeH42HtJbWsD1yuoqmx8qkBr34rC7FbWbN8R8wdFydoXLcT2zM+LjOdXZxUQ6e7lcub5vuoQ==` |

- `pdf.min.mjs` and `pdf.worker.min.mjs` come from `legacy/build/` (wider Safari support).
- `cmaps/`, `standard_fonts/`, `iccs/` and `wasm/` are hosted here so pdf.js never needs another origin. The scripting sandbox (quickjs) and the no-wasm image fallbacks are left out: the tool only reads text.
- `fflate.mjs` is `esm/browser.js`, renamed.
