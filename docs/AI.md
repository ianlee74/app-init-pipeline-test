# AI

How App Init Pipeline Test uses AI models: which providers it offers, how keys are kept, and how code in
the app should call a model.

## Providers

| Provider | Id | Kind | Default model | Set up with |
| --- | --- | --- | --- | --- |
| Ollama (on this computer) | `ollama` | Local server | `llama3.2` | Server address in Settings |
| Claude subscription (Claude Code) | `claude-code` | CLI subscription | `claude-opus-5-5` | Claude Code installed and signed in |

The default provider is `claude-code`; users change it in Settings → AI providers.

## Calling a model

Everything goes through `AiService.chat` in the main process (`src/main/ai/service.ts`):

```ts
const r = await ai.chat({ system: "…", messages: [{ role: "user", content: "…" }] });
// r.text, r.provider, r.model, r.usage, r.ms
```

- Leave out `provider` and `model` to use the user's choices. Pass them only when a feature
  needs a specific one, and say why in the code.
- The renderer calls `ai:chat` (or a feature's own command) over IPC; it never talks to a
  provider directly.
- Keep prompts in the main process, next to the feature that uses them, as named constants or
  functions (see `src/main/assistant.ts`). Describe each feature's prompt and model choice here.
- Show errors to the user as they come back: they're written to be read.
- Anthropic requests on current models opt into server-side refusal fallbacks (`fallbacks:
  "default"`), so a request a safety classifier declines is retried on a suitable model rather than
  failing (`src/main/ai/anthropic.ts`).

## Keys

- Stored in `ai.json` in the app's data folder, encrypted with Electron's `safeStorage` (DPAPI on
  Windows, Keychain on macOS, Secret Service on Linux).
- On Linux without a key store, Electron would fall back to a fixed key, so the app refuses to save
  keys and suggests the environment variable instead (`src/main/secrets.ts`).
- Keys never go to the renderer (only the last four characters, as a hint), never into logs, and
  only ever to their own provider.
- Subscription providers run their CLI with API-key variables removed, so the signed-in plan is
  used.

## Adding a provider

1. Add its id to `ProviderId` in `src/shared/ai.ts`.
2. Write `src/main/ai/<name>.ts` implementing `Provider` (`src/main/ai/provider.ts`).
3. List it in `src/main/ai/index.ts`.
4. Add a test, a row to the table above, and its setup to the user guide (a test checks the guide
   names it).

## The Assistant

The **Assistant** panel (`src/renderer/components/Assistant.tsx`) sends the conversation to
`assistant:ask`, which calls the default provider with the user guide as its reference
(`src/main/assistant.ts`). It's only as good as [the user guide](USER-GUIDE.md): keep the guide
complete and current.

## Feature prompts

<!-- One row per AI feature: what it does, where its prompt lives, which provider and model it uses and why. -->

| Feature | Prompt | Provider / model |
| --- | --- | --- |
| Assistant | `src/main/assistant.ts` | Default provider and model |
