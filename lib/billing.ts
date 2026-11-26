// Regras puras de cobrança (sem rede nem banco): fáceis de testar.

const GRACE_DAYS = 3; // tolerância depois do vencimento antes de fechar o acesso

/** Dígitos do CPF/CNPJ, ou null se inválido (dígitos verificadores incluídos). */
export function parseCpfCnpj(input: string): string | null {
  const d = input.replace(/\D/g, '');
  if (/^(\d)\1+$/.test(d)) return null;
  if (d.length === 11) {
    const dv = (digits: string, start: number) => {
      const sum = digits.split('').reduce((s, c, i) => s + Number(c) * (start - i), 0);
      return ((sum * 10) % 11) % 10;
    };
    return dv(d.slice(0, 9), 10) === Number(d[9]) && dv(d.slice(0, 10), 11) === Number(d[10]) ? d : null;
  }
  if (d.length === 14) {
    const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const dv = (digits: string, w: number[]) => {
      const r = digits.split('').reduce((s, c, i) => s + Number(c) * w[i], 0) % 11;
      return r < 2 ? 0 : 11 - r;
    };
    return dv(d.slice(0, 12), w1) === Number(d[12]) && dv(d.slice(0, 13), [6, ...w1]) === Number(d[13]) ? d : null;
  }
  return null;
}

/** Acesso vale até o vencimento pago + 1 mês + tolerância. `dueDate` é "YYYY-MM-DD". */
export function accessUntil(dueDate: string): Date {
  const [y, m, d] = dueDate.split('-').map(Number);
  const end = new Date(Date.UTC(y, m, d, 23, 59, 59)); // m é 1-based aqui, logo Date.UTC já aponta o mês seguinte
  end.setUTCDate(end.getUTCDate() + GRACE_DAYS);
  return end;
}

/** Hoje (YYYY-MM-DD) no fuso de Brasília — a cobrança vence no dia, não "ontem" em UTC. */
export function todayBR(now = new Date()): string {
  return now.toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
}

export const brl = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Só aceita link de fatura do próprio Asaas (nunca leva o aluno a um host arbitrário). */
export function safeInvoiceUrl(url: string | null | undefined): string | null {
  try {
    const u = new URL(url ?? '');
    const ok = u.protocol === 'https:' && (u.hostname === 'asaas.com' || u.hostname.endsWith('.asaas.com'));
    return ok ? u.toString() : null;
  } catch {
    return null;
  }
}

/** Acesso vigente? Sem prazo (liberação manual) vale sempre. */
export const accessActive = (status: string, until: string | null, now = Date.now()) =>
  status === 'active' && (!until || new Date(until).getTime() > now);
