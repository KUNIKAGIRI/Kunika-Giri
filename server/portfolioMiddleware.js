import fs from 'node:fs/promises';
import path from 'node:path';

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 15 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function buildPortfolioDataSource(data) {
  return [
    `export const LAYOUT_SETTINGS = ${JSON.stringify(data.layout || {}, null, 2)};\n`,
    `export const PROFILE = ${JSON.stringify(data.profile || {}, null, 2)};\n`,
    `export const ABOUT_DATA = ${JSON.stringify(data.about || {}, null, 2)};\n`,
    `export const SKILL_GROUPS = ${JSON.stringify(data.skills || [], null, 2)};\n`,
    `export const EXPERIENCE_LIST = ${JSON.stringify(data.experience || [], null, 2)};\n`,
    `export const EDUCATION_LIST = ${JSON.stringify(data.education || [], null, 2)};\n`,
    `export const INITIAL_PROJECTS = ${JSON.stringify(data.projects || [], null, 2)};\n`,
    `export const INITIAL_CERTIFICATIONS = ${JSON.stringify(data.certifications || [], null, 2)};\n`,
  ].join('\n');
}

export function createPortfolioMiddleware(env = {}) {
  const expectedPasscode =
    env.OWNER_PASSCODE || env.VITE_OWNER_PASSCODE || process.env.OWNER_PASSCODE || 'kunika@2026';

  return async function portfolioMiddleware(req, res, next) {
    if (!req.url || req.url.split('?')[0] !== '/api/portfolio') {
      next();
      return;
    }

    if (req.method === 'GET') {
      sendJson(res, 200, { ok: true, cloudConfigured: true, localDisk: true, data: null });
      return;
    }

    if (req.method === 'POST') {
      const passcode = String(req.headers['x-owner-passcode'] || '').trim();
      if (passcode !== expectedPasscode) {
        sendJson(res, 401, { ok: false, message: 'Invalid owner passcode.' });
        return;
      }

      try {
        const body = await readJsonBody(req);
        if (!body || typeof body !== 'object' || !body.profile) {
          sendJson(res, 400, { ok: false, message: 'Invalid portfolio payload.' });
          return;
        }

        const targetPath = path.resolve(process.cwd(), 'src/data/portfolioData.js');
        await fs.writeFile(targetPath, buildPortfolioDataSource(body), 'utf-8');

        sendJson(res, 200, {
          ok: true,
          cloudConfigured: true,
          savedRemotely: true,
          savedVia: ['local-source'],
        });
      } catch (err) {
        sendJson(res, 500, { ok: false, message: err.message });
      }
      return;
    }

    sendJson(res, 405, { ok: false, message: 'Method not allowed' });
  };
}
