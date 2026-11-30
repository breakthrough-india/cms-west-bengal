import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Client contract only: do not enable until the reviewed receiver is deployed.
export async function notifyMain(env, request = fetch) {
  const target = new URL(env.CMS_NOTIFY_URL);
  if (target.protocol !== 'https:' || target.username || target.password || target.search || target.hash || target.port || target.pathname !== '/v1/notifications/state-content') throw new Error('Invalid receiver.');
  if (env.GITHUB_EVENT_NAME !== 'push' || env.GITHUB_REF !== 'refs/heads/main' || !/^[a-f0-9]{40}$/.test(env.GITHUB_SHA || '')) throw new Error('Invalid source event.');
  const tokenURL = new URL(env.ACTIONS_ID_TOKEN_REQUEST_URL);
  if (tokenURL.protocol !== 'https:' || tokenURL.username || tokenURL.password || !tokenURL.hostname.endsWith('.actions.githubusercontent.com') || tokenURL.port || tokenURL.hash || !env.ACTIONS_ID_TOKEN_REQUEST_TOKEN) throw new Error('Invalid identity endpoint.');
  tokenURL.searchParams.set('audience', 'bss-state-content-publish');
  const oidcResponse = await request(tokenURL, { redirect: 'error', signal: AbortSignal.timeout(10000), headers: { Authorization: `Bearer ${env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}` } });
  if (!oidcResponse.ok) throw new Error('Identity unavailable.');
  const identity = await oidcResponse.json();
  if (typeof identity.value !== 'string' || identity.value.length > 16384 || identity.value.split('.').length !== 3) throw new Error('Invalid identity response.');
  const response = await request(target, { method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000), headers: { Authorization: `Bearer ${identity.value}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ schema_version: 1, sourceCommit: env.GITHUB_SHA }) });
  if (!response.ok) throw new Error('Publication notification was not accepted.');
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await notifyMain(process.env); console.log('Publication notification accepted; public build is not yet verified.'); }
  catch { console.error('Publication notification failed. Check reviewed configuration; no automatic retry was attempted.'); process.exitCode = 1; }
}
