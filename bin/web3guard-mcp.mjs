#!/usr/bin/env node
/**
 * web3guard-mcp — Lightweight, zero-dependency MCP STDIO bridge for Web3Guard Pro
 * https://guard.dovafy.com | Remote Streamable HTTP MCP: https://guard.dovafy.com/mcp
 *
 * Authentication (choose one):
 *   1. RAPIDAPI_KEY=...       -> routes via https://web3guard-pro.p.rapidapi.com (Free 50/mo, Pro $15/mo)
 *   2. WEB3GUARD_API_KEY=...  -> routes directly via https://guard.dovafy.com
 *   3. No key set             -> `get_free_security_sample` still works live with zero signup!
 */

const SERVER_NAME = 'web3guard-mcp';
const SERVER_VERSION = '1.1.1';
const SUPPORTED_PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const DEFAULT_DIRECT_BASE = (process.env.WEB3GUARD_BASE_URL || 'https://guard.dovafy.com').replace(/\/$/, '');
const RAPIDAPI_HOST = process.env.WEB3GUARD_RAPIDAPI_HOST || 'web3guard-pro.p.rapidapi.com';
const RAPIDAPI_BASE = (process.env.WEB3GUARD_RAPIDAPI_BASE_URL || `https://${RAPIDAPI_HOST}`).replace(/\/$/, '');
const SUBSCRIBE_URL = 'https://rapidapi.com/musicton/api/web3guard-pro';
const APIFY_URL = 'https://apify.com/dovafy/web3guard-pro-batch-auditor';
const REQUEST_TIMEOUT_MS = 26_000;

