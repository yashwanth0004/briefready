# BriefReady

BriefReady helps freelancers and small teams turn a rough project request into a reviewable brief. It preserves the original request, separates confirmed details from unclear wording and missing decisions, and produces editable client questions and a draft scope.

You can also browse 12 visual design directions via `showcase.html` (which links to `index.html` with `?design=01` through `?design=12`).

## Run locally

Start the static file server with `node server.mjs` (no external dependencies required), then open the local URL printed in the terminal (default port `4173`, configurable via the `PORT` environment variable).

## Data handling and service disclosure

- Draft project requests are saved locally in the browser's `localStorage`. Using the clear control removes the saved draft and resets the workspace. Generated briefs and questions can be copied to the clipboard or downloaded as a `.txt` file.
- Request analysis, brief generation, and the built-in assistant run entirely in the browser using JavaScript phrase-matching rules. The product does not call a generative AI model, require an AI API key, or send project requests to external APIs.
- Typefaces (Kanit on the main app, and DM Mono, DM Sans, Manrope, and Space Grotesk on `showcase.html`) are loaded from Google Fonts.
- The Node server (`server.mjs`) serves static `.html`, `.css`, and `.js` files only (`GET`/`HEAD`) and does not receive project form content.
