# web3guard-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-e2289450629-web3guard-mcp-ed176ee3/badge.svg)](https://www.tensorblock.co/mcp/servers/github-e2289450629-web3guard-mcp-ed176ee3)

[![web3guard-mcp MCP server](https://glama.ai/mcp/servers/e2289450629/web3guard-mcp/badges/score.svg)](https://glama.ai/mcp/servers/e2289450629/web3guard-mcp)

**Official Model Context Protocol (MCP) & Universal AI Integration Pack for [Web3Guard Pro](https://guard.dovafy.com)** — give **Claude, OpenAI Codex, Google Gemini, Cursor, Windsurf, Cline, Cherry Studio, Dify, n8n, Telegram trading bots, and LLM APIs (GPT, Grok, DeepSeek, MiniMax, Qwen)** deterministic Web3 security tools across **7 chains** with zero LLM guesswork.

- **Two MCP Transports Included:**
  1. **Local STDIO MCP (Zero dependencies, Node.js >= 18):** `npx -y web3guard-mcp`
  2. **Remote Streamable HTTP MCP (Header-capable clients + free anonymous sample):** `https://guard.dovafy.com/mcp`
- **Universal LLM Support:** OpenAI Chat Completions & Responses API (`/ai/tools.json`, `?format=openai-responses`), Anthropic (`?format=anthropic`), Gemini (`?format=gemini`), OpenAPI 3.1 (`/openapi.json`), Portable Agent Skill (`/skill.md`), and zero-signup x402 Base USDC (`/.well-known/x402`)
- **8 deterministic security tools** + 3 reusable audit prompts + 3 documentation resources under one API key
- **Works immediately with zero signup** via `get_free_security_sample`, or connect a free **RapidAPI** key (`50 calls/month free`, Pro `$15/month`)

---

## Coverage Matrix & Included MCP Tools

| Tool | Chain Coverage | What It Detects |
| :--- | :--- | :--- |
| `check_token_honeypot` | **4 chains:** Base, BSC, Arbitrum, Solana | Pinned-block `buy -> transfer -> sell` simulation, exact buy/sell/transfer tax %, Solana SPL & Token-2022 TLV hidden fees/permanent delegate, Jupiter round-trip check, proxy & dangerous owner checks |
| `simulate_evm_transaction` | **6 EVM chains:** Base, Ethereum, Arbitrum, Optimism, Polygon, BSC | Recursive calldata decoding, **EIP-7702 `authorizationList`** screening, 24h auto-synced OFAC/ScamSniffer/MEW feeds, bytecode hazards, read-only `eth_call` simulation |
| `audit_permit_signature` | **6 EVM chains** | EIP-712 Permit, DAI Permit, Permit2, Seaport dynamic `startAmount`/`endAmount` & zero-price NFT orders, SafeTx, and blind `eth_sign` drainers |
| `check_wallet_risk` | **6 EVM chains** | 24h auto-synced OFAC SDN, ScamSniffer/MEW darklists, Safe `M-of-N`, EIP-7702 delegation, unlimited ERC-20 approval exposure, 7-tier USD whale profile |
| `pre_trade_bundle_check` | Token chain + 6 EVM chains | Concurrent token honeypot audit + counterparty/owner wallet risk check in one call |
| `check_phishing_url` | All Web3 domains | Zero-RPC screening against 24h auto-synced ScamSniffer (public list with upstream lag) & MetaMask blacklists plus 0-day brand-spoofing & typosquatting heuristics (fails closed to `UNKNOWN/REVIEW` if blacklists are unavailable) |
| `batch_security_check` | Mixed tokens + wallets | Audit multiple targets in one request (up to 50 Direct, 35 RapidAPI Mega; fail-closed `REVIEW` if any item fails) |
| `get_free_security_sample` | Multi-engine demo | Live cached multi-engine output — **works with no API key** |

---

## Step 1: Get a Free API Key (Optional for `get_free_security_sample`)

- **Free Tier (`50 req/month` hard limit) & Paid Plans (`$15–$99/mo`) on RapidAPI**: [Subscribe on RapidAPI](https://rapidapi.com/musicton/api/web3guard-pro)
- **Bulk No-Code CSV/Excel Audits**: [Web3Guard Pro on Apify Store](https://apify.com/dovafy/web3guard-pro-batch-auditor)
- **Direct Commercial Key (`X-API-Key`)**: [https://guard.dovafy.com](https://guard.dovafy.com) (`support@dovafy.com`)
- **Zero-Signup Autonomous Agents (Base USDC)**: [https://guard.dovafy.com/.well-known/x402](https://guard.dovafy.com/.well-known/x402)

---

## Step 2: Connect Your AI Tool (Copy & Paste)

### Option A — Local STDIO MCP (Claude Code, OpenAI Codex CLI, Google Gemini CLI)

```bash
# Claude Code
claude mcp add web3guard -e RAPIDAPI_KEY=YOUR_RAPIDAPI_KEY -- npx -y web3guard-mcp

# OpenAI Codex CLI
codex mcp add web3guard --env RAPIDAPI_KEY=YOUR_RAPIDAPI_KEY -- npx -y web3guard-mcp

# Google Gemini CLI
gemini mcp add web3guard -e RAPIDAPI_KEY=YOUR_RAPIDAPI_KEY -- npx -y web3guard-mcp
```

Desktop & IDE JSON (`claude_desktop_config.json`, `.cursor/mcp.json`, Windsurf, Cline, Roo Code, Trae, Antigravity, Cherry Studio, OpenClaw):

```json
{
  "mcpServers": {
    "web3guard": {
      "command": "npx",
      "args": ["-y", "web3guard-mcp"],
      "env": {
        "RAPIDAPI_KEY": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

### Option B — Remote Streamable HTTP MCP (Header-Capable Clients)

Works in **Cursor (Remote MCP), Windsurf, Cherry Studio, Dify, n8n (Streamable HTTP MCP node), Gemini CLI (`httpUrl`), and custom agents** that support custom HTTP headers:

- **Server URL:** `https://guard.dovafy.com/mcp`
- **Transport:** Stateless `Streamable HTTP` (note: legacy SSE-only `GET /mcp` returns `405 Method Not Allowed`)
- **Auth Header (choose one):**
  - RapidAPI key header: `X-RapidAPI-Key: YOUR_RAPIDAPI_KEY`
  - Bearer token field: `Authorization: Bearer rapidapi:YOUR_RAPIDAPI_KEY`
  - Direct commercial key: `X-API-Key: YOUR_DIRECT_KEY` (or `Authorization: Bearer YOUR_DIRECT_KEY`)

```json
{
  "mcpServers": {
    "web3guard-remote": {
      "url": "https://guard.dovafy.com/mcp",
      "headers": {
        "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

> **ChatGPT Web note:** ChatGPT web MCP connectors do not send custom API-key headers (you can run `get_free_security_sample` anonymously). For authenticated ChatGPT usage, import `https://guard.dovafy.com/openapi.json` into **ChatGPT Custom GPT Actions** with a direct `X-API-Key`, or use **OpenAI Codex CLI** via Option A.

### Option C — Native LLM APIs & Workflow Builders (GPT, Grok, DeepSeek, MiniMax, Qwen, Claude API, Gemini API, Dify, Coze, n8n)

- **OpenAI Chat Completions / xAI Grok / DeepSeek / MiniMax / Qwen / OpenRouter / Ollama**:
  `curl https://guard.dovafy.com/ai/tools.json`
- **OpenAI Responses API** (flat top-level `name`/`parameters`):
  `curl "https://guard.dovafy.com/ai/tools.json?format=openai-responses"`
- **Anthropic Claude Messages API**:
  `curl "https://guard.dovafy.com/ai/tools.json?format=anthropic"`
- **Google Gemini API (`functionDeclarations`)**:
  `curl "https://guard.dovafy.com/ai/tools.json?format=gemini"`
- **OpenAPI 3.1 (Custom GPT Actions / Dify / Coze / n8n)** & **Portable Skill**:
  `https://guard.dovafy.com/openapi.json` · `https://guard.dovafy.com/skill.md`

### Option D — Fail-Closed Telegram / Trading Bot Snippet (RapidAPI Key)

```js
const res = await fetch(
  'https://web3guard-pro.p.rapidapi.com/v1/bundle/pre-trade?chain=base&token=0x532f27101965dd16442E59d40670FaF5eBB142E4',
  {
    headers: {
      'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
      'X-RapidAPI-Host': 'web3guard-pro.p.rapidapi.com',
    },
  },
);
const report = await res.json();
if (!res.ok || report.ok !== true || report.action !== 'ALLOW') {
  throw new Error(`Trade halted (${report.action ?? res.status}): ${report.summary ?? 'unverified'}`);
}
```

---

## Links & Support

- API Portal & Docs: [https://guard.dovafy.com](https://guard.dovafy.com)
- Remote MCP Discovery: [https://guard.dovafy.com/.well-known/mcp.json](https://guard.dovafy.com/.well-known/mcp.json)
- RapidAPI Marketplace: [https://rapidapi.com/musicton/api/web3guard-pro](https://rapidapi.com/musicton/api/web3guard-pro)
- Apify Store Batch Actor: [https://apify.com/dovafy/web3guard-pro-batch-auditor](https://apify.com/dovafy/web3guard-pro-batch-auditor)
- Support: `support@dovafy.com`

## License

MIT (thin MCP client bridge & portable `SKILL.md` only; backend Web3Guard Pro engines are hosted at `https://guard.dovafy.com`).
