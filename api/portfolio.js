const KV_KEY = 'kunika_portfolio_live_v1';

function getKvConfig() {
  const url =
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    '';
  const token =
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    '';
  return url && token ? { url: url.replace(/\/+$/, ''), token } : null;
}

function getExpectedPasscode() {
  return process.env.OWNER_PASSCODE || process.env.VITE_OWNER_PASSCODE || 'kunika@2026';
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

async function kvGet(kv) {
  const res = await fetch(`${kv.url}/get/${encodeURIComponent(KV_KEY)}`, {
    headers: { Authorization: `Bearer ${kv.token}` },
  });
  if (!res.ok) throw new Error(`KV read failed (${res.status})`);
  const json = await res.json();
  if (!json || json.result === null || json.result === undefined) return null;

  let parsed = json.result;
  for (let i = 0; i < 3 && typeof parsed === 'string'; i += 1) {
    parsed = JSON.parse(parsed);
  }
  return parsed && typeof parsed === 'object' ? parsed : null;
}

async function kvSet(kv, payload) {
  const res = await fetch(`${kv.url}/set/${encodeURIComponent(KV_KEY)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${kv.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`KV write failed (${res.status})`);
}

async function githubCommitSource(data) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO; // e.g. KUNIKAGIRI/kunika-giri-portfolio01
  const branch = process.env.GITHUB_BRANCH || 'main';
  if (!token || !repo) return null;

  const filePath = 'src/data/portfolioData.js';
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };

  let sha;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
  if (getRes.ok) {
    const existing = await getRes.json();
    sha = existing.sha;
  }

  const content = Buffer.from(buildPortfolioDataSource(data), 'utf-8').toString('base64');
  const putRes = await fetch(apiUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      message: 'Update portfolio content via Owner Mode',
      content,
      branch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub commit failed (${putRes.status}): ${errText}`);
  }
  return true;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const kv = getKvConfig();

  if (req.method === 'GET') {
    try {
      if (!kv) {
        res.status(200).json({ ok: true, cloudConfigured: false, data: null });
        return;
      }
      const data = await kvGet(kv);
      res.status(200).json({ ok: true, cloudConfigured: true, data });
    } catch (err) {
      res.status(500).json({ ok: false, message: err.message });
    }
    return;
  }

  if (req.method === 'POST') {
    const passcode = String(req.headers['x-owner-passcode'] || '').trim();
    if (passcode !== getExpectedPasscode()) {
      res.status(401).json({ ok: false, message: 'Invalid owner passcode.' });
      return;
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    if (!body || typeof body !== 'object' || !body.profile) {
      res.status(400).json({ ok: false, message: 'Invalid portfolio payload.' });
      return;
    }

    try {
      let savedVia = [];
      if (kv) {
        await kvSet(kv, body);
        savedVia.push('kv');
      }
      if (process.env.GITHUB_TOKEN && process.env.GITHUB_REPO) {
        await githubCommitSource(body);
        savedVia.push('github');
      }

      if (savedVia.length === 0) {
        res.status(200).json({
          ok: true,
          cloudConfigured: false,
          savedRemotely: false,
          message: 'No cloud storage configured on Vercel yet.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        cloudConfigured: true,
        savedRemotely: true,
        savedVia,
      });
    } catch (err) {
      res.status(500).json({ ok: false, message: err.message });
    }
    return;
  }

  res.status(405).json({ ok: false, message: 'Method not allowed' });
}
