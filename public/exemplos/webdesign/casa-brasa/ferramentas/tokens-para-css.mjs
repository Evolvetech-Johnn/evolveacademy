// Lê tokens.json (a fonte única dos valores de design) e escreve css/tokens.css.
// Uso: node ferramentas/tokens-para-css.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('./tokens.json', import.meta.url), 'utf-8'));

// { fundo: '#FFF' }  ->  ['  --cor-fundo: #FFF;']
const bloco = (prefixo, grupo) => Object.entries(grupo).map(([nome, valor]) => `  --${prefixo}-${nome}: ${valor};`);

const claro = bloco('cor', tokens.cor.claro);
const escuro = bloco('cor', tokens.cor.escuro);
const demais = [
  ...bloco('espaco', tokens.espaco),
  ...bloco('texto', tokens.texto),
  ...bloco('raio', tokens.raio),
  ...bloco('sombra', tokens.sombra),
  `  --fonte-corpo: ${tokens.fonte.corpo};`,
  `  --fonte-titulo: ${tokens.fonte.titulo};`,
];

const css = `/* GERADO por ferramentas/tokens-para-css.mjs a partir de tokens.json. Não edite à mão. */
:root {
${[...claro, ...demais].join('\n')}
}

@media (prefers-color-scheme: dark) {
  :root {
${escuro.map((linha) => '  ' + linha).join('\n')}
  }
}
`;

writeFileSync(new URL('../css/tokens.css', import.meta.url), css);
console.log(`tokens.css gerado: ${claro.length + demais.length} variáveis (+ ${escuro.length} no modo escuro)`);
