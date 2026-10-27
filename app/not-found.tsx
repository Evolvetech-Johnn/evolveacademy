import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Página não encontrada', robots: { index: false } };

export default function NaoEncontrada() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-base">Página não encontrada</h1>
          <p className="text-text">O endereço pode ter mudado ou a página não existe mais.</p>
          <Link href="/#cursos" className="inline-block px-5 py-2.5 rounded-lg bg-gray-900 text-white font-semibold">
            Ver os cursos
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
