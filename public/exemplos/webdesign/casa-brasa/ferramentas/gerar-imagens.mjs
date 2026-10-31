// Gera as versões otimizadas das imagens a partir dos SVGs de origem.
// Uso (na raiz do projeto): npm i -D sharp && node ferramentas/gerar-imagens.mjs
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';

const origens = [
  { arquivo: 'ferramentas/hero.svg', base: 'hero', larguras: [480, 960, 1600] },
  { arquivo: 'ferramentas/torra.svg', base: 'torra', larguras: [640, 1280] },
];

// qualidade por formato: AVIF comprime mais, JPEG é o plano B para navegadores antigos
const formatos = {
  avif: (img) => img.avif({ quality: 50 }),
  webp: (img) => img.webp({ quality: 75 }),
  jpg: (img) => img.jpeg({ quality: 78, mozjpeg: true }),
};

mkdirSync('img', { recursive: true });

for (const { arquivo, base, larguras } of origens) {
  const svg = readFileSync(arquivo);
  for (const largura of larguras) {
    for (const [extensao, converter] of Object.entries(formatos)) {
      const destino = `img/${base}-${largura}.${extensao}`;
      const info = await converter(sharp(svg, { density: 144 }).resize({ width: largura })).toFile(destino);
      console.log(`${destino.padEnd(24)} ${String(info.width).padStart(4)}x${String(info.height).padEnd(4)} ${(info.size / 1024).toFixed(1)} KB`);
    }
  }
}
