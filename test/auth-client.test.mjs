// Backend client, authentication lifecycle, return paths and social-login attempts. Run with `yarn test`.
import test from 'node:test';
import assert from 'node:assert/strict';

const store = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), m }; };
globalThis.window = { sessionStorage: store(), localStorage: store(), crypto: globalThis.crypto };

const { readServiceOrigin, setPublicConfig } = await import('utils/public-config');
const { safeLocalPath, getRedirect } = await import('utils/helpers/router-helpers');
const attempts = await import('components/auth/social/social-attempts');
const { default: backendClient } = await import('actions/backend-client');
const { refreshToken, getAccessToken, logout, getAuthState, getSession, hasPendingRefresh } = await import('auth/auth-store');

test('service origins', () => {
  assert.equal(readServiceOrigin('X', ''), '');
  assert.equal(readServiceOrigin('X', undefined), '');
  assert.equal(readServiceOrigin('X', 'https://api.skippit.gr'), 'https://api.skippit.gr');
  assert.equal(readServiceOrigin('X', 'https://api.skippit.gr/'), 'https://api.skippit.gr');
  assert.equal(readServiceOrigin('X', 'https://API.skippit.gr:8443'), 'https://api.skippit.gr:8443');
  assert.equal(readServiceOrigin('X', 'http://localhost:8080'), 'http://localhost:8080');
  for (const bad of ['http://api.skippit.gr', 'https://api.skippit.gr/api', 'https://api.skippit.gr?x=1', 'https://api.skippit.gr/?',
    'https://api.skippit.gr#x', 'https://u:p@api.skippit.gr', '//api.skippit.gr', 'wss://api.skippit.gr', 'ws://localhost:8080',
    'api.skippit.gr', '/api', 'https:api.skippit.gr', 'https:///api.skippit.gr', 'ftp://api.skippit.gr', 'https://api.skippit.gr//']) {
    assert.throws(() => readServiceOrigin('SKIPPIT_PUBLIC_API_URL', bad), /SKIPPIT_PUBLIC_API_URL/, bad);
  }
});

test('local return paths', () => {
  for (const ok of ['/', '/settings/personal?tab=1', '/business/listings/skippers/[id]', '/a%2F%2Fb', '/%0a']) assert.equal(safeLocalPath(ok), ok);
  assert.equal(safeLocalPath('/a/../settings'), '/settings', 'normalized');
  for (const bad of [undefined, null, ['/a', '/b'], '', 'settings', 'https://evil.test/', '//evil.test', '/\\evil.test', '\\\\evil.test',
    '/\tevil', 'javascript:alert(1)', '/ok\n//evil.test', '\u0000/x', '/..//evil.test', '/.//evil.test', '/a/..//evil.test']) {
    assert.equal(safeLocalPath(bad), null, JSON.stringify(bad));
  }
  assert.deepEqual(getRedirect({ redirect: '/bookings', a: '1' }), { pathname: '/bookings', query: { a: '1' } });
  assert.equal(getRedirect({ redirect: 'https://evil.test' }, '/home'), '/home');
  assert.equal(getRedirect({ redirect: ['/a', '/b'] }, '/home'), '/home');
});

test('social attempts: match, consume once, expiry, context and provider isolation', () => {
  const state = attempts.createState();
  assert.match(state, /^[A-Za-z0-9_-]{43}$/);
  assert.notEqual(state, attempts.createState());
  attempts.startAttempt('google', 'login', { roles: ['role.user'], returnPath: 'https://evil.test', state });
  assert.equal(attempts.consumeAttempt('google', 'link', a => a.state === state), null, 'other context');
  const ok = attempts.consumeAttempt('google', 'login', a => a.state === state);
  assert.equal(ok.returnPath, null, 'unsafe return path dropped');
  assert.deepEqual(ok.roles, ['role.user']);
  assert.equal(attempts.consumeAttempt('google', 'login', () => true), null, 'consumed once');

  attempts.startAttempt('google', 'login', { roles: [], returnPath: '/bookings', state });
  assert.equal(attempts.consumeAttempt('google', 'login', a => a.state === 'other'), null, 'mismatch');
  assert.equal(attempts.consumeAttempt('google', 'login', () => true), null, 'mismatch also consumes');

  attempts.startAttempt('twitter', 'link', { roles: [], returnPath: '/bookings', token: 't', tokenSecret: 's' });
  const key = [...window.sessionStorage.m.keys()][0];
  const stored = JSON.parse(window.sessionStorage.getItem(key));
  window.sessionStorage.setItem(key, JSON.stringify({ ...stored, createdAt: Date.now() - 10 * 60 * 1000 - 1 }));
  assert.equal(attempts.consumeAttempt('twitter', 'link', () => true), null, 'expired');
  window.sessionStorage.setItem('skippit.social.twitter.login', '{broken');
  assert.equal(attempts.consumeAttempt('twitter', 'login', () => true), null, 'malformed');
});

function capture() {
  const sent = [];
  backendClient.defaults.adapter = async config => {
    sent.push(config);
    const refresh = config.url.endsWith('/authentication/refresh');
    return { data: refresh ? await nextRefresh(config) : {}, status: 200, statusText: 'OK', headers: {}, config };
  };
  return sent;
}
let nextRefresh = async () => ({});

