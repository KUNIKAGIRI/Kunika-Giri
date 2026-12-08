const OWNER_SESSION_KEY = 'kunika_portfolio_owner_unlocked';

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

export function setOwnerSessionUnlocked(unlocked) {
  try {
    if (unlocked) {
      sessionStorage.setItem(OWNER_SESSION_KEY, 'true');
    } else {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function verifyOwnerPasscode(input) {
  return input.trim() === getExpectedPasscode();
}
