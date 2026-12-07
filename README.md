# web3guard-mcp

**Official Model Context Protocol (MCP) & Universal AI Integration Pack for [Web3Guard Pro](https://guard.dovafy.com)** — give **ChatGPT, OpenAI Codex, Claude, Google Gemini, Grok, DeepSeek, MiniMax, Cursor, Windsurf, Cline, Cherry Studio, Dify, Coze, n8n, and any autonomous AI agent** deterministic, real-time Web3 security tools across **7 chains** with zero LLM guesswork.

- **Two MCP Transports Included:**
  1. **Remote Streamable HTTP MCP (No install — Web, Mobile & Cloud AI):** `https://guard.dovafy.com/mcp`
  2. **Local STDIO MCP (Zero dependencies, Node.js >= 18):** `npx -y web3guard-mcp`
- **Universal LLM Support:** Ready-made Function Calling JSON (`/ai/tools.json`), OpenAPI 3.1 (`/openapi.json`), Portable Agent Skill (`/skill.md`), A2A Agent Card (`/.well-known/agent.json`), and zero-signup x402 Base USDC (`/.well-known/x402`)
- **8 deterministic security tools** + 3 reusable audit prompts + 3 documentation resources under one API key
- **Works immediately with zero signup** via `get_free_security_sample`, or connect a free **RapidAPI** key (`50 calls/month free`, Pro `$15/month`)

---

## Included MCP Tools

| Tool | Coverage | What It Detects |
| :--- | :--- | :--- |
| `check_token_honeypot` | Base, BSC, Arbitrum, Solana | Pinned-block `buy -> transfer -> sell` simulation, exact buy/sell/transfer tax %, Solana SPL & Token-2022 TLV hidden fees/permanent delegate, proxy & dangerous owner checks, top-1000 impersonation |
| `simulate_evm_transaction` | Base, Ethereum, Arbitrum, Optimism, Polygon, BSC | Recursive calldata decoding, live OFAC/ScamSniffer/MEW drainer screening, bytecode hazards, `eth_call` simulation |
| `audit_permit_signature` | 6 EVM chains | EIP-712 Permit, DAI Permit, Permit2, Seaport zero-price NFT orders, SafeTx, and blind `eth_sign` drainers |
| `check_wallet_risk` | 6 EVM chains | OFAC SDN sanctions, ScamSniffer/MEW darklists, Safe `M-of-N`, EIP-7702 delegation, unlimited ERC-20 approval exposure, 7-tier USD whale profile |
| `pre_trade_bundle_check` | Multi-chain | Concurrent token honeypot audit + counterparty/owner wallet risk check in one call |
| `check_phishing_url` | All Web3 URLs | Zero-RPC screening against 484k+ live ScamSniffer & MetaMask phishing blacklists plus 0-day brand-spoofing & typosquatting detection |
| `batch_security_check` | Mixed tokens + wallets | Audit multiple targets in one request (up to 50 on Direct, 35 on RapidAPI Mega) |
| `get_free_security_sample` | Multi-engine demo | Live cached multi-engine output — **works with no API key** |

---

## Step 1: Get a Free API Key (Optional for `get_free_security_sample`)

- **Free Tier (`50 req/month`) & Paid Plans (`$15–$99/mo`) on RapidAPI**: [Subscribe on RapidAPI](https://rapidapi.com/musicton/api/web3guard-pro)
- **Bulk No-Code CSV/Excel Audits**: [Web3Guard Pro on Apify Store](https://apify.com/dovafy/web3guard-pro-batch-auditor)
- **Direct Commercial Key (`X-API-Key`)**: [https://guard.dovafy.com](https://guard.dovafy.com) (`support@dovafy.com`)
- **Zero-Signup Autonomous Agents (Base USDC)**: [https://guard.dovafy.com/.well-known/x402](https://guard.dovafy.com/.well-known/x402)

---

## Step 2: Connect Your AI Tool (Copy & Paste)

### Option A — Remote Streamable HTTP MCP (No Install: ChatGPT Web, Claude.ai Web/Mobile, Cursor, Cherry Studio, Dify, Coze, n8n, Cloud/Browser AI)

Point any Remote MCP / Connectors client to:

- **Server URL:** `https://guard.dovafy.com/mcp`
- **Transport:** `Streamable HTTP` (stateless JSON-RPC 2.0)
- **Auth Header (choose one):**
  - RapidAPI key header: `X-RapidAPI-Key: YOUR_RAPIDAPI_KEY`
  - If your client only has a **Bearer Token** box: `Authorization: Bearer rapidapi:YOUR_RAPIDAPI_KEY`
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

### Option B — Local CLI One-Liners (Claude Code, OpenAI Codex CLI, Google Gemini CLI)

```bash
# Claude Code
claude mcp add web3guard -e RAPIDAPI_KEY=YOUR_RAPIDAPI_KEY -- npx -y web3guard-mcp

# OpenAI Codex CLI
codex mcp add web3guard --env RAPIDAPI_KEY=YOUR_RAPIDAPI_KEY -- npx -y web3guard-mcp

# Google Gemini CLI
gemini mcp add web3guard -e RAPIDAPI_KEY=YOUR_RAPIDAPI_KEY -- npx -y web3guard-mcp
```

### Option C — Desktop & IDE MCP Config (Claude Desktop, Cursor, Windsurf, Cline, Roo Code, Trae, Antigravity, Cherry Studio, OpenClaw)

Add to your `mcp.json` / `claude_desktop_config.json`:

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

*(Using a direct key from `guard.dovafy.com`? Replace `"RAPIDAPI_KEY"` with `"WEB3GUARD_API_KEY"`.)*

### Option D — Native LLM APIs & Workflow Builders (GPT, Grok, DeepSeek, MiniMax, Qwen, Kimi, Mistral, Claude API, Gemini API, Dify, Coze, n8n)

- **ChatGPT Custom GPTs (Actions) / Dify / Coze / FastGPT / n8n**: Import OpenAPI URL `https://guard.dovafy.com/openapi.json`
- **OpenAI GPT / xAI Grok / DeepSeek / MiniMax / Qwen / Kimi / OpenRouter / Ollama (`tools`)**:
  ```bash
  curl https://guard.dovafy.com/ai/tools.json
  ```
- **Anthropic Claude Messages API (`tools`)**:
  ```bash
  curl "https://guard.dovafy.com/ai/tools.json?format=anthropic"
  ```
- **Google Gemini API (`functionDeclarations`)**:
  ```bash
  curl "https://guard.dovafy.com/ai/tools.json?format=gemini"
  ```
- **Portable Agent Skill (`SKILL.md`)**:
  ```bash
  curl https://guard.dovafy.com/skill.md
  ```

---

## Example Prompts to Try

- *"Check if Base token `0x532f27101965dd16442E59d40670FaF5eBB142E4` is a honeypot and tell me its buy/sell tax."*
- *"Audit this Solana Token-2022 mint `JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN` for hidden transfer fees or permanent delegate."*
- *"Check if `https://metamask-airdrop-claim.xyz` is a phishing site."*
- *"Screen wallet `0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045` across all 6 EVM chains for OFAC/drainer exposure and whale tier."*

---

## Links & Support

- API Portal & Docs: [https://guard.dovafy.com](https://guard.dovafy.com)
- Remote MCP Discovery: [https://guard.dovafy.com/.well-known/mcp.json](https://guard.dovafy.com/.well-known/mcp.json)
- RapidAPI Marketplace: [https://rapidapi.com/musicton/api/web3guard-pro](https://rapidapi.com/musicton/api/web3guard-pro)
- Apify Store Batch Actor: [https://apify.com/dovafy/web3guard-pro-batch-auditor](https://apify.com/dovafy/web3guard-pro-batch-auditor)
- Support: `support@dovafy.com`

## License

MIT (thin MCP client bridge & portable `SKILL.md` only; backend Web3Guard Pro engines are hosted at `https://guard.dovafy.com`).
