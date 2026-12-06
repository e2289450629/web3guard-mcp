# web3guard-mcp

**Official Model Context Protocol (MCP) server for [Web3Guard Pro](https://guard.dovafy.com)** — give **Claude Desktop, Cursor, Windsurf, Claude Code, and autonomous AI agents** deterministic, real-time Web3 security tools across **7 chains** with zero LLM guesswork.

- **Zero dependencies** (pure Node.js >= 18 ESM, starts in <100ms)
- **8 deterministic security tools** under one API key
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
| `check_phishing_url` | All Web3 URLs | Zero-RPC screening against live ScamSniffer & MetaMask phishing blacklists plus 0-day brand-spoofing & typosquatting detection |
| `batch_security_check` | Mixed tokens + wallets | Audit multiple targets in one request (up to 50 on Direct, 35 on RapidAPI Mega) |
| `get_free_security_sample` | Multi-engine demo | Live cached multi-engine output — **works with no API key** |

---

## Quick Setup (30 Seconds)

### 1. Get a Free API Key
- **Free Tier (`50 req/month`) & Paid Plans (`$15–$99/mo`) on RapidAPI**: [Subscribe on RapidAPI](https://rapidapi.com/musicton/api/web3guard-pro)
- **Bulk No-Code CSV/Excel Audits**: [Web3Guard Pro on Apify Store](https://apify.com/dovafy/web3guard-pro-batch-auditor)
- **Direct Commercial Key (`X-API-Key`)**: [https://guard.dovafy.com](https://guard.dovafy.com) (`support@dovafy.com`)

### 2. Add to Claude Desktop / Cursor / Windsurf

Add this to your MCP config (`claude_desktop_config.json` or `.cursor/mcp.json`):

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

Or if using a direct commercial key from `guard.dovafy.com`:

```json
{
  "mcpServers": {
    "web3guard": {
      "command": "npx",
      "args": ["-y", "web3guard-mcp"],
      "env": {
        "WEB3GUARD_API_KEY": "YOUR_DIRECT_API_KEY"
      }
    }
  }
}
```

### 3. Add to Claude Code (CLI)

```bash
claude mcp add web3guard -e RAPIDAPI_KEY=YOUR_RAPIDAPI_KEY -- npx -y web3guard-mcp
```

---

## Example Prompts to Try
- *"Check if Base token `0x532f27101965dd16442E59d40670FaF5eBB142E4` is a honeypot and tell me its buy/sell tax."*
- *"Audit this Solana Token-2022 mint `JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN` for hidden transfer fees or permanent delegate."*
- *"Check if `https://metamask-airdrop-claim.xyz` is a phishing site."*
- *"Screen wallet `0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045` across all 6 EVM chains for OFAC/drainer exposure and whale tier."*

---

## Links & Support
- API Portal & OpenAPI Docs: [https://guard.dovafy.com](https://guard.dovafy.com)
- RapidAPI Marketplace: [https://rapidapi.com/musicton/api/web3guard-pro](https://rapidapi.com/musicton/api/web3guard-pro)
- Apify Store Batch Actor: [https://apify.com/dovafy/web3guard-pro-batch-auditor](https://apify.com/dovafy/web3guard-pro-batch-auditor)
- Support: `support@dovafy.com`

## License
MIT (thin MCP client bridge only; backend Web3Guard Pro engines are hosted at `https://guard.dovafy.com`).
