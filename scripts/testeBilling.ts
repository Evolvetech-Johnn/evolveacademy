// Teste das regras puras de cobrança: npm run test:billing
import { accessActive, accessUntil, parseCpfCnpj, safeInvoiceUrl } from '../lib/billing';

let falhas = 0;
const eq = (a: unknown, b: unknown, nome: string) => {
  const ok = JSON.stringify(a) === JSON.stringify(b);
  if (!ok) falhas++;
  console.log(ok ? 'ok   ' : 'FALHA', nome, ok ? '' : `-> ${JSON.stringify(a)} (esperado ${JSON.stringify(b)})`);
};

eq(parseCpfCnpj('529.982.247-25'), '52998224725', 'cpf válido');
eq(parseCpfCnpj('111.111.111-11'), null, 'cpf repetido');
eq(parseCpfCnpj('529.982.247-24'), null, 'cpf com dígito errado');
eq(parseCpfCnpj('11.222.333/0001-81'), '11222333000181', 'cnpj válido');
eq(parseCpfCnpj('11.222.333/0001-82'), null, 'cnpj com dígito errado');
eq(parseCpfCnpj('123'), null, 'tamanho inválido');
eq(accessUntil('2026-01-15').toISOString().slice(0, 10), '2026-02-18', 'jan/15 -> fev/15 + 3 dias');
eq(accessUntil('2026-12-10').toISOString().slice(0, 10), '2027-01-13', 'virada de ano');
eq(safeInvoiceUrl('https://sandbox.asaas.com/i/abc'), 'https://sandbox.asaas.com/i/abc', 'fatura asaas');
eq(safeInvoiceUrl('https://asaas.com.evil.com/x'), null, 'host parecido');
eq(safeInvoiceUrl('javascript:alert(1)'), null, 'esquema perigoso');
eq(accessActive('active', null), true, 'liberação manual sem prazo');
eq(accessActive('active', '2000-01-01T00:00:00Z'), false, 'prazo vencido');
eq(accessActive('cancelled', null), false, 'matrícula cancelada');

process.exit(falhas ? 1 : 0);
