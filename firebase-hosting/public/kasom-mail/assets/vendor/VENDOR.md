# Vendored libraries for /kasom-mail/

Copied unmodified from the official npm registry tarballs on 2026-12-29. Per-file hashes: `SHA256SUMS` (checked by `scripts/verify-site.mjs`).

| Package | Version | License | npm tarball integrity |
| :-- | :-- | :-- | :-- |
| dompurify | 3.5.2 | Apache-2.0 (offered as MPL-2.0 OR Apache-2.0) | `sha512-RvrJuC66vrhoj+qX7KJCM8b4831WYkav0NakRZhnAT283CIBYTfl87wAkqO6r9OPKJDoaNcMexNQRIDW94azOg==` |
| fflate | 0.8.4 | MIT | `sha512-31zLjOeUJqsPvFbeH42HtJbWsD1yuoqmx8qkBr34rC7FbWbN8R8wdFydoXLcT2zM+LjOdXZxUQ6e7lcub5vuoQ==` |

- `purify.es.mjs` is `dist/purify.es.mjs`. Its only listed dependency, `@types/trusted-types` (optional, types only), is not used.
- `fflate.mjs` is `esm/browser.js`, renamed. It has no dependencies.
- The .msg, winmail.dat and .eml readers in `../parse/` are our own code, so that sizes can be checked before memory is used.