export const TOOLS = [
  {
    name: 'check_token_honeypot',
    description:
      'Deterministic pre-trade token honeypot, buy/sell/transfer tax simulation, Token-2022 TLV inspection, and rug check across Base, BSC, Arbitrum, and Solana.',
    inputSchema: {
      type: 'object',
      properties: {
        chain: {
          type: 'string',
          enum: ['base', 'bsc', 'arbitrum', 'solana'],
          description: 'Target blockchain network.',
        },
        address: {
          type: 'string',
          description: '0x EVM token contract address or Solana Base58 token mint.',
        },
      },
      required: ['chain', 'address'],
    },
  },
  {
    name: 'simulate_evm_transaction',
    description:
      'Pre-sign EVM anti-drainer transaction firewall: recursive calldata decoding, EIP-7702 authorizationList delegation screening, bytecode scan, auto-synced OFAC/ScamSniffer/MEW drainer screening, and eth_call simulation across Base, Ethereum, Arbitrum, Optimism, Polygon, and BSC.',
    inputSchema: {
      type: 'object',
      properties: {
        chain: {
          type: 'string',
          enum: ['base', 'ethereum', 'arbitrum', 'optimism', 'polygon', 'bsc'],
          description: 'EVM chain key.',
        },
        from: { type: 'string', description: '0x sender wallet address.' },
        to: { type: 'string', description: '0x destination contract or wallet address.' },
        data: { type: 'string', description: 'Hex calldata (e.g. 0x095ea7b3... or 0x).' },
        value: { type: 'string', description: 'Optional native value in wei (default "0").' },
        authorizationList: {
          type: 'array',
          description: 'Optional EIP-7702 authorizationList items (max 16) to screen delegation contracts.',
          items: {
            type: 'object',
            properties: {
              contractAddress: { type: 'string', description: '0x EIP-7702 delegate contract address.' },
              chainId: { type: 'integer', description: 'Optional authorization chainId.' },
            },
            required: ['contractAddress'],
          },
        },
      },
      required: ['chain', 'from', 'to'],
    },
  },
  {
    name: 'audit_permit_signature',
    description:
      'Pre-sign EIP-712 Permit, DAI Permit, Permit2, Seaport NFT order, SafeTx, and raw eth_sign phishing auditor across 6 EVM chains.',
    inputSchema: {
      type: 'object',
      properties: {
        chain: {
          type: 'string',
          enum: ['base', 'ethereum', 'arbitrum', 'optimism', 'polygon', 'bsc'],
        },
        signer: { type: 'string', description: '0x signer wallet address.' },
        typedData: { type: 'object', description: 'EIP-712 typedData object (domain, types, primaryType, message).' },
        rawMessage: { type: 'string', description: 'Optional raw hex/string payload when auditing blind eth_sign requests.' },
      },
      required: ['chain'],
    },
  },
  {
    name: 'check_wallet_risk',
    description:
      '6-chain EVM wallet risk & whale profiling (OFAC SDN, ScamSniffer, MEW Darklist, Safe M-of-N multisig, EIP-7702 delegation, ERC-20 unlimited approval exposure, and USD whale tier).',
    inputSchema: {
      type: 'object',
      properties: {
        address: { type: 'string', description: '0x EVM wallet address.' },
        chains: {
          type: 'string',
          description: 'Optional comma-separated chains subset (base,ethereum,arbitrum,optimism,polygon,bsc).',
        },
        sender: {
          type: 'string',
          description: 'Optional sender wallet address to check for vanity address-poisoning lookalikes.',
        },
      },
      required: ['address'],
    },
  },
  {
    name: 'pre_trade_bundle_check',
    description:
      'One-call concurrent token honeypot audit + counterparty/owner 6-chain wallet risk screening merged into one unified verdict.',
    inputSchema: {
      type: 'object',
      properties: {
        chain: { type: 'string', enum: ['base', 'bsc', 'arbitrum', 'solana'] },
        token: { type: 'string', description: 'Token contract address or Solana mint.' },
        wallet: { type: 'string', description: 'Optional 0x counterparty or deployer wallet address.' },
        walletChains: { type: 'string', description: 'Optional comma-separated EVM chains for the wallet check.' },
      },
      required: ['chain', 'token'],
    },
  },
  {
    name: 'check_phishing_url',
    description:
      'Zero-RPC Web3 phishing website & crypto drainer domain detector backed by 484k+ live ScamSniffer & MetaMask blacklists plus 0-day brand-spoofing and typosquatting heuristics.',
    inputSchema: {
      type: 'object',
      properties: {
        url: {
          type: 'string',
          description: 'Full HTTP(S) URL or domain name to inspect (e.g. https://app.uniswap.org/swap).',
        },
      },
      required: ['url'],
    },
  },
  {
    name: 'batch_security_check',
    description:
      'Screen multiple mixed tokens and EVM wallets in a single request (plan caps: RapidAPI Basic 3, Pro 10, Ultra 20, Mega 35, Direct 50).',
    inputSchema: {
      type: 'object',
      properties: {
        items: {
          type: 'array',
          description: 'Array of { type: "token", chain, address, id? } or { type: "wallet", address, chains?, id? }.',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              type: { type: 'string', enum: ['token', 'wallet'] },
              chain: { type: 'string', enum: ['base', 'bsc', 'arbitrum', 'solana'] },
              address: { type: 'string' },
              chains: { type: 'array', items: { type: 'string' } },
            },
            required: ['type', 'address'],
          },
        },
      },
      required: ['items'],
    },
  },
  {
    name: 'get_free_security_sample',
    description:
      'Free unauthenticated live multi-engine security demo (no API key required) plus 7-chain gateway health status.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];

const PROMPTS = [
  {
    name: 'pre_trade_safety_audit',
    description: 'Audit a token (and optional deployer/counterparty wallet) before buying or swapping.',
    arguments: [
      { name: 'chain', description: 'Target chain: base, bsc, arbitrum, or solana', required: true },
      { name: 'token', description: 'Token contract address or Solana mint', required: true },
      { name: 'wallet', description: 'Optional 0x counterparty or deployer wallet address', required: false },
    ],
  },
  {
    name: 'pre_sign_tx_firewall',
    description: 'Audit an EVM transaction before wallet signing to catch drainer approvals and malicious calldata.',
    arguments: [
      { name: 'chain', description: 'EVM chain: base, ethereum, arbitrum, optimism, polygon, or bsc', required: true },
      { name: 'from', description: '0x signer wallet address', required: true },
      { name: 'to', description: '0x target contract or wallet address', required: true },
      { name: 'data', description: 'Hex calldata (default 0x)', required: false },
    ],
  },
  {
    name: 'phishing_link_check',
    description: 'Check whether a Web3 dApp URL or airdrop link is a known drainer or 0-day brand spoof.',
    arguments: [{ name: 'url', description: 'Full URL or domain to inspect', required: true }],
  },
];

const RESOURCES = [
  {
    uri: 'web3guard://docs/overview',
    name: 'Web3Guard Pro AI Reference (llms.txt)',
    description: 'Concise machine-readable overview of all 6 security engines, 7 chains, endpoints, and auth channels.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'web3guard://docs/skill',
    name: 'Web3Guard Pro Portable Agent Skill (SKILL.md)',
    description: 'Universal agent skill playbook covering Remote MCP, STDIO MCP, REST Function Calling, and x402.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'web3guard://docs/openapi',
    name: 'Web3Guard Pro OpenAPI 3.1 Specification',
    description: 'Full OpenAPI 3.1 JSON schema for REST, ChatGPT Custom GPT Actions, Dify, Coze, and SDK generators.',
    mimeType: 'application/json',
  },
];

function getAuthRoute() {
  const rapidKey = (process.env.RAPIDAPI_KEY || process.env.WEB3GUARD_RAPIDAPI_KEY || '').trim();
  const directKey = (process.env.WEB3GUARD_API_KEY || process.env.WEB3GUARD_KEY || '').trim();
  if (rapidKey) {
    return {
      mode: 'rapidapi',
      baseUrl: RAPIDAPI_BASE,
      headers: {
        'X-RapidAPI-Key': rapidKey,
        'X-RapidAPI-Host': RAPIDAPI_HOST,
      },
    };
  }
  if (directKey) {
    return {
      mode: 'direct',
      baseUrl: DEFAULT_DIRECT_BASE,
      headers: {
        'X-API-Key': directKey,
      },
    };
  }
  return { mode: 'none', baseUrl: DEFAULT_DIRECT_BASE, headers: {} };
}

async function callGateway(path, { method = 'GET', body, requiresAuth = true } = {}) {
  const route = getAuthRoute();
  if (requiresAuth && route.mode === 'none') {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              ok: false,
              error: 'API_KEY_REQUIRED',
              message:
                'Set RAPIDAPI_KEY (Free 50 req/mo tier or Pro $15/mo) or WEB3GUARD_API_KEY in your MCP server env configuration.',
              getFreeApiKey: SUBSCRIBE_URL,
              remoteHttpMcp: `${DEFAULT_DIRECT_BASE}/mcp`,
              bulkNoCodeActor: APIFY_URL,
              docs: DEFAULT_DIRECT_BASE,
              tip: 'You can run the `get_free_security_sample` tool right now with zero API key!',
            },
            null,
            2,
          ),
        },
      ],
    };
  }

  const base = requiresAuth ? route.baseUrl : DEFAULT_DIRECT_BASE;
  const headers = {
    Accept: 'application/json',
    ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    ...(requiresAuth ? route.headers : {}),
  };

  try {
    const res = await fetch(`${base}${path}`, {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const text = await res.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { raw: text };
    }
    return {
      isError: !res.ok,
      content: [
        {
          type: 'text',
          text: JSON.stringify(parsed, null, 2),
        },
      ],
    };
  } catch (err) {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              ok: false,
              error: 'NETWORK_ERROR',
              message: err instanceof Error ? err.message : String(err),
            },
            null,
            2,
          ),
        },
      ],
    };
  }
}

