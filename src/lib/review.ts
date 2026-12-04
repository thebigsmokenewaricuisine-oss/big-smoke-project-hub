/**
 * The Google review button only becomes a link once a real web address is supplied.
 * Anything else (empty, a placeholder, a non-https address) gives null, so the button never
 * sends visitors to a broken or made-up page.
 */
export function reviewLink(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}
