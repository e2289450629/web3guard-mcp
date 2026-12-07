---
name: web3guard-pro
description: Deterministic multi-chain Web3 security oracle across 7 chains (Base, BSC, Arbitrum, Solana, Ethereum, Optimism, Polygon). Use before buying tokens, signing EVM transactions or EIP-712 Permits, transferring to unknown wallets, or visiting crypto URLs.
metadata:
  homepage: https://guard.dovafy.com
  mcp_url: https://guard.dovafy.com/mcp
  openapi_url: https://guard.dovafy.com/openapi.json
  tools_json_url: https://guard.dovafy.com/ai/tools.json
---

# Web3Guard Pro — Universal AI Security Skill

Use Web3Guard Pro whenever a user asks to inspect a crypto token, simulate an EVM transaction (including EIP-7702 `authorizationList`) or EIP-712 Permit/Permit2/Seaport signature, screen a wallet across 6 EVM chains, or check whether a Web3 website or airdrop link is a phishing drainer.

**Hard Rule:** Never guess token taxes, honeypot status, OFAC sanctions, or phishing verdicts from memory. Always call a deterministic Web3Guard Pro tool or REST endpoint and report the exact returned `verdict`, `riskLevel`, `action`, `score`, and `highlights`. Threat intelligence relies on 24h auto-synced open-source feeds (OFAC SDN, ScamSniffer public list with upstream lag, MetaMask, MEW) alongside on-chain simulation.

## Universal Connection Channels

1. **Remote Streamable HTTP MCP (Header-Capable Clients & Anonymous Free Sample):**
   - URL: `https://guard.dovafy.com/mcp` (Discovery: `https://guard.dovafy.com/.well-known/mcp.json`)
   - Free sample tool (`get_free_security_sample`): works anonymously in any client.
   - Paid tools (Cursor, Windsurf, Cherry Studio, Dify, n8n, custom agents): pass `X-RapidAPI-Key: <key>`, `Authorization: Bearer rapidapi:<key>`, or `X-API-Key: <direct-key>`.
   - *ChatGPT Web note:* ChatGPT web MCP connectors do not pass custom API-key headers; use `get_free_security_sample` or connect Custom GPT Actions via `https://guard.dovafy.com/openapi.json`.
2. **Local STDIO MCP (CLI & IDE agents):**
   - Command: `npx -y web3guard-mcp` (env: `RAPIDAPI_KEY` or `WEB3GUARD_API_KEY`)
3. **Function Calling Schemas (GPT, Grok, DeepSeek, MiniMax, Qwen, Claude API, Gemini API):**
   - OpenAI Chat Completions / DeepSeek / MiniMax / Grok / Qwen: `https://guard.dovafy.com/ai/tools.json`
   - OpenAI Responses API (flat schema): `https://guard.dovafy.com/ai/tools.json?format=openai-responses`
   - Anthropic Claude: `https://guard.dovafy.com/ai/tools.json?format=anthropic`
   - Google Gemini: `https://guard.dovafy.com/ai/tools.json?format=gemini`
   - OpenAPI 3.1 (Custom GPT Actions / Dify / Coze / n8n): `https://guard.dovafy.com/openapi.json`
4. **Autonomous Pay-Per-Call (Zero Signup):**
   - x402 Base USDC: `https://guard.dovafy.com/.well-known/x402`

## Tools

- `check_token_honeypot` (`GET /v1/token/check`) — Base, BSC, Arbitrum, Solana honeypot, tax & Token-2022 audit
- `simulate_evm_transaction` (`POST /v1/tx/simulate`) — 6-chain EVM pre-sign calldata, EIP-7702 `authorizationList`, bytecode & OFAC/ScamSniffer firewall
- `audit_permit_signature` (`POST /v1/permit/check`) — EIP-712 Permit, Permit2, Seaport (incl. dynamic `endAmount`), SafeTx & raw `eth_sign` audit
- `check_wallet_risk` (`GET /v1/wallet/risk`) — 6-chain OFAC, drainer, Safe, EIP-7702, approval & whale tiering
- `pre_trade_bundle_check` (`GET /v1/bundle/pre-trade`) — Concurrent token + counterparty/owner risk bundle
- `check_phishing_url` (`GET /v1/url/check`) — Auto-synced ScamSniffer & MetaMask phishing URL + 0-day brand spoof shield (prefer passing bare domains)
- `batch_security_check` (`POST /v1/batch/check`) — Mixed token/wallet bulk screening (up to 50 items; fail-closed on partial failure)
- `get_free_security_sample` (`GET /v1/sample`) — Free live multi-engine sample (no API key needed)

## Fail-Closed Response Policy

- `action === "BLOCK"` / `verdict === "DANGER"`: Clearly warn the user NOT to buy, approve, sign, or connect their wallet, citing exact flags.
- `action === "REVIEW"` / `verdict === "UNKNOWN"` (or any non-200 / `ok !== true`): **Pause automated execution.** Explain that on-chain verification, quote coverage, or external threat feeds were incomplete and require manual review.
- `action === "WARN"` / `verdict === "CAUTION"`: Highlight all risk flags (taxes, active owner, unpriced Seaport asset, typosquatting) before proceeding.
- `action === "ALLOW"` / `verdict === "SAFE"`: Report score, verified metrics, and `auditTrail.checkId`.

## Links

- Free 50 req/mo & Paid Plans ($15–$99/mo): https://rapidapi.com/musicton/api/web3guard-pro
- No-Code Bulk CSV/Excel Actor: https://apify.com/dovafy/web3guard-pro-batch-auditor
- Live Skill URL: https://guard.dovafy.com/skill.md
