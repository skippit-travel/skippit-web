import { safeLocalPath } from 'utils/helpers/router-helpers';
import type { SocialContext } from 'auth/auth-actions';
import type { Language } from 'i18n/use-i18n';

export type SocialProvider = 'google' | 'twitter';
type Correlation = { state?: string; token?: string; tokenSecret?: string };
export type SocialAttempt = Correlation & {
  provider: SocialProvider;
  context: SocialContext;
  roles: string[];
  locale: Language;
  returnPath: string | null;
  createdAt: number;
};

const MAX_AGE_MS = 10 * 60 * 1000;
const key = (provider: SocialProvider, context: SocialContext) => `skippit.social.${provider}.${context}`;

/** 32 random bytes, base64url encoded (43 characters): the Google `state` value. */
export function createState() {
  const bytes = window.crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Remembers a provider redirect in this tab only. The callback page accepts the provider's
 * answer only if it matches this attempt, so a callback started elsewhere is refused.
 */
export function startAttempt(
  provider: SocialProvider,
  context: SocialContext,
  { roles, locale, returnPath, ...correlation }: Correlation & { roles: string[]; locale: Language; returnPath: unknown }
) {
  const attempt: SocialAttempt = { provider, context, roles, locale, returnPath: safeLocalPath(returnPath), createdAt: Date.now(), ...correlation };
  window.sessionStorage.setItem(key(provider, context), JSON.stringify(attempt));
}

/**
 * Removes the stored attempt and returns it when it is younger than ten minutes and
 * `matches` accepts it; otherwise null. Reading consumes it, so a callback runs once.
 */
export function consumeAttempt(provider: SocialProvider, context: SocialContext, matches: (attempt: SocialAttempt) => boolean) {
  const raw = window.sessionStorage.getItem(key(provider, context));
  window.sessionStorage.removeItem(key(provider, context));
  let attempt: SocialAttempt | null;
  try {
    attempt = raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
  if (!attempt || attempt.provider !== provider || attempt.context !== context) return null;
  if (!(Date.now() - attempt.createdAt < MAX_AGE_MS) || !matches(attempt)) return null;
  return { ...attempt, returnPath: safeLocalPath(attempt.returnPath) };
}