async function executeTool(name, args = {}) {
  const a = args && typeof args === 'object' ? args : {};
  switch (name) {
    case 'check_token_honeypot': {
      const q = new URLSearchParams({
        chain: String(a.chain ?? ''),
        address: String(a.address ?? ''),
      });
      return callGateway(`/v1/token/check?${q.toString()}`);
    }
    case 'simulate_evm_transaction':
      return callGateway('/v1/tx/simulate', {
        method: 'POST',
        body: {
          chain: a.chain,
          from: a.from,
          to: a.to,
          data: a.data ?? '0x',
          value: a.value ?? '0',
          ...(a.authorizationList !== undefined ? { authorizationList: a.authorizationList } : {}),
        },
      });
    case 'audit_permit_signature':
      return callGateway('/v1/permit/check', {
        method: 'POST',
        body: {
          chain: a.chain,
          ...(a.signer !== undefined ? { signer: a.signer } : {}),
          ...(a.typedData !== undefined ? { typedData: a.typedData } : {}),
          ...(a.rawMessage !== undefined ? { rawMessage: a.rawMessage } : {}),
        },
      });
    case 'check_wallet_risk': {
      const q = new URLSearchParams({ address: String(a.address ?? '') });
      if (a.chains) q.set('chains', String(a.chains));
      if (a.sender) q.set('sender', String(a.sender));
      return callGateway(`/v1/wallet/risk?${q.toString()}`);
    }
    case 'pre_trade_bundle_check': {
      const q = new URLSearchParams({
        chain: String(a.chain ?? ''),
        token: String(a.token ?? ''),
      });
      if (a.wallet) q.set('wallet', String(a.wallet));
      if (a.walletChains) q.set('walletChains', String(a.walletChains));
      return callGateway(`/v1/bundle/pre-trade?${q.toString()}`);
    }
    case 'check_phishing_url': {
      const q = new URLSearchParams({ url: String(a.url ?? '') });
      return callGateway(`/v1/url/check?${q.toString()}`);
    }
    case 'batch_security_check':
      return callGateway('/v1/batch/check', {
        method: 'POST',
        body: { items: Array.isArray(a.items) ? a.items : [] },
      });
    case 'get_free_security_sample':
      return callGateway('/v1/sample', { requiresAuth: false });
    default:
      return {
        isError: true,
        content: [{ type: 'text', text: JSON.stringify({ ok: false, error: `Unknown tool: ${name}` }) }],
      };
  }
}

