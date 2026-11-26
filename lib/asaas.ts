import { log } from './log';

// Cliente mínimo da API do Asaas (v3). Só servidor. A chave nunca é logada.
// ASAAS_ENV=production usa api.asaas.com; qualquer outro valor usa o sandbox (padrão seguro).

const base = () =>
  process.env.ASAAS_ENV === 'production' ? 'https://api.asaas.com/v3' : 'https://api-sandbox.asaas.com/v3';

export const asaasConfigured = () => (process.env.ASAAS_API_KEY ?? '').length > 20;

async function call<T>(method: 'GET' | 'POST' | 'DELETE', path: string, body?: object): Promise<T> {
  if (!asaasConfigured()) throw new Error('ASAAS_API_KEY não configurada');
  const res = await fetch(`${base()}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      access_token: process.env.ASAAS_API_KEY as string,
      'User-Agent': 'evolveacademy',
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000),
    cache: 'no-store',
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    log('error', 'asaas.falha', { metodo: method, caminho: path.split('?')[0], status: res.status, detalhe: detail.slice(0, 300) });
    throw new Error(`Asaas ${res.status}`);
  }
  return (await res.json()) as T;
}

export interface AsaasPayment {
  id: string;
  subscription?: string | null;
  status: string;
  dueDate: string;
  value: number;
  invoiceUrl?: string;
}

export const createCustomer = (data: { name: string; email: string; cpfCnpj: string; externalReference: string }) =>
  call<{ id: string }>('POST', '/customers', data);

export const createSubscription = (data: {
  customer: string;
  value: number;
  nextDueDate: string;
  description: string;
  externalReference: string;
}) =>
  call<{ id: string }>('POST', '/subscriptions', {
    ...data,
    billingType: 'UNDEFINED', // o cliente escolhe Pix, boleto ou cartão na fatura
    cycle: 'MONTHLY',
  });

export const firstPayment = async (subscriptionId: string) =>
  (await call<{ data: AsaasPayment[] }>('GET', `/subscriptions/${encodeURIComponent(subscriptionId)}/payments?limit=1`)).data[0] ?? null;

export const cancelSubscription = (subscriptionId: string) =>
  call<{ deleted: boolean }>('DELETE', `/subscriptions/${encodeURIComponent(subscriptionId)}`);
