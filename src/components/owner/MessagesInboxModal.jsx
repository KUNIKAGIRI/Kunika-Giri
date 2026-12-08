import { useState } from 'react';
import { X, Mail, Trash2, CheckCircle2, Clock, KeyRound } from 'lucide-react';

export default function MessagesInboxModal({
  isOpen,
  messages,
  web3formsKey,
  onSaveWeb3Key,
  onDeleteMessage,
  onClearAll,
  onClose,
}) {
  const [keyInput, setKeyInput] = useState(web3formsKey || '');

  if (!isOpen) return null;

  const handleSaveKey = (e) => {
    e.preventDefault();
    onSaveWeb3Key(keyInput.trim());
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="inbox-modal-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <div>
            <h3 id="inbox-modal-title" className="modal-card__title">
              Contact Messages &amp; Email Delivery Setup
            </h3>
            <p className="modal-card__subtitle">
              All contact form submissions are logged here. Connect Web3Forms or Gmail SMTP for
              automatic inbox delivery.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="editor-subblock" onSubmit={handleSaveKey} style={{ marginBottom: 16 }}>
          <div className="editor-subblock__head">
            <span>
              <KeyRound size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Quick Email Setup (Web3Forms Access Key)
            </span>
            <a
              href="https://web3forms.com/"
              target="_blank"
              rel="noreferrer"
              className="link-inline"
            >
              Get Free Key &rarr;
            </a>
          </div>
          <div className="editor-inline-row">
            <input
              type="text"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Paste free key from web3forms.com for csekunikagiri@gmail.com"
            />
            <button type="submit" className="btn btn--primary btn--sm">
              Save Key
            </button>
          </div>
        </form>

        <div className="editor-subblock">
          <div className="editor-subblock__head">
            <span>Received Messages ({messages.length})</span>
            {messages.length > 0 && (
              <button type="button" className="btn btn--ghost btn--sm" onClick={onClearAll}>
                Clear All
              </button>
            )}
          </div>

          {messages.length === 0 ? (
            <p style={{ margin: '8px 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              No messages submitted yet.
            </p>
          ) : (
            <div className="inbox-list">
              {messages.map((msg) => (
                <div key={msg.id} className="inbox-item">
                  <div className="inbox-item__top">
                    <div>
                      <strong>{msg.name}</strong> &middot;{' '}
                      <a href={`mailto:${msg.email}`} className="link-inline">
                        {msg.email}
                      </a>
                      <div className="inbox-item__meta">
                        <span>{msg.topic}</span>
                        <span>&middot;</span>
                        <span>{new Date(msg.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="card-crud-actions">
                      <span
                        className={`badge ${
                          msg.emailed ? 'badge--success' : 'badge--neutral'
                        }`}
                      >
                        {msg.emailed ? (
                          <>
                            <CheckCircle2 size={11} style={{ marginRight: 4 }} /> Emailed
                          </>
                        ) : (
                          <>
                            <Clock size={11} style={{ marginRight: 4 }} /> Saved Only
                          </>
                        )}
                      </span>
                      <a
                        href={`mailto:${msg.email}?subject=${encodeURIComponent(
                          `Re: ${msg.topic}`
                        )}`}
                        className="icon-btn icon-btn--xs"
                        title="Reply via email"
                        aria-label={`Reply to ${msg.name}`}
                      >
                        <Mail size={13} />
                      </a>
                      <button
                        type="button"
                        className="icon-btn icon-btn--xs icon-btn--danger"
                        onClick={() => onDeleteMessage(msg.id)}
                        title="Delete message"
                        aria-label="Delete message"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <p className="inbox-item__body">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
