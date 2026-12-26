# cryptodataapi-mcp
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-venture-ai-labs-cryptodataapi-mcp-888737d5/badge.svg)](https://www.tensorblock.co/mcp/servers/github-venture-ai-labs-cryptodataapi-mcp-888737d5)


MCP server for [CryptoDataAPI](https://cryptodataapi.com) — plug live crypto market
intelligence into any AI agent (Claude, Cursor, Windsurf, or any MCP client) as
native tools.

**Tools:** market health score, cross-exchange funding & open interest,
liquidations, Fear & Greed, Hyperliquid perp prices, HMM market-regime
probabilities, and 500+ coin profiles.

This package is a thin stdio→remote bridge to the hosted server at
`https://cryptodataapi.com/mcp` (all tool logic runs server-side). Prefer the
**remote** install below if your client supports it — no Node required.

## Tiers — each one is genuinely useful

**Free** (no card — grab one at <https://cryptodataapi.com/>) already covers the
whole market picture: market-health scores, short/long-term regime reads, Fear &
Greed, macro, ETF & stablecoin flows, BTC cycle indicators, 2,000+ coin profiles &
live prices, and **full-universe funding + open interest across all 229 Hyperliquid
perps** — plus BTC order book & liquidations. Enough to build and run a real agent.

**Pro** (from $29/mo) unlocks the proprietary per-coin signals for **every** coin,
not just BTC — quant regime & forward-looking probabilities, dealer gamma (GEX),
whale activity, trader positioning, liquidation heatmaps and L2 order books
universe-wide — plus trading indicators, 3× the per-minute rate limit and 10× the
daily quota.

**Pro Plus** (from $99/mo) adds the historical & bulk layer — the 2020→now regime
archive (Parquet), a point-in-time probability audit trail, and backtesting data.

Agents can subscribe themselves autonomously over [x402](https://x402.org) (gasless
USDC) — see <https://cryptodataapi.com/ai-agents>.

## Install

### Remote (recommended — no Node needed)

```bash
claude mcp add --transport http cryptodataapi \
  https://cryptodataapi.com/mcp \
  --header "X-API-Key: cdk_live_YOUR_KEY"
```

### Stdio (this package)

```bash
CRYPTODATA_API_KEY=cdk_live_YOUR_KEY claude mcp add cryptodataapi -- npx -y cryptodataapi-mcp
```

Or in a client config file (Claude Desktop / Cursor):

```json
{
  "mcpServers": {
    "cryptodataapi": {
      "command": "npx",
      "args": ["-y", "cryptodataapi-mcp"],
      "env": { "CRYPTODATA_API_KEY": "cdk_live_YOUR_KEY" }
    }
  }
}
```

## Configuration

| Env var              | Default                        | Purpose                        |
| -------------------- | ------------------------------ | ------------------------------ |
| `CRYPTODATA_API_KEY` | —                              | Your API key (required)        |
| `CRYPTODATA_MCP_URL` | `https://cryptodataapi.com/mcp`| Override the endpoint          |

## Links

- Quickstart: <https://cryptodataapi.com/ai-agents>
- API docs: <https://cryptodataapi.com/api/docs>
- LLM guide: <https://cryptodataapi.com/llms.txt>

MIT © CryptoDataAPI