test('backend client: origins, credentials, marker, no absolute URLs', async () => {
  const sent = capture();
  logout(true);
  setPublicConfig({ apiUrl: 'https://api.skippit.gr', chatUrl: 'https://api.skippit.gr' });
  await backendClient.get('/api/users', { headers: { Timezone: 'Europe/Athens' } });
  await backendClient.post('/authentication/token', { a: 1 }, { skipAuthRefresh: true });
  const form = new FormData(); form.append('file', new Blob(['x']), 'x.png');
  await backendClient.post('/api/media', form);
  setPublicConfig({ apiUrl: '', chatUrl: '' });
  await backendClient.put('/authentication/confirm');
  await backendClient.post('/api/bookings');

  const urls = sent.map(c => [c.method, (c.baseURL ?? '') + c.url]);
  assert.deepEqual(urls, [['get', 'https://api.skippit.gr/api/users'], ['post', 'https://api.skippit.gr/authentication/token'],
    ['post', 'https://api.skippit.gr/api/media'], ['put', '/authentication/confirm'], ['post', '/api/bookings']]);
  assert(sent.every(c => c.withCredentials === true));
  assert.deepEqual(sent.map(c => c.headers.get('X-Skippit-Request') ?? null), [null, '1', null, '1', null]);
  assert.equal(sent[0].headers.get('Timezone'), 'Europe/Athens');
  assert(sent[2].data instanceof FormData, 'multipart body preserved');

  const token = await signIn(Date.now() / 1000 + 600);
  for (const url of ['https://evil.test/api', '//evil.test/api', '/\\evil.test', 'api/users']) {
    await assert.rejects(backendClient.get(url), /relative endpoint path/, url);
  }
  await assert.rejects(backendClient.get('/api/x', { baseURL: 'https://evil.test' }), /relative endpoint path/);
  assert.equal(sent.length, 5, 'nothing sent to external URLs');
  await backendClient.get('/api/me');
  assert.equal(sent.at(-1).headers.get('Authorization'), `Bearer ${token}`);
});

async function signIn(exp) {
  const access_token = jwt(exp);
  const adapter = async config => ({ data: { token_type: 'Bearer', access_token }, status: 200, statusText: 'OK', headers: {}, config });
  await backendClient.post('/authentication/token', {}, { skipAuthRefresh: true, adapter });
  return access_token;
}

function jwt(exp) {
  const b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  return `${b({ alg: 'none' })}.${b({ exp, authorities: 'USER_AUTHORITY' })}.x`;
}

test('refresh: one shared request, no recursion, stale results after logout are discarded', async () => {
  const sent = capture();
  await signIn(Date.now() / 1000 - 1);
  let release;
  nextRefresh = () => new Promise(r => { release = () => r({ token_type: 'Bearer', access_token: jwt(Date.now() / 1000 + 600) }); });
  const requests = Promise.all([backendClient.get('/api/a'), backendClient.get('/api/b'), getAccessToken()]);
  await new Promise(r => setTimeout(r, 10));
  assert.equal(sent.filter(c => c.url === '/authentication/refresh').length, 1, 'one refresh');
  release();
  await requests;
  assert.equal(sent.filter(c => c.url === '/authentication/refresh').length, 1);
  assert(sent.filter(c => c.url.startsWith('/api/')).every(c => c.headers.get('Authorization')?.startsWith('Bearer ey')));
  assert.equal(hasPendingRefresh(), false);

  nextRefresh = () => new Promise(r => { release = () => r({ token_type: 'Bearer', access_token: jwt(Date.now() / 1000 + 600) }); });
  const pending = refreshToken();
  await new Promise(r => setTimeout(r, 10));
  logout(true);
  assert.equal(hasPendingRefresh(), false, 'logout drops the pending refresh');
  release();
  assert.equal(await pending, null, 'stale refresh ignored');
  assert.equal(getAuthState().jwt, null, 'no load after logout');

  // A login that completes while the startup refresh is still pending survives that refresh failing
  let failRefresh;
  backendClient.defaults.adapter = async config => {
    if (config.url.endsWith('/refresh')) return new Promise((_, reject) => { failRefresh = () => { const e = new Error('no cookie'); e.config = config; e.response = { status: 400, data: {} }; reject(e); }; });
    return { data: { token_type: 'Bearer', access_token: jwt(Date.now() / 1000 + 600) }, status: 200, statusText: 'OK', headers: {}, config };
  };
  logout();
  const startup = refreshToken();
  await new Promise(r => setTimeout(r, 10));
  await backendClient.post('/authentication/token', {}, { skipAuthRefresh: true });
  const loginSession = getSession();
  failRefresh();
  assert.equal(await startup, null);
  assert.equal(getSession(), loginSession, 'the login stays; the late startup failure is ignored');
  assert.match(getAuthState().jwt.accessToken, /^ey/);

  backendClient.defaults.adapter = async config => { const e = new Error('Network Error'); e.config = config; throw e; };
  const expired = await signIn(Date.now() / 1000 - 1);
  const expiredSession = getSession();
  assert.equal(await getAccessToken(), null, 'network failure: no new token');
  assert.equal(getSession(), expiredSession, 'an existing session survives an unreachable backend');
  assert.equal(getAuthState().jwt.accessToken, expired);
  backendClient.defaults.adapter = async config => { const e = new Error('Bad gateway'); e.config = config; e.response = { status: 502, data: {} }; throw e; };
  assert.equal(await getAccessToken(), null);
  assert.equal(getSession(), expiredSession, 'a proxy 5xx is not a refusal');
  assert.equal(hasPendingRefresh(), false);
  logout();
  const loggedOutSession = getSession();
  assert.equal(await refreshToken(), null);
  assert.equal(getSession(), loggedOutSession + 1, 'first restoration without an answer settles as logged out');

  backendClient.defaults.adapter = async config => { const e = new Error('Request failed'); e.config = config; e.response = { status: 404, data: {} }; throw e; };
  await signIn(Date.now() / 1000 - 1);
  const rejectedSession = getSession();
  assert.equal(await getAccessToken(), null);
  assert.equal(getSession(), rejectedSession + 1, 'a refresh rejected by the backend logs out');
  assert.equal(getAuthState().jwt, null);
});
