type Nivel = 'info' | 'warn' | 'error';

// Log estruturado (uma linha JSON por evento), como na aula 6.5. Nunca passe senhas, tokens
// nem dados pessoais em `dados`.
export function log(nivel: Nivel, evento: string, dados: Record<string, unknown> = {}) {
  const linha = JSON.stringify({ ts: new Date().toISOString(), nivel, evento, ...dados });
  if (nivel === 'error') console.error(linha);
  else if (nivel === 'warn') console.warn(linha);
  else console.log(linha);
}
