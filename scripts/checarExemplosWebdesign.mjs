// Confere se os trechos de código das aulas do curso de Web Design batem com os arquivos do
// site de exemplo (public/exemplos/webdesign/casa-brasa). Regra: o PRIMEIRO comentário de um
// bloco diz de qual arquivo ele vem (ex.: /* css/style.css */); cada linha do bloco precisa
// existir naquele arquivo. Blocos cujo cabeçalho contém "estudo", ou que não citam arquivo
// (árvores de pastas, wireframes, terminal), são ignorados.
// Uso: node scripts/checarExemplosWebdesign.mjs
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const RAIZ_SITE = 'public/exemplos/webdesign/casa-brasa';
const CAMPOS = ['Objetivo', 'Conceito central', 'Aprofundamento tático', 'Exemplo prático', 'Contraexemplo', 'Erro comum', 'Exercício de fixação', 'Para ir além'];

const normalizar = (linha) => linha.replace(/\s+/g, ' ').trim();
const ehElisao = (linha) => /^(\/\*\s*\.\.\.\s*\*\/|<!--\s*\.\.\.\s*-->|\/\/\s*\.\.\.|\.\.\.)$/.test(linha);
const ehTrivial = (linha) => linha.length <= 2 || /^<\/[a-z0-9-]+>$/.test(linha) || /^[}\])]+[;,]?$/.test(linha);

const cabecalho = (linha) => {
  const m = linha.match(/^(?:<!--|\/\*|\/\/|#)\s*(.*?)\s*(?:-->|\*\/)?$/);
  return m ? m[1] : null;
};

const md = readFileSync('docs/curso-webdesign.md', 'utf-8').split('\n# Glossário')[0];
const cache = new Map();
const linhasDoArquivo = (arquivo) => {
  if (!cache.has(arquivo)) {
    // trechos da aula 5.8 citam o arquivo como barbearia/...: ficam ao lado do site da Casa Brasa
    const caminho = arquivo.startsWith('barbearia/') ? join('public/exemplos/webdesign', arquivo) : join(RAIZ_SITE, arquivo);
    cache.set(arquivo, existsSync(caminho) ? new Set(readFileSync(caminho, 'utf-8').split('\n').map(normalizar)) : null);
  }
  return cache.get(arquivo);
};

let verificados = 0;
let ignorados = 0;
let semArquivo = 0;
const problemas = [];

for (const bloco of md.split(/\n(?=## )/).slice(1)) {
  const id = bloco.match(/^## (\d+\.\d+)/)?.[1];
  for (const campo of CAMPOS) {
    const m = bloco.match(new RegExp(`\\*\\*${campo}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\*\\*[A-ZÀ-Ú][^*]*:\\*\\*|\\n---|$)`));
    if (!m) continue;
    for (const [, , codigo] of m[1].matchAll(/```([^\n]*)\n([\s\S]*?)```/g)) {
      const linhas = codigo.split('\n').map(normalizar).filter(Boolean);
      const titulo = cabecalho(linhas[0] ?? '');
      if (titulo === null) { semArquivo++; continue; }
      if (/estudo/i.test(titulo)) { ignorados++; continue; }
      const arquivo = titulo.match(/(\S+\.(?:html|css|mjs|json|js|xml|txt))(?![a-z])/)?.[1];
      if (!arquivo) { semArquivo++; continue; }
      const existentes = linhasDoArquivo(arquivo);
      if (!existentes) { problemas.push(`${id} [${campo}]: arquivo "${arquivo}" não existe no site`); continue; }
      verificados++;
      for (const linha of linhas.slice(1)) {
        if (ehElisao(linha) || ehTrivial(linha)) continue;
        if (!existentes.has(linha)) problemas.push(`${id} [${campo}] ${arquivo}: linha ausente -> ${linha.slice(0, 90)}`);
      }
    }
  }
}

console.log(`blocos conferidos contra o site: ${verificados} | de estudo (ignorados): ${ignorados} | sem arquivo (árvores, wireframes, terminal): ${semArquivo}`);
if (problemas.length > 0) {
  console.log(`\n${problemas.length} problema(s):`);
  for (const p of problemas) console.log(' -', p);
  process.exit(1);
}
console.log('todos os trechos batem com o site de exemplo.');
