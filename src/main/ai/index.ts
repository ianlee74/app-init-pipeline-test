import { ollama } from "./ollama.js";
import type { Provider } from "./provider.js";
import { claudeCode } from "./subscriptions.js";

/** The providers this app offers, in the order Settings lists them. See docs/AI.md. */
export const PROVIDERS: Provider[] = [
  ollama,
  claudeCode,
];
