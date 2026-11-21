// In-memory rate limiting & brute-force protection for admin login

interface LockoutRecord {
  attempts: number;
  lockoutUntil: number | null; // timestamp in ms
}

// Global in-memory map keyed by IP/Identifier
const attemptsMap = new Map<string, LockoutRecord>();

const MAX_CONSECUTIVE_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 Minutes

export function checkLockout(key: string): { isLocked: boolean; remainingSeconds: number } {
  const record = attemptsMap.get(key);
  if (!record) {
    return { isLocked: false, remainingSeconds: 0 };
  }

  const now = Date.now();

  if (record.lockoutUntil && record.lockoutUntil > now) {
    const remainingSeconds = Math.ceil((record.lockoutUntil - now) / 1000);
    return { isLocked: true, remainingSeconds };
  }

  // Lockout expired, clean record
  if (record.lockoutUntil && record.lockoutUntil <= now) {
    attemptsMap.delete(key);
  }

  return { isLocked: false, remainingSeconds: 0 };
}

export function recordFailedAttempt(key: string): {
  isLocked: boolean;
  attempts: number;
  remainingAttempts: number;
  remainingSeconds: number;
} {
  const now = Date.now();
  let record = attemptsMap.get(key);

  if (!record || (record.lockoutUntil && record.lockoutUntil <= now)) {
    record = { attempts: 0, lockoutUntil: null };
  }

  record.attempts += 1;

  if (record.attempts >= MAX_CONSECUTIVE_ATTEMPTS) {
    record.lockoutUntil = now + LOCKOUT_DURATION_MS;
    attemptsMap.set(key, record);
    return {
      isLocked: true,
      attempts: record.attempts,
      remainingAttempts: 0,
      remainingSeconds: Math.ceil(LOCKOUT_DURATION_MS / 1000),
    };
  }

  attemptsMap.set(key, record);
  return {
    isLocked: false,
    attempts: record.attempts,
    remainingAttempts: MAX_CONSECUTIVE_ATTEMPTS - record.attempts,
    remainingSeconds: 0,
  };
}

export function resetLockout(key: string): void {
  attemptsMap.delete(key);
}
