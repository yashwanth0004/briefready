# BriefReady

BriefReady helps freelancers and small teams turn a rough project request into a reviewable brief. It preserves the original request, separates confirmed details from unclear wording and missing decisions, and produces editable client questions and a draft scope.

## Run locally

Start the static file server with `node server.mjs`, then open <http://127.0.0.1:4173>.

## Data handling and service disclosure

- Briefs, analysis, answers and preferences are saved in the browser's `localStorage`. The **Clear Stored Data** control removes the saved state.
- Request analysis and brief guidance run in the browser using JavaScript phrase-matching rules. The product does not call a generative AI model or require an AI API key.
- The assistant uses built-in replies for common questions. An unmatched general-knowledge question can send its topic to the matching-language Wikipedia REST API and show the returned summary with a source link. Project requests and brief context are not sent to Wikipedia.
- Voice input uses the browser's speech-recognition feature. On-device recognition is selected when the browser supports it; otherwise the browser's speech service may process the audio. Availability and language support depend on the user's browser and device.
- The Kanit typeface is loaded from Google Fonts.
- The Node server serves static files only and does not receive project form content.

## Development assistance

OpenAI Codex was used as an AI coding assistant to help implement and revise this project. The running product does not use a generative AI model. Disclose this development assistance, the Wikipedia REST API, Google Fonts, browser speech recognition, and any reused templates or code in the hackathon submission.
