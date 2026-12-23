/** Placeholder copy ("[X]", "[Name]") always renders in development; in production only while showPlaceholders is true. */
export const isDev = process.env.NODE_ENV !== 'production';

/**
 * When true, placeholder copy and unapproved leaders also render in production.
 * Set to false to hide them again once the site goes fully live.
 */
export const showPlaceholders = true;

const BRACKETED = /\[[^\]]*\]/;

export function hasPlaceholder(text: string): boolean {
  return BRACKETED.test(text);
}

/**
 * Whether a piece of copy may render.
 * Empty text never renders. Placeholder text renders in development
 * (with a console warning) and in production while showPlaceholders is true.
 */
export function canRender(text: string | undefined, context: string): boolean {
  if (!text || text.trim() === '') return false;
  if (!hasPlaceholder(text)) return true;
  if (isDev || showPlaceholders) {
    if (isDev) console.warn(`[About-us] Placeholder in ${context}: "${text}" (hidden in production when showPlaceholders is false)`);
    return true;
  }
  return false;
}
