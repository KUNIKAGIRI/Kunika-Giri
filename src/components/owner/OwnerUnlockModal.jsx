import { useState, useEffect } from 'react';
import { Lock, X, KeyRound } from 'lucide-react';
import { verifyOwnerPasscode } from '../../utils/ownerAuth';

export default function OwnerUnlockModal({ isOpen, onClose, onSuccess }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPasscode('');
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (verifyOwnerPasscode(passcode)) {
      onSuccess(passcode.trim());
      onClose();
    } else {
      setError('Incorrect owner passcode.');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-unlock-title"
    >
      <div className="modal-card">
        <div className="modal-card__header">
          <div className="resume-modal__title-wrap">
            <Lock size={19} />
            <div>
              <h3 id="owner-unlock-title" className="modal-card__title">
                Owner Edit Mode
              </h3>
              <p className="modal-card__subtitle">
                Enter your owner passcode to edit sections dynamically. Public visitors only see the
                read-only portfolio.
              </p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <div className="form-alert form-alert--error">{error}</div>}

          <label className="form-field">
            <span>Owner Passcode</span>
            <div className="passcode-input-wrap">
              <KeyRound size={16} aria-hidden="true" />
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                autoFocus
                required
              />
            </div>
          </label>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Unlock Editor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
