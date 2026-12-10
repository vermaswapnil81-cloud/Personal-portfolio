# Ask Donna · portfolio assistant

Donna sits outside the homepage layout and uses the same blue and typography as the portfolio. Visitors can ask about Swapnil, his featured work, or the experience listed in his publicly linked résumé. The knowledge source is `src/lib/donna.mjs`. It contains no private chat history, private contact details, unofficial research claims, or unpublished projects.

## Apply and preview

1. Extract the ZIP. Copy only `ask-donna.patch` into the `my-portfolio` project folder next to `package.json`.
2. Open the VS Code terminal in `my-portfolio`. Run `git status --short`; commit or stash your own unfinished changes first if necessary. Use a new branch so you can review before touching `main`.
3. Run:

   ```powershell
   git switch -c ask-donna
   git apply --3way -- ask-donna.patch
   npm ci
   npm run dev
   ```

4. Open the localhost URL printed by Next.js. Click **Ask Donna** at bottom right. Try **Experience**, or ask “What was his role on Blurt Bomb?”
5. Run `npm run build` before deploying. Run `node --test tests/donna*.test.mjs` from the repository root to check the response and API logic.

The patch is based on the portfolio's GitHub `main` at `3eedbe6`. It corrects filename capitalization for Linux and removes a broken duplicate at `src/app/src/app/page.js`; the actual homepage is `src/app/page.js` and remains in place. Neither asset files nor lockfiles are changed.

## Portfolio mode (default)

The chat works without an API key. It uses built-in answers based on the featured work and résumé. If a detail is missing, it links to an approved section or the PDF rather than making a claim. Questions aren't persisted by the widget or its endpoint. Hosting infrastructure may still produce normal request logs.

## Optional live AI

Enable this only in a private preview first. Add the following server-only settings to `.env.local` or your private hosting environment, and restart the app. Never paste an API key into chat, commit it to Git, or put it in a `NEXT_PUBLIC_` variable.

```dotenv
DONNA_LIVE_AI=true
OPENAI_API_KEY=your_server_key
# Optional override:
# DONNA_OPENAI_MODEL=gpt-4.1-mini
```

In live mode, each question is sent to OpenAI with the curated public portfolio facts and `store: false`. Live calls are not required or enabled by this patch. Before public rollout, disclose that questions go to OpenAI, set a project budget/usage alerts and a shared host-level rate limit for `POST /api/donna`. The included per-instance limit is a backstop, not a distributed quota. When live AI is turned off, out of quota, or unavailable, Donna uses the built-in answers. Test a known question and an out-of-scope question before publishing.

[OpenAI Responses API reference](https://developers.openai.com/api/reference/resources/responses/methods/create).
