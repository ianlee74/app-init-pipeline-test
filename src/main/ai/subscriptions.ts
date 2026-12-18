import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { subscriptionEnv, transcript } from "./cli.js";
import type { Provider } from "./provider.js";

/** Runs a request through a CLI in a fresh temp folder that is removed afterwards. */
async function inTemp<T>(prefix: string, fn: (dir: string) => Promise<T>): Promise<T> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  try {
    return await fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

/** A Claude subscription, through Claude Code (`claude -p`), with no tools. */
export const claudeCode: Provider = {
  id: "claude-code",
  name: "Claude subscription (Claude Code)",
  kind: "subscription",
  defaultModel: "claude-opus-5-5",
  check(ctx) {
    const exe = ctx.cli.find("claude");
    return exe
      ? { configured: true, note: `Runs Claude Code at ${exe} with the account it's signed in to.` }
      : { configured: false, note: "Install Claude Code and sign in to it, then reopen this page." };
  },
  async models() {
    return ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"];
  },
  async chat(ctx, req) {
    const exe = ctx.cli.find("claude");
    if (!exe) throw new Error("Install Claude Code and sign in to use your Claude subscription.");
    return inTemp("app-claude-", async (dir) => {
      const sys = path.join(dir, "system.md");
      fs.writeFileSync(sys, req.system || "You are a helpful assistant.");
      // --safe-mode and --strict-mcp-config: none of the user's own hooks, plugins or MCP servers run.
      const args = ["-p", "--output-format", "json", "--system-prompt-file", sys, "--no-session-persistence", "--safe-mode", "--strict-mcp-config", "--tools", ""];
      if (req.model) args.push("--model", req.model);
      const r = await ctx.cli.spawn(exe, args, { cwd: dir, input: transcript(req.messages), env: subscriptionEnv(), timeout: 600_000 });
      let j: any;
      try {
        j = JSON.parse(r.out);
      } catch {
        throw new Error(`Claude Code: ${(r.err.trim() || r.out.trim() || `exited with code ${r.code}`).slice(0, 500)}`);
      }
      if (j.is_error) throw new Error(`Claude Code: ${String(j.result || j.subtype || "the request failed").slice(0, 500)}`);
      const u = j.usage ?? {};
      return {
        text: String(j.result ?? ""),
        model: Object.keys(j.modelUsage ?? {})[0] ?? req.model,
        usage: { input: (u.input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0), output: u.output_tokens ?? 0 },
      };
    });
  },
};
