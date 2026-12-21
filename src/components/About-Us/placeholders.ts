/** Placeholder copy ("[X]", "[Name]") renders in development only. */
export const isDev = process.env.NODE_ENV !== 'production';

const BRACKETED = /\[[^\]]*\]/;

export function hasPlaceholder(text: string): boolean {
  return BRACKETED.test(text);
}

/**
 * Whether a piece of copy may render.
 * Empty text never renders. Placeholder text renders in development
 * (with a console warning) and is hidden in production.
 */
export function canRender(text: string | undefined, context: string): boolean {
  if (!text || text.trim() === '') return false;
  if (!hasPlaceholder(text)) return true;
  if (isDev) {
    console.warn(`[About-us] Placeholder in ${context}: "${text}" (hidden in production)`);
    return true;
  }
  return false;
}
