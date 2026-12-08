const OWNER_SESSION_KEY = 'kunika_portfolio_owner_unlocked';
const OWNER_PASS_SESSION_KEY = 'kunika_portfolio_owner_pass';

export function getExpectedPasscode() {
  return import.meta.env.VITE_OWNER_PASSCODE || 'kunika@2026';
}

export function isOwnerUnlockedInSession() {
  try {
    return sessionStorage.getItem(OWNER_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function getOwnerSessionPasscode() {
  try {
    return sessionStorage.getItem(OWNER_PASS_SESSION_KEY) || getExpectedPasscode();
  } catch {
    return getExpectedPasscode();
  }
}

export function setOwnerSessionUnlocked(unlocked, passcode = '') {
  try {
    if (unlocked) {
      sessionStorage.setItem(OWNER_SESSION_KEY, 'true');
      if (passcode) {
        sessionStorage.setItem(OWNER_PASS_SESSION_KEY, passcode);
      }
    } else {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
      sessionStorage.removeItem(OWNER_PASS_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function verifyOwnerPasscode(input) {
  return input.trim() === getExpectedPasscode();
}
