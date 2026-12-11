import http from 'node:http';
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { randomUUID, randomBytes, timingSafeEqual } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { validateOpening } from '../src/utils/openings.js';

const directory = fileURLToPath(new URL('./data/', import.meta.url));
const file = directory + 'openings.json';
const adminKey = process.env.RECRUITER_ADMIN_KEY || randomBytes(24).toString('hex');
await mkdir(directory, { recursive: true });
let records;
try { records = JSON.parse(await readFile(file, 'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw error; records = []; }
let writeQueue = Promise.resolve();
function authorized(request) {
  const supplied = Buffer.from(request.headers.authorization?.replace(/^Bearer /, '') || '');
  const expected = Buffer.from(adminKey);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}
async function body(request) {
  let value = '';
  for await (const chunk of request) {
    value += chunk;
    if (value.length > 20000) throw new Error('Request is too large.');
  }
  return JSON.parse(value);
}
const server = http.createServer(async (request, response) => {
  const send = (status, data) => { response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); response.end(JSON.stringify(data)); };
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname === '/api/openings/access' && request.method === 'GET') return send(authorized(request) ? 200 : 401, authorized(request) ? { allowed: true } : { message: 'Access key not recognized.' });
  if (!/^\/api\/openings(?:\/[^/]+)?$/.test(url.pathname)) return send(404, { message: 'Not found.' });
  if (request.method === 'GET' && url.pathname === '/api/openings') return send(200, records.filter(item => item.campusId === url.searchParams.get('campus')));
  if (!['POST', 'PUT', 'DELETE'].includes(request.method)) return send(405, { message: 'Method not allowed.' });
  if (!authorized(request)) return send(401, { message: 'Invalid admin access key.' });
  try {
    const input = request.method === 'DELETE' ? null : await body(request);
    if (input) {
      const error = validateOpening(input);
      if (error || !/^[a-z0-9-]+$/.test(input.campusId || '')) return send(400, { message: error || 'Valid campus is required.' });
    }
    // Serialize writes so simultaneous requests cannot overwrite each other.
    const operation = writeQueue.then(async () => {
      const id = url.pathname.split('/')[3];
      const index = records.findIndex(item => item.id === id);
      if (request.method !== 'POST' && index < 0) return send(404, { message: 'Opening no longer exists.' });
      let next = [...records];
      let saved = null;
      if (request.method === 'DELETE') next = next.filter(item => item.id !== id);
      else {
        saved = Object.fromEntries(['campusId', 'company', 'role', 'branches', 'minCgpa', 'deadline', 'driveDate', 'assessmentDate', 'interviewDate', 'status', 'description'].map(key => [key, String(input[key] ?? '').trim().slice(0, 3000)]));
        saved.id = request.method === 'POST' ? randomUUID() : id;
        if (request.method === 'POST') next.push(saved); else next[index] = saved;
      }
      await writeFile(file + '.tmp', JSON.stringify(next, null, 2));
      await rename(file + '.tmp', file);
      records = next;
      send(request.method === 'POST' ? 201 : 200, saved || { deleted: true });
    });
    writeQueue = operation.catch(() => {});
    await operation;
  } catch (error) { send(error instanceof SyntaxError ? 400 : 500, { message: error instanceof SyntaxError ? 'Invalid JSON.' : 'Unable to save opening. Try again.' }); }
});
server.listen(Number(process.env.API_PORT || 3001), '127.0.0.1', () => {
  console.log('Recruiter API: http://127.0.0.1:' + (process.env.API_PORT || 3001));
  if (!process.env.RECRUITER_ADMIN_KEY) console.log('Temporary local admin key:', adminKey);
});
