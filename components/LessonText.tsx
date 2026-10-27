// Renderiza o texto de um campo de aula: blocos ``` viram <pre> (com rolagem horizontal)
// e `trechos` viram <code>. Sem dependência de markdown — o conteúdo só usa esses dois recursos.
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
            {trimmed.split(/`([^`]+)`/).map((seg, j) =>
              j % 2 === 1 ? (
                <code key={j} className="rounded bg-gray-100 px-1 py-0.5 text-sm break-words">
                  {seg}
                </code>
              ) : (
                seg
              )
            )}
          </p>
        );
      })}
    </>
  );
}
