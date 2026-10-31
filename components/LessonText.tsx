import type { ReactNode } from 'react';

// Renderiza o texto de um campo de aula. Suporta só o que o conteúdo usa:
//  - blocos ``` (viram <pre> com rolagem horizontal e foco por teclado)
//  - `trechos` (viram <code>)
//  - [texto](/caminho) e [texto](https://...) (viram links; qualquer outro destino fica como texto)
// Sem dependência de markdown, e sem HTML vindo do conteúdo.
const LINK = /\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)/g;

function codigoInline(trecho: string, chave: string): ReactNode[] {
  return trecho.split(/`([^`]+)`/).map((segmento, j) =>
    j % 2 === 1 ? (
      <code key={`${chave}-${j}`} className="rounded bg-gray-100 px-1 py-0.5 text-sm break-words">
        {segmento}
      </code>
    ) : (
      segmento
    )
  );
}

function inline(texto: string, chave: string): ReactNode[] {
  const saida: ReactNode[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(LINK)) {
    saida.push(...codigoInline(texto.slice(ultimo, m.index), `${chave}-t${ultimo}`));
    const externo = m[2].startsWith('http');
    saida.push(
      <a
        key={`${chave}-l${m.index}`}
        href={m[2]}
        className="font-medium text-accent-secondary-strong underline underline-offset-2 hover:no-underline"
        {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {m[1]}
      </a>
    );
    ultimo = (m.index ?? 0) + m[0].length;
  }
  saida.push(...codigoInline(texto.slice(ultimo), `${chave}-fim`));
  return saida;
}

export default function LessonText({ text }: { text: string }) {
  // split com grupo de captura: índices pares = texto, ímpares = conteúdo do bloco de código
  const parts = text.split(/```[^\n]*\n([\s\S]*?)```/);

  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 1) {
          return (
            <pre
              key={i}
              tabIndex={0}
              role="group"
              aria-label="Código de exemplo"
              className="my-4 overflow-x-auto rounded-lg bg-gray-900 p-4 text-xs sm:text-sm leading-relaxed text-gray-100"
            >
              <code>{part.replace(/\n$/, '')}</code>
            </pre>
          );
        }
        const trimmed = part.trim();
        if (!trimmed) return null;
        return (
          <p key={i} className="text-text whitespace-pre-line leading-relaxed sm:text-justify">
            {inline(trimmed, String(i))}
          </p>
        );
      })}
    </>
  );
}
