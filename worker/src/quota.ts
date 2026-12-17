// One SQLite-backed Durable Object owns the global budget and visitor counters.
// A single persisted record and transaction bound storage and prevent quota races.
export class ChatQuota {
  constructor(private state: DurableObjectState) {}
  async fetch(request: Request): Promise<Response> {
    const { visitor } = await request.json() as { visitor: string };
    if (!/^[a-f0-9]{64}$/.test(visitor)) return new Response(null, { status: 400 });
    const now = Date.now();
    const day = Math.floor(now / 86400000);
    const minute = Math.floor(now / 60000);
    const outcome = await this.state.storage.transaction(async tx => {
      type Budget = { day: number; global: number; visitors: Record<string, { daily: number; minute: number; count: number }> };
      const saved = await tx.get<Budget>('budget');
      const record: Budget = saved?.day === day ? saved : { day, global: 0, visitors: {} };
      const user = record.visitors[visitor] ?? { daily: 0, minute, count: 0 };
      const retryAfter = record.global >= 100 || user.daily >= 20
        ? Math.ceil(((day + 1) * 86400000 - now) / 1000)
        : user.minute === minute && user.count >= 5 ? Math.ceil(((minute + 1) * 60000 - now) / 1000) : 0;
      if (retryAfter) return { allowed: false, retryAfter };
      record.global++;
      record.visitors[visitor] = { daily: user.daily + 1, minute, count: user.minute === minute ? user.count + 1 : 1 };
      await tx.put('budget', record);
      await tx.setAlarm((day + 1) * 86400000);
      return { allowed: true };
    });
    return Response.json(outcome);
  }
  async alarm(): Promise<void> {
    // A delayed midnight alarm must not erase a new day's reservations.
    await this.state.storage.transaction(async tx => {
      const saved = await tx.get<{ day: number }>('budget');
      if (saved && saved.day < Math.floor(Date.now() / 86400000)) await tx.delete('budget');
    });
  }
}
