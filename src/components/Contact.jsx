import { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ExternalLink,
  Pencil,
  Loader2,
} from 'lucide-react';

const INQUIRY_TYPES = [
  {
    value: 'Full-Stack / Python Opportunity',
    context: 'Full-Stack / Python Developer job or hiring opportunity',
    subjectPrefix: 'New Job / Full-Stack Python Opportunity Inquiry',
  },
  {
    value: 'Odoo ERP Customization Project',
    context: 'Odoo ERP, ORM, POS, or eCommerce customization inquiry',
    subjectPrefix: 'New Odoo ERP Customization Inquiry',
  },
  {
    value: 'React & Django Web Application',
    context: 'Custom React.js & Django web application build inquiry',
    subjectPrefix: 'New React & Django Web App Inquiry',
  },
  {
    value: 'General Collaboration',
    context: 'General technical collaboration or consulting inquiry',
    subjectPrefix: 'New Collaboration Inquiry',
  },
];

function getInquiryMeta(topicValue) {
  return (
    INQUIRY_TYPES.find((item) => item.value === topicValue) || {
      value: topicValue,
      context: `Portfolio inquiry regarding ${topicValue}`,
      subjectPrefix: `New ${topicValue} Inquiry`,
    }
  );
}

export default function Contact({
  profile,
  isOwner,
  onEditContact,
  onOpenInbox,
  onRecordMessage,
  showToast,
}) {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [lastPayload, setLastPayload] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: INQUIRY_TYPES[0].value,
    message: '',
  });

  const activeInquiry = getInquiryMeta(form.topic);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      showToast('Email copied to clipboard.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast(`Email: ${profile.email}`);
    }
  };

  const openMailtoFallback = (payloadOverride = null) => {
    const src = payloadOverride || lastPayload || form;
    const meta = getInquiryMeta(src.topic);
    const subject = encodeURIComponent(
      `${meta.subjectPrefix} from ${(src.name || 'Visitor').trim()}`
    );
    const body = encodeURIComponent(
      `${(src.name || 'A visitor').trim()} has enquired about: ${src.topic}\n(${meta.context})\n\nReply Email: ${(src.email || '').trim()}\n\nMessage:\n${(src.message || '').trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const trySendViaLocalSmtp = async (payload) => {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { sent: true };
    if (res.status === 503 && data.configured === false) {
      return { sent: false };
    }
    throw new Error(data.message || 'SMTP endpoint failed');
  };

  const trySendViaWeb3Forms = async (accessKey, payload) => {
    const meta = getInquiryMeta(payload.topic);
    const fd = new FormData();
    fd.append('access_key', accessKey);
    fd.append('subject', `${meta.subjectPrefix} — from ${payload.name}`);
    fd.append('from_name', `${payload.name} via Kunika.dev`);
    fd.append('replyto', payload.email);
    fd.append(
      'Enquiry Summary',
      `${payload.name} has enquired about "${payload.topic}" (${meta.context}).`
    );
    fd.append('Inquiry Type', payload.topic);
    fd.append('Sender Name', payload.name);
    fd.append('Sender Email', payload.email);
    fd.append('Message', payload.message);
    fd.append('Received At', new Date().toLocaleString());

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: fd,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Web3Forms rejected request');
    }
    return { sent: true };
  };

  const trySendViaCustomOrFormSubmit = async (endpoint, payload) => {
    const meta = getInquiryMeta(payload.topic);
    const fd = new FormData();
    fd.append('name', payload.name);
    fd.append('email', payload.email);
    fd.append('_replyto', payload.email);
    fd.append('_subject', `${meta.subjectPrefix} — from ${payload.name}`);
    fd.append('_template', 'table');
    fd.append(
      'Enquiry Summary',
      `${payload.name} has enquired about "${payload.topic}" (${meta.context}).`
    );
    fd.append('Inquiry Type', payload.topic);
    fd.append('Message', payload.message);

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: fd,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === false || data.success === 'false') {
      throw new Error(data.message || 'Email relay unavailable');
    }
    return { sent: true };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      topic: form.topic,
      message: form.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({ type: 'error', text: 'Please fill out your name, email, and message.' });
      return;
    }

    setSending(true);
    setStatus(null);
    setLastPayload(payload);

    let delivered = false;
    const web3Key =
      profile.web3formsKey?.trim() || import.meta.env.VITE_WEB3FORMS_KEY?.trim() || '';
    const customEndpoint = profile.contactEndpoint?.trim() || '';

    // 1. Try built-in Gmail SMTP API (/api/contact) if SMTP_PASS is set in .env
    try {
      const localRes = await trySendViaLocalSmtp(payload);
      if (localRes.sent) delivered = true;
    } catch {
      // Fall through cleanly
    }

    // 2. Try Web3Forms if access key is configured
    if (!delivered && web3Key) {
      try {
        const w3Res = await trySendViaWeb3Forms(web3Key, payload);
        if (w3Res.sent) delivered = true;
      } catch {
        // Fall through cleanly
      }
    }

    // 3. Try custom endpoint (Formspree / Django API) if configured
    if (!delivered && customEndpoint) {
      try {
        const customRes = await trySendViaCustomOrFormSubmit(customEndpoint, payload);
        if (customRes.sent) delivered = true;
      } catch {
        // Fall through cleanly
      }
    }

    // 4. Try FormSubmit FormData fallback if their relay is online
    if (!delivered) {
      try {
        await trySendViaCustomOrFormSubmit(
          `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
          payload
        );
        delivered = true;
      } catch {
        delivered = false;
      }
    }

    if (onRecordMessage) {
      onRecordMessage({
        id: `msg-${Date.now()}`,
        ...payload,
        emailed: delivered,
        createdAt: new Date().toISOString(),
      });
    }

    setSending(false);

    if (delivered) {
      setStatus({
        type: 'success',
        text: `Thank you, ${payload.name}! Your "${payload.topic}" inquiry has been sent directly to ${profile.email}.`,
      });
      setForm({
        name: '',
        email: '',
        topic: INQUIRY_TYPES[0].value,
        message: '',
      });
      showToast(`Inquiry sent to ${profile.email}!`);
      return;
    }

    if (isOwner) {
      setStatus({
        type: 'error',
        showMailto: true,
        text: 'Message saved to your local Inbox, but automatic Gmail delivery is not activated yet because neither a Web3Forms key nor SMTP_PASS (.env) is configured.',
      });
      showToast('Saved to Inbox — add a Web3Forms key or SMTP_PASS to email Gmail.');
    } else {
      setStatus({
        type: 'success',
        showMailto: true,
        text: `Thank you, ${payload.name}! Your inquiry has been recorded. Opening your email app or click below to also send directly to ${profile.email}.`,
      });
      openMailtoFallback(payload);
      setForm({
        name: '',
        email: '',
        topic: INQUIRY_TYPES[0].value,
        message: '',
      });
      showToast('Inquiry recorded & mail client triggered.');
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--split reveal">
          <div>
            <span className="section-kicker">Contact</span>
            <h2 className="section-title">Let&apos;s Build Something Reliable Together</h2>
            <p className="section-subtitle">
              Looking for a Python Full Stack Developer or Odoo ERP specialist? Reach out directly
              via email, LinkedIn, GitHub, or send a quick message below.
            </p>
          </div>
          {isOwner && (
            <button type="button" className="btn btn--outline btn--sm" onClick={onEditContact}>
              <Pencil size={14} />
              <span>Edit Contact Info</span>
            </button>
          )}
        </div>

        <div className="contact-layout">
          <div className="contact-cards reveal">
            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <Mail size={20} />
              </div>
              <div className="contact-info-card__body">
                <span className="contact-info-card__label">Email</span>
                <a href={`mailto:${profile.email}`} className="contact-info-card__value">
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                className="icon-btn icon-btn--xs"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-info-card contact-info-card--link"
            >
              <div className="contact-info-card__icon">
                <Linkedin size={20} />
              </div>
              <div className="contact-info-card__body">
                <span className="contact-info-card__label">LinkedIn</span>
                <span className="contact-info-card__value">linkedin.com/in/kunika-giri-69505025b</span>
              </div>
              <ExternalLink size={16} className="contact-info-card__arrow" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="contact-info-card contact-info-card--link"
            >
              <div className="contact-info-card__icon">
                <Github size={20} />
              </div>
              <div className="contact-info-card__body">
                <span className="contact-info-card__label">GitHub</span>
                <span className="contact-info-card__value">github.com/KUNIKAGIRI</span>
              </div>
              <ExternalLink size={16} className="contact-info-card__arrow" />
            </a>

            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <Phone size={20} />
              </div>
              <div className="contact-info-card__body">
                <span className="contact-info-card__label">Phone</span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="contact-info-card__value"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <MapPin size={20} />
              </div>
              <div className="contact-info-card__body">
                <span className="contact-info-card__label">Location</span>
                <span className="contact-info-card__value">{profile.location}</span>
              </div>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <h3 className="contact-form__title">Send a Direct Message</h3>
            <p className="contact-form__subtitle">
              Messages are delivered directly to <strong>{profile.email}</strong>.
            </p>

            {status && (
              <div
                className={`form-alert ${
                  status.type === 'success' ? 'form-alert--success' : 'form-alert--error'
                }`}
              >
                <span>{status.text}</span>
                {status.showMailto && (
                  <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => openMailtoFallback()}
                    >
                      <Mail size={14} />
                      <span>Send via Mail App</span>
                    </button>
                    {isOwner && onOpenInbox && (
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={onOpenInbox}
                      >
                        <Pencil size={14} />
                        <span>Activate Email Key</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="form-grid-2">
              <label className="form-field">
                <span>Your Name *</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  required
                />
              </label>

              <label className="form-field">
                <span>Your Email *</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="recruiter@company.com"
                  required
                />
              </label>
            </div>

            <label className="form-field">
              <span>Inquiry Type</span>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
              >
                {INQUIRY_TYPES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.value}
                  </option>
                ))}
              </select>
              <small className="inquiry-context-hint">
                Enquiring about: {activeInquiry.context}
              </small>
            </label>

            <label className="form-field">
              <span>Message *</span>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, ERP workflow, or full-stack application you are building..."
                required
              />
            </label>

            <button
              type="submit"
              className="btn btn--primary btn--lg contact-form__submit"
              disabled={sending}
            >
              {sending ? (
                <>
                  <Loader2 size={17} className="spin-icon" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send size={17} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
