# Casa Brasa: o site que você constrói no curso de Web Design

Site de uma cafeteria fictícia, com 4 páginas e um guia de estilo. Cada aula do curso constrói uma parte dele;
esta pasta é o resultado final, para você comparar com o seu.

## Como abrir

O site precisa de um servidor local (o `fetch` do cardápio não funciona abrindo o arquivo direto). De dentro desta pasta:

    npx serve .
    # ou, com Python:
    python -m http.server 8000

Depois abra o endereço que o comando mostrar (por exemplo, http://localhost:3000).

## Estrutura

    index.html, cardapio.html, sobre.html, contato.html   páginas
    guia-de-estilo.html                                   componentes do projeto (design system)
    css/tokens.css                                        valores de design (GERADO, não edite)
    css/style.css                                         aparência
    js/main.js                                            comportamento
    data/cardapio.json                                    dados do cardápio
    img/                                                  logo e imagens otimizadas (AVIF, WebP e JPEG)
    ferramentas/                                          scripts: gerar imagens e converter tokens em CSS
    robots.txt, sitemap.xml                               para buscadores
    404.html                                              página de erro (hospedagens a usam sozinhas)
    vercel.json                                           cabeçalhos de cache e segurança (Vercel)

Observação: `404.html` usa caminhos absolutos (`/css/style.css`) porque a hospedagem o serve em qualquer endereço; por isso ele só aparece estilizado quando o site está na raiz do domínio.

## Ferramentas (opcionais, rodam com Node)

    node ferramentas/tokens-para-css.mjs                  lê tokens.json e escreve css/tokens.css
    npm i -D sharp && node ferramentas/gerar-imagens.mjs  recria as imagens de img/ a partir dos SVGs

## Antes de publicar o seu

- Troque `casabrasa.example` pelo seu domínio (canonical, Open Graph, sitemap, robots).
- Remova `<meta name="robots" content="noindex">` de cada página (ele existe só porque este é um site de exemplo).
- Troque os textos, endereço, telefone e o JSON-LD pelos dados reais do negócio.
