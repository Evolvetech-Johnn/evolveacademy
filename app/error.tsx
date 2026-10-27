'use client';

import { useEffect } from 'react';
import Link from 'next/link';

// Fronteira de erro das páginas: nunca mostra a mensagem técnica (em produção o Next só entrega o
// `digest`, que casa com a linha de log do servidor).
export default function ErroDePagina({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    document.title = 'Algo deu errado | Evolveacademy';
    console.error('erro de página', error.digest ?? '');
  }, [error]);

  return (
    <main id="conteudo" tabIndex={-1} className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-base">Algo deu errado</h1>
        <p className="text-text">Não foi possível carregar esta página agora. Tente de novo em instantes.</p>
        {error.digest && <p className="text-xs text-text">Código do erro: {error.digest}</p>}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={reset}
            className="px-5 py-2.5 rounded-lg bg-gray-900 text-white font-semibold"
          >
            Tentar novamente
          </button>
          <Link href="/" className="px-5 py-2.5 rounded-lg border border-gray-200 text-base font-semibold">
            Voltar ao início
          </Link>
        </div>
      </div>
    </main>
  );
}
