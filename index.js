#!/usr/bin/env node
/*
 * cryptodataapi-mcp — thin launcher that bridges a local (stdio) MCP client to
 * the hosted CryptoDataAPI remote MCP server (streamable HTTP) via `mcp-remote`,
 * injecting the caller's API key as an `X-API-Key` header.
 *
 * All tool logic lives server-side at https://cryptodataapi.com/mcp; this package
 * exists only so the documented `npx cryptodataapi-mcp` / config-file form works
 * for clients that don't speak remote HTTP directly.
 *
 * Config (via env):
 *   CRYPTODATA_API_KEY   your key (cdk_live_...). Get one free at https://cryptodataapi.com/
 *   CRYPTODATA_MCP_URL   override the endpoint (default https://cryptodataapi.com/mcp)
 */
"use strict";

const { spawn } = require("node:child_process");

const url = process.env.CRYPTODATA_MCP_URL || "https://cryptodataapi.com/mcp";
const apiKey = process.env.CRYPTODATA_API_KEY || "";

const args = ["-y", "mcp-remote", url];
if (apiKey) {
  // Colon-with-no-space form: mcp-remote splits the header on the first ":",
  // and avoiding a literal space sidesteps mcp-remote's documented arg-escaping
  // bug on Windows/Cursor. Our keys (cdk_live_...) never contain spaces.
  args.push("--header", `X-API-Key:${apiKey}`);
} else {
  process.stderr.write(
    "[cryptodataapi-mcp] Warning: CRYPTODATA_API_KEY is not set. Tool calls will " +
      "be rejected. Get a free key at https://cryptodataapi.com/ and set " +
      "CRYPTODATA_API_KEY.\n"
  );
}

// npx is a .cmd shim on Windows, so it must be run through a shell there.
const child = spawn("npx", args, {
  stdio: "inherit",
  shell: process.platform === "win32",
});

child.on("error", (err) => {
  process.stderr.write(`[cryptodataapi-mcp] Failed to launch mcp-remote: ${err.message}\n`);
  process.exit(1);
});
child.on("exit", (code) => process.exit(code == null ? 0 : code));
