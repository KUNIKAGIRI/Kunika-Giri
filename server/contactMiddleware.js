import nodemailer from 'nodemailer';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const INQUIRY_META = {
  'Full-Stack / Python Opportunity': {
    badge: 'Hiring / Full-Stack Opportunity',
    headline: 'enquired regarding a Full-Stack / Python Developer Opportunity',
    accent: '#0284c7',
  },
  'Odoo ERP Customization Project': {
    badge: 'Enterprise Odoo ERP Project',
    headline: 'enquired about an Odoo ERP Customization Project',
    accent: '#714b67',
  },
  'React & Django Web Application': {
    badge: 'React & Django Web App',
    headline: 'enquired about building a React & Django Web Application',
    accent: '#4f46e5',
  },
  'General Collaboration': {
    badge: 'General Collaboration',
    headline: 'reached out for a General Collaboration',
    accent: '#059669',
  },
};

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 100 * 1024) {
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
  res.end(JSON.stringify(payload));
}

export function createContactMiddleware(env = {}) {
  return async function contactMiddleware(req, res, next) {
    if (!req.url || req.url.split('?')[0] !== '/api/contact') {
      next();
      return;
    }

    if (req.method !== 'POST') {
      sendJson(res, 405, { ok: false, message: 'Method not allowed' });
      return;
    }

    const smtpPass = env.SMTP_PASS || process.env.SMTP_PASS;
    const smtpUser = env.SMTP_USER || process.env.SMTP_USER || 'csekunikagiri@gmail.com';
    const toEmail = env.CONTACT_TO_EMAIL || process.env.CONTACT_TO_EMAIL || smtpUser;

    if (!smtpPass) {
      sendJson(res, 503, {
        ok: false,
        configured: false,
        message: 'Local SMTP_PASS is not configured in .env',
      });
      return;
    }

    try {
      const body = await readJsonBody(req);
      const name = (body.name || '').trim();
      const email = (body.email || '').trim();
      const topic = (body.topic || 'General Collaboration').trim();
      const message = (body.message || '').trim();

      if (!name || !email || !message) {
        sendJson(res, 400, { ok: false, message: 'Name, email, and message are required.' });
        return;
      }

      const meta = INQUIRY_META[topic] || {
        badge: topic,
        headline: `submitted a ${topic} inquiry`,
        accent: '#0284c7',
      };

      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeTopic = escapeHtml(topic);
      const safeMessage = escapeHtml(message);
      const timestamp = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });

      const transporter = nodemailer.createTransport({
        host: env.SMTP_HOST || process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(env.SMTP_PORT || process.env.SMTP_PORT || 465),
        secure: true,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${name.replace(/"/g, '')} (Portfolio)" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject: `${meta.badge} — Inquiry from ${name}`,
        text: `${name} ${meta.headline}.\n\nInquiry Type: ${topic}\nSender Email: ${email}\nReceived: ${timestamp}\n\nMessage:\n${message}`,
        html: `
          <div style="background:#f1f5f9;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
            <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 12px 32px rgba(15,23,42,0.08);">
              <div style="background:linear-gradient(135deg,#0284c7 0%,#4f46e5 100%);padding:26px 28px;color:#ffffff;">
                <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;opacity:0.9;">Kunika.dev &bull; Portfolio Contact</div>
                <h1 style="margin:8px 0 4px;font-size:21px;line-height:1.3;">${safeName} ${escapeHtml(meta.headline)}</h1>
                <div style="font-size:13px;opacity:0.92;">Received on ${escapeHtml(timestamp)}</div>
              </div>

              <div style="padding:26px 28px;color:#0f172a;">
                <div style="display:inline-block;padding:6px 12px;border-radius:999px;background:#e0f2fe;color:${meta.accent};font-size:12px;font-weight:700;margin-bottom:18px;">
                  Inquiry Type: ${safeTopic}
                </div>

                <table style="width:100%;border-collapse:collapse;margin-bottom:20px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;">
                  <tr>
                    <td style="padding:10px 14px;font-size:12px;font-weight:700;color:#64748b;width:120px;border-bottom:1px solid #e2e8f0;">SENDER NAME</td>
                    <td style="padding:10px 14px;font-size:14px;font-weight:600;color:#0f172a;border-bottom:1px solid #e2e8f0;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 14px;font-size:12px;font-weight:700;color:#64748b;border-bottom:1px solid #e2e8f0;">REPLY EMAIL</td>
                    <td style="padding:10px 14px;font-size:14px;border-bottom:1px solid #e2e8f0;"><a href="mailto:${safeEmail}" style="color:#0284c7;font-weight:600;text-decoration:none;">${safeEmail}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:10px 14px;font-size:12px;font-weight:700;color:#64748b;">INQUIRY TYPE</td>
                    <td style="padding:10px 14px;font-size:14px;font-weight:600;color:#0f172a;">${safeTopic}</td>
                  </tr>
                </table>

                <div style="font-size:12px;font-weight:700;color:#64748b;letter-spacing:0.05em;text-transform:uppercase;margin-bottom:8px;">Message</div>
                <div style="padding:16px 18px;border-left:4px solid #0284c7;background:#f8fafc;border-radius:0 10px 10px 0;font-size:14px;line-height:1.65;color:#1e293b;white-space:pre-wrap;">${safeMessage}</div>

                <div style="margin-top:24px;">
                  <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: ${topic}`)}" style="display:inline-block;padding:12px 22px;border-radius:10px;background:linear-gradient(135deg,#0284c7 0%,#4f46e5 100%);color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">
                    Reply to ${safeName}
                  </a>
                </div>
              </div>

              <div style="padding:14px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
                Sent via Kunika Giri Portfolio Contact Form &bull; csekunikagiri@gmail.com
              </div>
            </div>
          </div>
        `,
      });

      sendJson(res, 200, { ok: true, message: `Email sent to ${toEmail}` });
    } catch (err) {
      sendJson(res, 500, { ok: false, message: err.message || 'SMTP send failed' });
    }
  };
}
