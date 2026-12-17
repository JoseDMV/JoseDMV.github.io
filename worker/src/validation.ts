import { ChatError, type Message } from './contracts';
export const MAX_BYTES = 24000;
export function validateBody(value: unknown): { messages: Message[]; challengeToken: string } {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new ChatError(400, 'invalid_request');
  const body = value as Record<string, unknown>;
  if (Object.keys(body).some(k => !['messages', 'challengeToken'].includes(k))) throw new ChatError(400, 'invalid_request');
  if (typeof body.challengeToken !== 'string' || !body.challengeToken.trim() || body.challengeToken.length > 2048) throw new ChatError(400, 'challenge_required');
  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 8) throw new ChatError(400, 'invalid_history');
  let total = 0;
  const messages = body.messages.map((m: unknown, i: number): Message => {
    if (!m || typeof m !== 'object' || Array.isArray(m)) throw new ChatError(400, 'invalid_history');
    const item = m as Record<string, unknown>;
    if (Object.keys(item).some(k => !['role', 'content'].includes(k)) || !['user', 'assistant'].includes(item.role as string) || typeof item.content !== 'string') throw new ChatError(400, 'invalid_history');
    const content = item.content.trim();
    if (!content || content.length > (item.role === 'user' ? 1000 : 5000)) throw new ChatError(400, 'message_too_long');
    if (item.role !== (i % 2 === 0 ? 'user' : 'assistant')) throw new ChatError(400, 'invalid_history');
    total += content.length;
    return { role: item.role as Message['role'], content };
  });
  if (total > 14000 || messages.at(-1)?.role !== 'user') throw new ChatError(400, 'invalid_history');
  return { messages, challengeToken: body.challengeToken };
}
export async function readBody(request: Request): Promise<unknown> {
  if (Number(request.headers.get('content-length')) > MAX_BYTES) throw new ChatError(413, 'request_too_large');
  if (!request.body) throw new ChatError(400, 'invalid_request');
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BYTES) { await reader.cancel(); throw new ChatError(413, 'request_too_large'); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    return JSON.parse(new TextDecoder('utf-8', { fatal: true, ignoreBOM: false }).decode(bytes));
  } catch (error) {
    if (error instanceof ChatError) throw error;
    throw new ChatError(400, 'invalid_json');
  } finally { reader.releaseLock(); }
}
