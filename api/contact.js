import nodemailer from 'nodemailer';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, message: 'Method not allowed' });
    return;
  }

  const smtpPass = process.env.SMTP_PASS;
  const smtpUser = process.env.SMTP_USER || 'csekunikagiri@gmail.com';
  const toEmail = process.env.CONTACT_TO_EMAIL || smtpUser;

  if (!smtpPass) {
    res.status(503).json({
      ok: false,
      configured: false,
      message: 'SMTP_PASS is not configured on Vercel.',
    });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const topic = (body.topic || 'General Collaboration').trim();
    const message = (body.message || '').trim();

    if (!name || !email || !message) {
      res.status(400).json({ ok: false, message: 'Name, email, and message are required.' });
      return;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: `"${name.replace(/"/g, '')} (Portfolio)" <${smtpUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `${topic} — Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nInquiry Type: ${topic}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Inquiry Type:</strong> ${escapeHtml(topic)}</p><p>${escapeHtml(message)}</p>`,
    });

    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
}
