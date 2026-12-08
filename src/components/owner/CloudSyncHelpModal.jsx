import { X, Cloud, CheckCircle2, ExternalLink } from 'lucide-react';

export default function CloudSyncHelpModal({ isOpen, cloudConfigured, onClose, onExportSource }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="sync-help-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <div className="resume-modal__title-wrap">
            <Cloud size={20} />
            <div>
              <h3 id="sync-help-title" className="modal-card__title">
                {cloudConfigured
                  ? 'Live Cloud Sync is Active'
                  : 'Enable Live Edits for All Visitors on Vercel'}
              </h3>
              <p className="modal-card__subtitle">
                {cloudConfigured
                  ? 'Every change you save in Owner Mode is stored in the cloud and visible to all visitors immediately.'
                  : 'Currently, edits made on Vercel save only in your own browser (localStorage). Connect free storage on Vercel so everyone sees your updates immediately.'}
              </p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="modal-form">
          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Option 1 (Recommended — 2 Clicks, Free, Instant Live Updates)</span>
            </div>
            <ol className="sync-steps-list">
              <li>
                Open your project in the{' '}
                <a
                  href="https://vercel.com/dashboard"
                  target="_blank"
                  rel="noreferrer"
                  className="link-inline"
                >
                  Vercel Dashboard <ExternalLink size={12} />
                </a>
                .
              </li>
              <li>
                Go to the <strong>Storage</strong> tab &rarr; <strong>Create Database</strong> &rarr;
                select <strong>Upstash Redis</strong> (Free Hobby tier) &rarr; click{' '}
                <strong>Connect to Project</strong>.
              </li>
              <li>
                Vercel automatically adds <code>KV_REST_API_URL</code> and{' '}
                <code>KV_REST_API_TOKEN</code> (or <code>UPSTASH_REDIS_REST_*</code>). Redeploy
                once and your live Owner edits will sync globally for all visitors!
              </li>
            </ol>
          </div>

          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Option 2 (No Database — Commit Changes via Git)</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Click <strong>Export portfolioData.js</strong> below, replace{' '}
              <code>src/data/portfolioData.js</code> in your repository, and run{' '}
              <code>git push</code>. (Note: when editing locally with <code>npm run dev</code>,
              your edits already write directly to <code>src/data/portfolioData.js</code>!)
            </p>
            <div style={{ marginTop: 10 }}>
              <button type="button" className="btn btn--outline btn--sm" onClick={onExportSource}>
                <CheckCircle2 size={15} />
                <span>Export portfolioData.js</span>
              </button>
            </div>
          </div>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Got It
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