function renderPrompt(name, args = {}) {
  const a = args && typeof args === 'object' ? args : {};
  if (name === 'pre_trade_safety_audit') {
    const chain = String(a.chain ?? 'base');
    const token = String(a.token ?? '');
    const walletPart = a.wallet ? `, wallet="${String(a.wallet)}"` : '';
    return {
      description: 'Pre-trade token honeypot, tax, and owner/counterparty risk audit.',
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Call pre_trade_bundle_check for chain="${chain}", token="${token}"${walletPart}. Summarize verdict, action (ALLOW/WARN/BLOCK), score, taxes, honeypot flags, and owner/counterparty risk.`,
          },
        },
      ],
    };
  }
  if (name === 'pre_sign_tx_firewall') {
    return {
      description: 'Pre-sign EVM transaction anti-drainer audit.',
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Call simulate_evm_transaction with chain="${String(a.chain ?? 'base')}", from="${String(a.from ?? '')}", to="${String(a.to ?? '')}", data="${String(a.data ?? '0x')}". Report ALLOW/WARN/BLOCK and any drainer or approval hazards.`,
          },
        },
      ],
    };
  }
  if (name === 'phishing_link_check') {
    return {
      description: 'Web3 phishing URL and brand-spoofing check.',
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Call check_phishing_url for url="${String(a.url ?? '')}". Report SAFE/CAUTION/DANGER and exact findings.`,
          },
        },
      ],
    };
  }
  return null;
}

async function readResource(uri) {
  const map = {
    'web3guard://docs/overview': { path: '/llms.txt', mimeType: 'text/markdown' },
    'web3guard://docs/skill': { path: '/skill.md', mimeType: 'text/markdown' },
    'web3guard://docs/openapi': { path: '/openapi.json', mimeType: 'application/json' },
  };
  const entry = map[uri];
  if (!entry) return null;
  const res = await fetch(`${DEFAULT_DIRECT_BASE}${entry.path}`, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const text = await res.text();
  return { contents: [{ uri, mimeType: entry.mimeType, text }] };
}

function sendJson(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

async function handleRpcMessage(msg) {
  if (!msg || typeof msg !== 'object') return;
  const { id, method, params } = msg;

  // Notifications have no id and expect no response
  if (id === undefined || id === null) {
    return;
  }

  try {
    if (method === 'initialize') {
      const requested = params && typeof params.protocolVersion === 'string' ? params.protocolVersion : '';
      const negotiated = SUPPORTED_PROTOCOL_VERSIONS.includes(requested)
        ? requested
        : SUPPORTED_PROTOCOL_VERSIONS[1];
      sendJson({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: negotiated,
          capabilities: {
            tools: { listChanged: false },
            prompts: { listChanged: false },
            resources: { listChanged: false },
          },
          serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
        },
      });
      return;
    }

    if (method === 'ping') {
      sendJson({ jsonrpc: '2.0', id, result: {} });
      return;
    }

    if (method === 'tools/list') {
      sendJson({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
      return;
    }

    if (method === 'tools/call') {
      const toolName = params?.name;
      const toolArgs = params?.arguments;
      const result = await executeTool(toolName, toolArgs);
      sendJson({ jsonrpc: '2.0', id, result });
      return;
    }

    if (method === 'resources/list') {
      sendJson({ jsonrpc: '2.0', id, result: { resources: RESOURCES } });
      return;
    }

    if (method === 'resources/read') {
      const uri = typeof params?.uri === 'string' ? params.uri : '';
      const resource = await readResource(uri);
      if (!resource) {
        sendJson({ jsonrpc: '2.0', id, error: { code: -32002, message: `Resource not found: ${uri}` } });
        return;
      }
      sendJson({ jsonrpc: '2.0', id, result: resource });
      return;
    }

    if (method === 'prompts/list') {
      sendJson({ jsonrpc: '2.0', id, result: { prompts: PROMPTS } });
      return;
    }

    if (method === 'prompts/get') {
      const prompt = renderPrompt(params?.name, params?.arguments);
      if (!prompt) {
        sendJson({ jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown prompt: ${params?.name}` } });
        return;
      }
      sendJson({ jsonrpc: '2.0', id, result: prompt });
      return;
    }

    sendJson({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch (err) {
    sendJson({
      jsonrpc: '2.0',
      id,
      error: { code: -32603, message: err instanceof Error ? err.message : 'Internal MCP error' },
    });
  }
}

// STDIO JSON-RPC transport (supports both newline-delimited JSON and Content-Length framing)
let buffer = '';
process.stdin.setEncoding('utf8');

function drainBuffer() {
  while (buffer.length > 0) {
    const headerMatch = /^Content-Length:\s*(\d+)\r?\n\r?\n/i.exec(buffer);
    if (headerMatch) {
      const len = Number(headerMatch[1]);
      const headerBytes = headerMatch[0].length;
      if (Buffer.byteLength(buffer.slice(headerBytes), 'utf8') < len) return;
      const payload = Buffer.from(buffer.slice(headerBytes), 'utf8').subarray(0, len).toString('utf8');
      buffer = Buffer.from(buffer.slice(headerBytes), 'utf8').subarray(len).toString('utf8');
      try {
        void handleRpcMessage(JSON.parse(payload));
      } catch {
        // ignore malformed frame
      }
      continue;
    }

    const nlIdx = buffer.indexOf('\n');
    if (nlIdx === -1) return;
    const line = buffer.slice(0, nlIdx).trim();
    buffer = buffer.slice(nlIdx + 1);
    if (!line) continue;
    try {
      void handleRpcMessage(JSON.parse(line));
    } catch {
      sendJson({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    }
  }
}

process.stdin.on('data', chunk => {
  buffer += chunk;
  drainBuffer();
});

process.stdin.on('end', () => {
  drainBuffer();
});
