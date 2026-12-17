export interface ChatMessage { role: 'user' | 'assistant'; content: string }
export interface ChatSource { id: string; url: string; label: string }
export interface ChatConfig { apiUrl: string; turnstileSiteKey: string }
export const allowedSources = ['experience', 'projects', 'skills', 'education', 'contact'];
export function validConfig(value: unknown): ChatConfig | null {
  if (!value || typeof value !== 'object') return null;
  const config = value as Partial<ChatConfig>;
  if (typeof config.apiUrl !== 'string' || typeof config.turnstileSiteKey !== 'string' || !config.turnstileSiteKey) return null;
  try {
    const url = new URL(config.apiUrl);
    const local = ['localhost', '127.0.0.1'].includes(url.hostname);
    if ((url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) || url.pathname !== '/api/chat' || url.search || url.hash || url.username || url.password) return null;
    return { apiUrl: url.href, turnstileSiteKey: config.turnstileSiteKey };
  } catch { return null; }
}
export function parseReply(value: unknown): { answer: string; sources: ChatSource[] } {
  if (!value || typeof value !== 'object') throw new Error('invalid_reply');
  const reply = value as { answer?: unknown; sources?: unknown };
  if (typeof reply.answer !== 'string' || !reply.answer.trim() || reply.answer.length > 5000 || !Array.isArray(reply.sources)) throw new Error('invalid_reply');
  const sources = reply.sources.filter((s): s is ChatSource => !!s && typeof s === 'object' && allowedSources.includes(s.id) && s.url === `#${s.id}` && typeof s.label === 'string' && s.label.length <= 100);
  return { answer: reply.answer.trim(), sources };
}

export interface ApprovedChatLink {
  labels: readonly string[];
  href: string;
  newTab?: boolean;
}
export interface AnswerPart { text: string; href?: string; newTab?: boolean }

/** Only owner-approved destinations can become anchors; model HTML stays text. */
export function linkifyApprovedText(text: string, links: readonly ApprovedChatLink[]): AnswerPart[] {
  const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const labels = links.flatMap(link => [...link.labels, link.href]).sort((a, b) => b.length - a.length);
  const lookup = new Map(links.flatMap(link => [...link.labels, link.href].map(label => [label.toLowerCase(), link] as const)));
  if (!labels.length) return [{ text }];
  // Match whole URLs first so an approved name inside an unapproved URL never
  // becomes a misleading link. Recognize Markdown only for exact allowlist URLs.
  const pattern = new RegExp(`\\[[^\\]\\n]{1,100}\\]\\([^\\s)]{1,500}\\)|(?:https?:\\/\\/|mailto:)[^\\s<>"']+|${labels.map(escape).join('|')}`, 'giu');
  const parts: AnswerPart[] = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index;
    if (start > cursor) parts.push({ text: text.slice(cursor, start) });
    const raw = match[0];
    const markdown = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(raw);
    const cleaned = raw.replace(/[.,;:!?)]+$/, '');
    const value = markdown ? markdown[2] : cleaned;
    const link = lookup.get(value.toLowerCase());
    const inWord = !markdown && !/^(https?:|mailto:)/i.test(raw) &&
      (/[\p{L}\p{N}_/@]/u.test(text[start - 1] ?? '') || /[\p{L}\p{N}_]/u.test(text[start + raw.length] ?? ''));
    if (link && !inWord) {
      parts.push({ text: markdown ? markdown[1] : cleaned, href: link.href, newTab: link.newTab });
      if (!markdown && cleaned.length < raw.length) parts.push({ text: raw.slice(cleaned.length) });
    } else parts.push({ text: raw });
    cursor = start + raw.length;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor) });
  return parts;
}
