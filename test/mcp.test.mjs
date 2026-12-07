import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const mcpBin = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'bin', 'web3guard-mcp.mjs');

function startMcp(env = {}) {
  const child = spawn(process.execPath, [mcpBin], {
    env: { ...process.env, RAPIDAPI_KEY: '', WEB3GUARD_API_KEY: '', ...env },
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let buf = '';
  const pending = new Map();

  child.stdout.setEncoding('utf8');
  child.stdout.on('data', chunk => {
    buf += chunk;
    while (true) {
      const idx = buf.indexOf('\n');
      if (idx === -1) break;
      const line = buf.slice(0, idx).trim();
      buf = buf.slice(idx + 1);
      if (!line) continue;
      const msg = JSON.parse(line);
      const resolver = pending.get(msg.id);
      if (resolver) {
        pending.delete(msg.id);
        resolver(msg);
      }
    }
  });

  const rpc = (id, method, params = {}) =>
    new Promise((resolvePromise, reject) => {
      const timer = setTimeout(() => reject(new Error(`RPC timeout for ${method}`)), 5000);
      pending.set(id, msg => {
        clearTimeout(timer);
        resolvePromise(msg);
      });
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
    });

  const close = () => {
    child.stdin.end();
    child.kill();
  };

  return { rpc, close };
}

test('web3guard-mcp STDIO handshake, tools/list, prompts/resources, and friendly CTA when no key is set', async () => {
  const mcp = startMcp();
  try {
    const init = await mcp.rpc(1, 'initialize', { protocolVersion: '2025-06-18' });
    assert.equal(init.result.serverInfo.name, 'web3guard-mcp');
    assert.equal(init.result.serverInfo.version, '1.1.1');
    assert.equal(init.result.protocolVersion, '2025-06-18');

    const list = await mcp.rpc(2, 'tools/list');
    assert.equal(list.result.tools.length, 8);
    assert.ok(list.result.tools.some(t => t.name === 'check_token_honeypot'));
    assert.ok(list.result.tools.some(t => t.name === 'check_phishing_url'));

    const prompts = await mcp.rpc(3, 'prompts/list');
    assert.equal(prompts.result.prompts.length, 3);
    const promptGet = await mcp.rpc(4, 'prompts/get', {
      name: 'phishing_link_check',
      arguments: { url: 'https://metamask-airdrop-claim.xyz' },
    });
    assert.ok(promptGet.result.messages[0].content.text.includes('metamask-airdrop-claim.xyz'));

    const resources = await mcp.rpc(5, 'resources/list');
    assert.equal(resources.result.resources.length, 3);

    const unauthed = await mcp.rpc(6, 'tools/call', {
      name: 'check_phishing_url',
      arguments: { url: 'https://metamask-airdrop-claim.xyz' },
    });
    assert.equal(unauthed.result.isError, true);
    const body = JSON.parse(unauthed.result.content[0].text);
    assert.equal(body.error, 'API_KEY_REQUIRED');
    assert.ok(body.getFreeApiKey.includes('rapidapi.com/musicton/api/web3guard-pro'));
    assert.ok(body.remoteHttpMcp.endsWith('/mcp'));
  } finally {
    mcp.close();
  }
});

test('web3guard-mcp routes RAPIDAPI_KEY requests with X-RapidAPI-Key + X-RapidAPI-Host and forwards authorizationList', async () => {
  let seenHeaders = null;
  let seenUrl = null;
  let seenBody = '';
  const server = http.createServer((req, res) => {
    seenHeaders = req.headers;
    seenUrl = req.url;
    seenBody = '';
    req.on('data', chunk => {
      seenBody += chunk;
    });
    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, verdict: 'DANGER', action: 'BLOCK', score: 5 }));
    });
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();

  const mcp = startMcp({
    RAPIDAPI_KEY: 'test-rapid-key-123',
    WEB3GUARD_RAPIDAPI_BASE_URL: `http://127.0.0.1:${port}`,
  });
  try {
    const call = await mcp.rpc(1, 'tools/call', {
      name: 'check_phishing_url',
      arguments: { url: 'https://evil-claim.xyz' },
    });
    assert.equal(call.result.isError, false);
    assert.equal(seenHeaders['x-rapidapi-key'], 'test-rapid-key-123');
    assert.equal(seenHeaders['x-rapidapi-host'], 'web3guard-pro.p.rapidapi.com');
    assert.ok(seenUrl.startsWith('/v1/url/check?url='));
    const payload = JSON.parse(call.result.content[0].text);
    assert.equal(payload.verdict, 'DANGER');

    const txCall = await mcp.rpc(2, 'tools/call', {
      name: 'simulate_evm_transaction',
      arguments: {
        chain: 'base',
        from: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045',
        to: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
        data: '0x',
        authorizationList: [{ contractAddress: '0x0000db5c8B030ae20308ac975898E09741e70000', chainId: 8453 }],
      },
    });
    assert.equal(txCall.result.isError, false);
    assert.equal(seenUrl, '/v1/tx/simulate');
    const parsedBody = JSON.parse(seenBody);
    assert.equal(parsedBody.authorizationList.length, 1);
    assert.equal(parsedBody.authorizationList[0].contractAddress, '0x0000db5c8B030ae20308ac975898E09741e70000');
  } finally {
    mcp.close();
    server.close();
  }
});
