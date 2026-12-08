import {
  ShieldCheck,
  UserCog,
  FileCode2,
  Download,
  Upload,
  RotateCcw,
  Lock,
  SlidersHorizontal,
  Inbox,
  Cloud,
  CloudOff,
  Loader2,
} from 'lucide-react';

export default function OwnerToolbar({
  unreadCount = 0,
  syncStatus = 'local-only',
  cloudConfigured = false,
  onOpenCloudHelp,
  onOpenInbox,
  onEditProfileAbout,
  onEditAlignment,
  onExportSource,
  onExportJson,
  onImportJson,
  onResetAll,
  onLock,
}) {
  const isSynced = syncStatus === 'synced' && cloudConfigured;
  const isSaving = syncStatus === 'saving';

  return (
    <div className="owner-bar" role="region" aria-label="Owner editing controls">
      <div className="container owner-bar__inner">
        <div className="owner-bar__status">
          <ShieldCheck size={17} />
          <span>
            <strong>Owner Mode</strong>
          </span>

          <button
            type="button"
            className={`sync-pill ${isSynced ? 'sync-pill--ok' : 'sync-pill--local'}`}
            onClick={onOpenCloudHelp}
            title="View live sync status & Vercel setup"
          >
            {isSaving ? (
              <>
                <Loader2 size={13} className="spin-icon" />
                <span>Syncing...</span>
              </>
            ) : isSynced ? (
              <>
                <Cloud size={13} />
                <span>Live Synced</span>
              </>
            ) : (
              <>
                <CloudOff size={13} />
                <span>Browser Only · Setup Live Sync</span>
              </>
            )}
          </button>
        </div>

        <div className="owner-bar__actions">
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={onOpenInbox}
          >
            <Inbox size={15} />
            <span>Inbox ({unreadCount})</span>
          </button>

          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={onEditProfileAbout}
          >
            <UserCog size={15} />
            <span>Edit Home &amp; Contact</span>
          </button>

          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={onEditAlignment}
          >
            <SlidersHorizontal size={15} />
            <span>Layout &amp; Alignment</span>
          </button>

          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={onExportSource}
            title="Download src/data/portfolioData.js to publish changes permanently"
          >
            <FileCode2 size={15} />
            <span>Export portfolioData.js</span>
          </button>

          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={onExportJson}
            title="Export full portfolio JSON backup"
          >
            <Download size={15} />
            <span>Backup JSON</span>
          </button>

          <label className="btn btn--outline btn--sm upload-btn" title="Restore from JSON backup">
            <Upload size={15} />
            <span>Import JSON</span>
            <input type="file" accept="application/json" onChange={onImportJson} hidden />
          </label>

          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onResetAll}
            title="Reset all sections back to source file defaults"
          >
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>

          <button type="button" className="btn btn--outline btn--sm" onClick={onLock}>
            <Lock size={15} />
            <span>Exit &amp; Lock</span>
          </button>
        </div>
      </div>
    </div>
  );
}
