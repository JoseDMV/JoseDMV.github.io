export type Message = { role: 'user' | 'assistant'; content: string };
export interface Env {
  GEMINI_API_KEY: string;
  GEMINI_MODEL: string;
  AI_PROVIDER: string;
  CHAT_ENABLED: string;
  ALLOWED_ORIGINS: string;
  TURNSTILE_SECRET_KEY: string;
  IP_HASH_SECRET: string;
  ENVIRONMENT: string;
  QUOTAS: DurableObjectNamespace;
}
export class ChatError extends Error {
  constructor(public status: number, public code: string, public retryAfter?: number) { super(code); }
}
export const sources = [
  { id: 'experience', url: '#experience', label: 'Experience / Experiencia' },
  { id: 'projects', url: '#projects', label: 'Projects / Proyectos' },
  { id: 'skills', url: '#skills', label: 'Skills / Habilidades' },
  { id: 'education', url: '#education', label: 'Education / Educación' },
  { id: 'contact', url: '#contact', label: 'Contact / Contacto' },
] as const;
