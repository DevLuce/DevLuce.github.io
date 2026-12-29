# Vendored files for /kasom-redact/

Copied unmodified from the official npm registry tarballs on 2026-12-29. Per-file hashes: `SHA256SUMS` (checked by `scripts/verify-site.mjs`). The integrity values were computed from the tarballs and match the registry.

| Package | Version | License | npm tarball integrity |
| :-- | :-- | :-- | :-- |
| tesseract.js-core | 7.0.0 | Apache-2.0 | `sha512-WnNH518NzmbSq9zgTPeoF8c+xmilS8rFIl1YKbk/ptuuc7p6cLNELNuPAzcmsYw450ca6bLa8j3t0VAtq435Vw==` |
| @tesseract.js-data/eng | 1.0.0 | see below | `sha512-mbTumm6KQPUHyzTPQaF3ObXYnx0SqqfV2nabqFVQBwD6Kl7PhGSLSzOlfFTWy0P3BjghaSKA2W9GB19Jk+ZcTg==` |
| @tesseract.js-data/kor | 1.0.0 | see below | `sha512-tepYhsYiRJ8E44R27MHxVteEDDLfYQxuvM6u4JlEHcCYqwpefvI5TGzoMgB67kunOvtyEJYtT5zfJ/6R6FVU9w==` |
| @tesseract.js-data/jpn | 1.0.0 | see below | `sha512-nUq2xHUjiWE6FRqkvLIIbByLZ39B8qNaBSOnVP4XIKGPKtZ1e0hiRnK7WhPfl8A+Fe7aNE1u/QoXXUym3TbSCA==` |
| @tesseract.js-data/spa | 1.0.0 | see below | `sha512-9Ln+QKq/TNu4Hy4aOp5b4nXo9U0C6IqJMzNDpAJZe/fNtz6jXG9G/hQgR/Irxj+RGf0M7Xy1MNx1yl4wQUIfeg==` |
| @tesseract.js-data/deu | 1.0.0 | see below | `sha512-3ter1p2gFAiCd5CMC+PodZ9YY2UDomkKj+ytlKeeZqOUmhLx1SDnYPf5zog0g5MBbxYveW+8omI3PUflqHfZ4Q==` |
| @tesseract.js-data/chi_tra | 1.0.0 | see below | `sha512-uz0gqF7ncrJS4UTHGCkPntZXpoyo+mIg0Zs8QhF0TH3uzj2HkJpYmi8u1Pdwt2NW65UWJ51hzILWWy838da5dw==` |

- `tesseract.js-core-7.0.0/`: only the SIMD LSTM build. The `tesseract.js` wrapper is not used, so there is no code here that could store language files in the browser.
- `tesseract.js-data-1.0.0/`: the `4.0.0_best_int` file of each language. The npm packages declare MIT and contain no license file. The models come from the Tesseract project (github.com/tesseract-ocr/tessdata_best) by way of github.com/naptha/tessdata and are Apache-2.0, so that license text is included.
- pdf.js is shared with Kasom Compare: `/kasom-compare/assets/vendor/pdfjs-dist-6.5.438/`.
- `/kasom-redact/assets/samples/*.pdf` embed subsets of Noto Sans, Noto Sans KR, Noto Sans JP and Noto Sans TC (SIL Open Font License 1.1), taken from the @fontsource packages by `scripts/kasom-redact/build-assets.mjs`.
