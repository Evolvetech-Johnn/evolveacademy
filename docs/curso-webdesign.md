# Curso de web design: do zero ao avançado

7 módulos · 43 aulas · glossário de 27 termos. Cada aula: objetivo, conceito central (com framework consagrado), aprofundamento tático, exemplo prático (com código real e explicação), contraexemplo, erro comum, exercício de fixação, para ir além.

Um projeto único atravessa o curso: o site da Casa Brasa, uma cafeteria fictícia com 4 páginas, guia de estilo, cardápio carregado por JavaScript e formulário validado. Cada exemplo prático mostra um trecho real desse site, e cada exercício traz o "marco do projeto" correspondente para você montar o seu. Ao final do módulo 6, o seu site está publicado; a versão de referência fica em /exemplos/webdesign/casa-brasa/index.html.

---

# Módulo 1 — Fundamentos de web design

## 1.1 O que é web design (e o que não é)

**Objetivo:** Entender web design como a construção de uma experiência que resolve um problema do usuário, não como "deixar bonito".

**Conceito central:** Web design é frequentemente confundido com estética — escolher cores bonitas, fontes elegantes, ícones modernos. Isso é só a camada visível. A definição mais precisa, herdada do design de produto, é: web design é o processo de estruturar informação e interação de forma que uma pessoa consiga atingir um objetivo (comprar, entender, se cadastrar, ler) com o menor esforço e a maior clareza possíveis. Don Norman, no clássico "The Design of Everyday Things", chama isso de affordance: um bom design comunica, sem precisar de instrução, o que pode ser feito com ele. Um site pode ser visualmente impecável e, mesmo assim, ser um péssimo design — se o botão de comprar está escondido, se o texto não responde à pergunta que trouxe a pessoa até ali, a estética não salva a função. Por isso, antes de pensar em paleta de cores, a pergunta certa é sempre "quem chega aqui, com que objetivo, e o que precisa acontecer na tela para que esse objetivo seja alcançado?".

**Aprofundamento tático:** Antes de abrir qualquer ferramenta de design ou editor de código, responda três perguntas, nessa ordem: (1) Quem é a pessoa que vai usar essa página, e o que ela sabe (ou não sabe) ao chegar? (2) Qual é a única ação mais importante que ela deve conseguir fazer nessa tela? (3) O que, na estrutura da página, está competindo pela atenção dela e atrapalhando essa ação? Um erro recorrente de quem está começando é desenhar a homepage inteira antes de decidir qual é a ação prioritária — o resultado são páginas com cinco CTAs diferentes competindo entre si, nenhum vencendo.

**Exemplo prático:** A partir desta aula, o curso inteiro constrói um mesmo site: o da Casa Brasa, uma cafeteria e torrefação fictícia. A versão pronta está em [/exemplos/webdesign/casa-brasa/index.html](/exemplos/webdesign/casa-brasa/index.html), para você comparar com a sua, e a lista de arquivos e as instruções para abri-la estão em [LEIAME.md](/exemplos/webdesign/casa-brasa/LEIAME.md). Antes de abrir o editor, o briefing de três perguntas:
```
Briefing: Casa Brasa (cafeteria e torrefação, 1 loja)

1. Quem usa a página e o que sabe ao chegar?
   Moradores e quem trabalha por perto, no celular, vindos do Google ou do Instagram.
   Querem saber três coisas: o que tem, quanto custa e se está aberto agora.

2. Qual é a ação mais importante da página inicial?
   Ver o cardápio. (Visitar a loja é o objetivo do negócio, mas acontece fora do site.)

3. O que compete com essa ação?
   Texto institucional longo, três chamadas diferentes ("fale conosco", "newsletter",
   "siga no Instagram") e um carrossel de fotos que empurra o botão para baixo.

Decisões que saem do briefing:
- O primeiro botão da página é "Ver cardápio" (primário); "Como chegar" é secundário.
- Horário e endereço ficam na própria página inicial, sem exigir outro clique.
- Nesta versão não há carrossel, pop-up nem newsletter.
```
O briefing não fala de cor, fonte nem ferramenta: ele define quem usa e o que precisa acontecer na tela. Cada decisão vira código nas aulas seguintes: a seção de horário e endereço nasce na estrutura da página (aula 2.1), a ausência de carrossel é uma decisão de hierarquia (aula 4.2) e os dois botões viram o componente de botão do projeto (aula 4.4). Quando alguém pedir "só mais uma chamada na home", volte a esta folha: ela diz qual é a ação que não pode ser atrapalhada.
**Contraexemplo:** Sites institucionais de empresas de médio porte frequentemente têm homepages com seis seções, três chamadas para ação diferentes ("fale conosco", "baixe nosso catálogo", "assine a newsletter") e nenhuma hierarquia clara entre elas. O visitante não sabe o que fazer primeiro, e a taxa de conversão sofre — não porque o design é "feio", mas porque ele não decidiu por que existe.

**Erro comum:** Tratar web design como sinônimo de ferramenta ("aprender Figma", "aprender CSS") em vez de tratá-lo como raciocínio sobre usuário e objetivo. A ferramenta é só o meio de expressar uma decisão — sem a decisão certa, a ferramenta mais avançada do mundo produz um site bonito e ineficaz.

**Exercício de fixação:** Escolha um site que você usa com frequência. Identifique qual é a ação principal que a página quer que você tome, e liste três elementos na tela que reforçam essa ação e um elemento que compete com ela. Marco do projeto: escreva o briefing de três perguntas do site que você vai construir ao longo do curso (pode ser o da Casa Brasa, adaptado, ou o de um negócio que você conhece) e guarde-o num arquivo `briefing.txt` dentro de uma pasta nova chamada `meu-site`.
**Para ir além:** Leia os capítulos iniciais de "The Design of Everyday Things", de Don Norman, sobre affordance e feedback. Pesquise também sobre "Don't Make Me Think", de Steve Krug — um dos livros mais citados sobre usabilidade web.

---

## 1.2 Como a web funciona: HTML, CSS, JS, navegador e servidor

**Objetivo:** Entender o papel de cada camada técnica da web antes de escrever a primeira linha de código.

**Conceito central:** Toda página web é composta por três linguagens com papéis bem definidos, e confundir esses papéis é a raiz de boa parte da confusão de quem está começando. HTML (HyperText Markup Language) define o conteúdo e a estrutura — o "o que existe" na página: títulos, parágrafos, imagens, formulários. CSS (Cascading Style Sheets) define a apresentação — o "como aparece": cores, espaçamento, layout, tipografia. JavaScript define o comportamento — o "o que acontece" quando alguém interage: cliques, animações, validações, dados carregados dinamicamente. Quando você digita um endereço no navegador, ele faz uma requisição a um servidor, que devolve arquivos HTML, CSS e JS; o navegador interpreta esses arquivos, monta o DOM (Document Object Model, a representação em árvore da página) e renderiza o resultado na tela. Entender essa separação de papéis evita um erro comum: tentar resolver com CSS um problema que é de estrutura (HTML) ou tentar resolver com JavaScript um problema que o CSS já resolve de forma mais simples e performática.

**Aprofundamento tático:** Ao construir qualquer elemento de interface, pergunte, nessa ordem: primeiro, "isso é conteúdo ou estrutura?" — se for, é HTML. Depois, "isso muda a aparência de algo que já existe?" — se for, é CSS. Só por último, "isso exige reagir a uma ação do usuário ou buscar dados de fora?" — aí, e só aí, é JavaScript. Um menu que abre e fecha ao clicar, por exemplo, pode ser feito majoritariamente com CSS puro (usando `:checked` ou `:focus-within`) sem precisar de uma linha de JavaScript — mais leve, mais rápido, com menos chance de quebrar.

**Exemplo prático:** No projeto da Casa Brasa, cada camada mora no seu próprio arquivo, e a página só diz onde encontrá-los. Esta é a estrutura de pastas do site:
```
casa-brasa/
  index.html            estrutura: o que existe na página (HTML)
  cardapio.html         (e sobre.html, contato.html)
  css/
    tokens.css          valores de design: cores, espaços, tamanhos
    style.css           aparência: como tudo se parece (CSS)
  js/
    main.js             comportamento: o que acontece ao interagir (JavaScript)
  data/cardapio.json    dados do cardápio
  img/                  logo e imagens
```
E as quatro linhas do `index.html` que ligam as camadas:
```html
<!-- index.html -->
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/style.css">
<script>document.documentElement.classList.add('js')</script>
<script src="js/main.js" defer></script>
```
Os dois `<link>` carregam o CSS (os valores primeiro, a aparência depois, porque a aparência usa os valores). O `<script src="js/main.js" defer>` carrega o JavaScript sem travar a página: `defer` manda o navegador baixar o arquivo enquanto monta o HTML e executá-lo só no fim. A linha do meio, curta, acrescenta a classe `js` ao elemento `<html>`; o CSS usa essa classe para saber que o JavaScript está disponível (você verá isso no menu móvel, aula 4.5). Para abrir o site, use um servidor local de dentro da pasta, porque o `fetch` do cardápio (aula 5.5) não funciona abrindo o arquivo direto:
```bash
# estudo: servidor local de arquivos estáticos (escolha um)
npx serve .
python -m http.server 8000
```
Abra o DevTools (F12), vá na aba Network e recarregue a página: a lista mostra `index.html`, `tokens.css`, `style.css`, `main.js`, o logo e a imagem do topo. É exatamente o fluxo da aula: o navegador pede o HTML e, lendo-o, descobre e pede o resto.
**Contraexemplo:** É comum ver projetos onde toda a estilização é feita via JavaScript, manipulando `style` diretamente no elemento a cada interação, quando um simples toggle de classe CSS resolveria com muito menos código e melhor performance — sintoma de não ter internalizado qual camada resolve qual problema.

**Erro comum:** Aprender as três linguagens isoladamente, sem entender como elas se conectam no navegador — o que leva a copiar códigos prontos sem saber por que funcionam, e a travar na primeira vez que algo quebra.

**Exercício de fixação:** Abra as ferramentas de desenvolvedor do navegador (F12) em um site que você goste, vá na aba "Elements" e identifique: um trecho de HTML puro, uma regra de CSS aplicada a ele, e (na aba "Sources") um arquivo JavaScript carregado pela página. Marco do projeto: dentro de `meu-site`, crie as pastas `css`, `js`, `data` e `img`, os arquivos `index.html`, `css/style.css` e `js/main.js` (podem estar quase vazios) e ligue os dois últimos ao HTML como no exemplo. Abra pelo servidor local e confirme, na aba Network, que os três arquivos carregam com status 200.
**Para ir além:** Pesquise "critical rendering path" para entender, em detalhe técnico, a sequência exata que o navegador segue entre receber os arquivos e pintar a tela.

---

## 1.3 Estrutura de um documento HTML

**Objetivo:** Escrever a estrutura mínima correta de um documento HTML e entender o papel de cada parte.

**Conceito central:** Todo documento HTML válido segue um esqueleto fixo: a declaração `<!DOCTYPE html>` informa ao navegador qual versão de HTML interpretar; a tag `<html>` envolve todo o documento; `<head>` contém metadados que não aparecem visualmente (título da aba, charset, links para CSS, meta tags de SEO); `<body>` contém tudo que é visível na página. Dentro do `<body>`, o conteúdo é organizado em uma árvore de elementos aninhados — um `<div>` pode conter um `<h1>`, que pode conter um `<span>`, e assim por diante — e é essa árvore que forma o DOM que o navegador renderiza. A tag `<meta charset="UTF-8">` evita que acentos e caracteres especiais apareçam corrompidos; a tag `<meta name="viewport">` é o que faz o site se comportar corretamente em celular, em vez de aparecer minúsculo como se fosse desktop.

**Aprofundamento tático:** Antes de escrever qualquer conteúdo, garanta que o `<head>` tenha, no mínimo: charset UTF-8, viewport configurado para mobile, um `<title>` descritivo (que aparece na aba do navegador e nos resultados de busca) e uma `<meta name="description">` — ela não afeta ranking diretamente, mas é frequentemente o texto que aparece embaixo do link nos resultados do Google, e influencia diretamente a taxa de clique.

**Exemplo prático:** O `<head>` da página inicial da Casa Brasa, com cada linha no lugar e por quê:
```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Casa Brasa | Cafeteria e torrefação artesanal</title>
  <meta name="description" content="Café de torra própria, espresso e coado na hora. Conheça o cardápio, a história e o horário da Casa Brasa.">
  <link rel="canonical" href="https://casabrasa.example/">
  <meta name="theme-color" content="#8A3B12">
  ...
</head>
<body>
  ...
</body>
</html>
```
`<!DOCTYPE html>` liga o modo padrão do navegador. `lang="pt-BR"` diz o idioma: leitores de tela escolhem a pronúncia certa e o Google sabe para quem indexar. `charset="UTF-8"` evita acentos quebrados, e o `viewport` faz a página usar a largura real do celular em vez de simular uma tela de desktop. O `<title>` segue o padrão "Página | Marca", com menos de 60 caracteres para não ser cortado no Google; a `description`, com cerca de 150, costuma ser o texto exibido abaixo do link. O `canonical` informa o endereço oficial da página (importante quando o mesmo conteúdo abre por mais de uma URL), e o `theme-color` pinta a barra do navegador no celular com a cor da marca. Cada página do site tem o seu próprio `title` e `description`: títulos repetidos são um dos erros mais comuns em sites pequenos.
**Contraexemplo:** Páginas sem a meta viewport configurada aparecem, em celulares, como uma versão "encolhida" da versão desktop, forçando o usuário a dar zoom constantemente — um dos motivos mais comuns (e mais fáceis de evitar) de abandono em sites mal configurados.

**Erro comum:** Deixar o atributo `lang` do `<html>` ausente ou errado — isso prejudica leitores de tela (acessibilidade) e a forma como buscadores entendem o idioma do conteúdo.

**Exercício de fixação:** Crie um arquivo `.html` do zero, sem copiar de nenhum template, contendo o esqueleto completo acima mais um `<h1>` com seu nome dentro do `<body>`. Abra no navegador e confira, pela aba, se o título aparece corretamente. Marco do projeto: escreva o `<head>` completo do `index.html` de `meu-site` (charset, viewport, `title` no padrão "Página | Marca", `description`, `canonical` e `theme-color`) e, no `<body>`, só um `<h1>` com o nome do seu negócio.
**Para ir além:** Consulte a documentação do MDN Web Docs sobre a tag `<head>` para conhecer outras meta tags relevantes (Open Graph, para quando o link é compartilhado em redes sociais).

---

## 1.4 Caixa, fluxo e o modelo de caixas (box model)

**Objetivo:** Entender o box model como a lógica fundamental por trás de todo espaçamento e layout em CSS.

**Conceito central:** Todo elemento HTML, ao ser renderizado, é tratado pelo navegador como uma caixa retangular — mesmo elementos com aparência arredondada ou de texto corrido. Essa caixa tem quatro camadas, de dentro para fora: content (o conteúdo em si), padding (espaço interno entre o conteúdo e a borda), border (a borda da caixa) e margin (espaço externo, entre essa caixa e as caixas vizinhas). Entender essas quatro camadas resolve, sozinho, a maior parte das dúvidas de "por que esse espaçamento está estranho" que travam iniciantes. Por padrão, o navegador calcula a largura de um elemento somando content + padding + border (chamado `box-sizing: content-box`) — o que significa que adicionar padding a um elemento com largura fixa faz ele ficar maior do que o esperado. Por isso, a prática quase universal hoje é aplicar `box-sizing: border-box` a todos os elementos logo no início do CSS, o que faz padding e border serem incluídos dentro da largura definida, em vez de somados a ela — muito mais previsível.

**Aprofundamento tático:** Sempre que um elemento estiver com tamanho ou posição "errados" e você não souber por quê, abra as ferramentas de desenvolvedor do navegador, selecione o elemento e olhe o diagrama de box model exibido — ele mostra visualmente, com números, cada uma das quatro camadas, e resolve em segundos um problema que poderia levar minutos de tentativa e erro.

**Exemplo prático:**
As duas primeiras regras do `css/style.css` da Casa Brasa resolvem o espaçamento do site inteiro:
```css
/* css/style.css */
*,
*::before,
*::after {
  box-sizing: border-box; /* padding e borda entram na largura declarada */
}

.container {
  width: min(100% - 2rem, 72rem); /* 1rem de respiro de cada lado, até 72rem */
  margin-inline: auto;
}

.card {
  padding: var(--espaco-5);
  border: 1px solid var(--cor-borda);
  border-radius: var(--raio-lg);
  background: var(--cor-superficie);
}
```
O primeiro bloco aplica `border-box` a todos os elementos (e aos pseudo-elementos `::before` e `::after`): um elemento com `width: 300px` ocupa 300px no total, com padding e borda descontados por dentro. O `.container` é a "caixa" que centraliza o conteúdo: `width: min(100% - 2rem, 72rem)` significa "a largura da tela menos 2rem de respiro, mas nunca mais que 72rem". Num celular de 375px a caixa tem 343px; num monitor grande, 72rem (1152px). `margin-inline: auto` divide a sobra igualmente dos dois lados e centraliza, e `inline` (em vez de `left` e `right`) funciona também em idiomas escritos da direita para a esquerda. Já o `.card` mostra as camadas: `padding` é o respiro interno (1,5rem, valor do token `--espaco-5`), `border` é a linha de 1px e o espaço entre cards não é `margin` em cada um, e sim o `gap` do grid onde eles ficam (aula 3.3). Para conferir, abra o DevTools, selecione um card e olhe o diagrama de box model na aba Computed.
**Contraexemplo:** Sem `box-sizing: border-box`, é comum ver layouts que "estouram" — elementos que deveriam caber lado a lado em uma linha e acabam quebrando para a linha seguinte, porque a soma real de cada caixa é maior do que a largura definida sugeria.

**Erro comum:** Tentar ajustar layout inteiro mexendo em `margin` quando o problema real está no `padding`, ou vice-versa, sem antes diagnosticar qual das quatro camadas está causando o espaçamento indesejado.

**Exercício de fixação:** Crie três `<div>` com classes diferentes, cada uma com padding, border e margin visivelmente diferentes, e desenhe à mão (papel ou ferramenta de desenho) o diagrama de box model de cada uma antes de conferir no navegador se acertou. Marco do projeto: no `css/style.css` de `meu-site`, escreva o `border-box` global e um `.container` centralizado com `margin-inline: auto`, e envolva o conteúdo do `<body>` em um `<div class="container">`. Redimensione a janela e confira, no DevTools, que a caixa nunca encosta nas bordas da tela.
**Para ir além:** Pesquise a diferença entre `box-sizing: content-box` e `border-box` na documentação do MDN, incluindo por que `border-box` se tornou o padrão de facto na indústria.

---

## 1.5 Tipografia e hierarquia visual na web

**Objetivo:** Usar tipografia para guiar o olho do usuário pela ordem de importância da informação, não apenas para "escolher uma fonte bonita".

**Conceito central:** Hierarquia visual é o princípio de que elementos mais importantes devem se destacar visualmente mais que elementos menos importantes — e tipografia é a ferramenta mais poderosa e mais barata para isso. Isso se constrói através de quatro variáveis principais: tamanho (texto maior chama mais atenção), peso (negrito versus regular), cor/contraste (texto mais escuro ou mais saturado se destaca sobre um fundo neutro) e espaçamento (mais respiro ao redor de um elemento aumenta sua importância percebida, mesmo sem mudar tamanho ou cor). Uma escala tipográfica consistente — por exemplo, títulos em 32px, subtítulos em 20px, corpo de texto em 16px, texto secundário em 14px — evita o efeito de "sopa de tamanhos" onde nada parece mais importante que o resto porque tudo tem uma variação aleatória de tamanho. A regra prática mais citada em design de interface é: se você precisa que a pessoa entenda a ordem de leitura em menos de dois segundos, sem ler nada, só olhando os tamanhos e pesos, a hierarquia está funcionando.

**Aprofundamento tático:** Defina uma escala tipográfica fixa antes de desenhar qualquer tela — geralmente entre 4 e 6 tamanhos (ex.: 12, 14, 16, 20, 28, 40px) — e use exclusivamente esses valores em todo o projeto, nunca tamanhos arbitrários escolhidos "no olho" tela por tela. Combine no máximo duas famílias tipográficas por projeto (uma para títulos, outra para corpo, ou a mesma família em pesos diferentes) — mais que isso cria ruído visual sem ganho de clareza.

**Exemplo prático:** A tipografia da Casa Brasa usa uma escala de seis tamanhos e uma regra simples de uso. Os tamanhos ficam em `css/tokens.css`:
```css
/* css/tokens.css */
:root {
  --texto-sm: 0.875rem;
  --texto-base: 1rem;
  --texto-lg: 1.25rem;
  --texto-xl: clamp(1.5rem, 1.2rem + 1.2vw, 1.875rem);
  --texto-2xl: clamp(1.875rem, 1.4rem + 2vw, 2.75rem);
  --texto-3xl: clamp(2.25rem, 1.6rem + 3vw, 3.75rem);
}
```
E o `css/style.css` os aplica ao corpo do texto e aos títulos:
```css
/* css/style.css */
body {
  margin: 0;
  background: var(--cor-fundo);
  color: var(--cor-texto);
  font-family: var(--fonte-corpo);
  font-size: var(--texto-base);
  line-height: 1.6;
}

h1 { font-size: var(--texto-3xl); }
h2 { font-size: var(--texto-2xl); }
h3 { font-size: var(--texto-lg); }

p {
  margin: 0 0 var(--espaco-4);
  max-width: 65ch; /* linha de leitura confortável */
}
```
Unidades `rem` respeitam a preferência de tamanho de fonte de quem usa o navegador (1rem costuma ser 16px, mas quem aumentou a fonte nas configurações recebe o site maior; com `px` essa escolha seria ignorada). A função `clamp(mínimo, ideal, máximo)` faz os títulos crescerem de forma fluida com a largura da tela: o `h1` vai de 2,25rem no celular a 3,75rem no desktop, sem nenhuma media query. O `line-height: 1.6` (sem unidade) dá entrelinha proporcional ao tamanho de cada elemento, e `max-width: 65ch` limita a linha a cerca de 65 caracteres, a faixa em que a leitura de textos longos é mais confortável. A fonte do corpo é a do próprio sistema (nenhum arquivo de fonte para baixar, e o texto aparece imediatamente), e os títulos usam uma fonte com serifa para dar personalidade à marca.
**Contraexemplo:** Sites institucionais com CSS acumulado ao longo dos anos, sem padronização, costumam ter dezenas de tamanhos de fonte diferentes espalhados (15px aqui, 15.5px ali, 16px acolá) — a diferença é imperceptível ao olho, mas o excesso de valores diferentes é sintoma de ausência de sistema, e dificulta manutenção.

**Erro comum:** Usar apenas negrito ou apenas tamanho para criar hierarquia, ignorando cor e espaçamento — o que limita as combinações possíveis e frequentemente resulta em textos "gritando" (tudo em negrito) sem hierarquia real.

**Exercício de fixação:** Pegue um texto qualquer com título, subtítulo, dois parágrafos e uma citação, e aplique uma escala tipográfica de sua criação (defina os tamanhos antes de aplicar) usando apenas HTML e CSS, sem nenhuma imagem. Marco do projeto: copie a escala de seis tamanhos para o `css/style.css` de `meu-site` (por enquanto como valores soltos; na aula 3.5 eles viram variáveis) e aplique `h1`, `h2`, `h3`, corpo e `max-width` no texto. Confira, redimensionando a janela, que o título muda de tamanho sem quebrar o layout.
**Para ir além:** Pesquise sobre "modular scale" (escala modular tipográfica), técnica que usa proporções matemáticas (como a razão áurea) para gerar escalas tipográficas harmônicas automaticamente.

---

## 1.6 Cor, contraste e acessibilidade visual *(aula avançada)*

**Objetivo:** Escolher paletas de cor com base em contraste e acessibilidade, não apenas em preferência estética.

**Conceito central:** Cor comunica significado (vermelho para erro, verde para sucesso, por convenção cultural amplamente compartilhada) e cria hierarquia — mas seu uso na web tem uma restrição técnica frequentemente ignorada: contraste. A WCAG (Web Content Accessibility Guidelines), o padrão internacional de acessibilidade web, exige uma razão de contraste mínima de 4.5:1 entre texto e fundo para o nível AA (o mais comumente exigido) em texto normal, e 3:1 para texto grande. Isso não é burocracia — cerca de 8% dos homens têm algum grau de daltonismo, e um número relevante de usuários navega em telas de baixa qualidade, sob luz solar direta, ou com visão reduzida por idade. Um texto cinza claro sobre fundo branco pode parecer "elegante e minimalista" no Figma, numa tela calibrada, e ser literalmente ilegível para uma parte real da audiência. Ferramentas como o WebAIM Contrast Checker calculam essa razão automaticamente a partir dos códigos hexadecimais das cores.

**Aprofundamento tático:** Construa a paleta do projeto testando cada combinação texto/fundo que será usada de fato contra o WCAG AA antes de aprovar o design — não depois. Uma prática comum e eficaz: nunca depender apenas de cor para comunicar um estado (erro, sucesso, alerta) — sempre combine cor com um segundo indicador, como ícone ou texto, para que pessoas com daltonismo não percam a informação.

**Exemplo prático:** A paleta da Casa Brasa foi escolhida e testada antes de qualquer tela ser desenhada. Estas são as cores principais do tema claro em `css/tokens.css`, e o tema escuro logo abaixo:
```css
/* css/tokens.css */
:root {
  --cor-fundo: #FFF8F0;
  --cor-texto: #2B1D14;
  --cor-texto-suave: #5C4636;
  --cor-primaria: #8A3B12;
  --cor-sobre-primaria: #FFFFFF;
}

@media (prefers-color-scheme: dark) {
  :root {
    --cor-fundo: #1B120C;
    --cor-texto: #F6EADF;
    --cor-primaria: #F0A868;
    --cor-sobre-primaria: #1B120C;
  }
}
```
E a tabela de combinações usadas de verdade, com a razão de contraste calculada (mínimo AA: 4,5 para texto normal e 3 para componentes de interface):
```
Combinação (tema claro)                       Razão   Resultado
texto (#2B1D14) sobre fundo (#FFF8F0)         15,47   AAA
texto suave (#5C4636) sobre fundo             8,36    AAA
primária (#8A3B12) sobre fundo (links)        7,34    AAA
branco sobre primária (texto do botão)        7,73    AAA
erro (#A31D1D) sobre fundo                    7,25    AAA
borda de campo (#8A7360) sobre superfície     4,47    passa (mínimo 3 para a borda)

Combinação (tema escuro)                      Razão   Resultado
texto sobre fundo                             15,59   AAA
primária (#F0A868) sobre fundo                9,23    AAA
escuro sobre primária (texto do botão)        9,23    AAA
```
Para testar as suas combinações, esta função calcula a razão de contraste pela fórmula da WCAG:
```js
// estudo: calculadora de contraste (WCAG 2.x), para você testar a sua paleta
function luminancia(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a, b) {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
}

contraste('#2B1D14', '#FFF8F0').toFixed(2); // "15.47"
```
Duas decisões merecem atenção. Primeiro, o tema escuro não é só "inverter": o botão deixa de ter texto branco sobre marrom e passa a ter texto escuro sobre laranja claro, e cada par foi recalculado. Segundo, a cor sozinha nunca comunica o erro: no `css/style.css`, a mensagem de erro de um campo ganha um ícone "!" por `::before` além do texto e da cor vermelha, de modo que uma pessoa que não distingue vermelho de verde percebe o problema do mesmo jeito.
**Contraexemplo:** Gráficos que usam apenas cor para diferenciar categorias (linha vermelha vs. linha verde, sem legenda textual nem padrão de traço diferente) são ilegíveis para uma fração relevante dos usuários com daltonismo — problema comum em dashboards e relatórios visuais.

**Erro comum:** Escolher a paleta de cores olhando apenas para a estética em uma tela de alta qualidade, sem nunca testar contraste real ou simular visão com daltonismo (ferramentas do Chrome DevTools permitem essa simulação diretamente).

**Exercício de fixação:** Pegue a paleta de cores do seu projeto atual (ou de um site que admire) e teste, uma a uma, as combinações de texto sobre fundo usadas na prática, usando o WebAIM Contrast Checker. Liste quais combinações falham no nível AA. Marco do projeto: escolha a paleta de `meu-site` (fundo, texto, texto suave, cor primária e cor do texto sobre a primária), calcule a razão de contraste de cada par que aparecerá na tela e só aprove os que passam de 4,5. Guarde a tabela de razões num arquivo `paleta.txt`.
**Para ir além:** Leia a seção de "Contraste mínimo" (Success Criterion 1.4.3) da WCAG 2.1 diretamente na especificação, e explore o simulador de daltonismo integrado ao Chrome DevTools (aba Rendering → Emulate vision deficiencies).

---

# Módulo 2 — HTML semântico e estrutura

## 2.1 Tags semânticas e por que importam

**Objetivo:** Usar tags HTML que descrevem o significado do conteúdo, não apenas sua aparência.

**Conceito central:** HTML semântico é a prática de escolher tags que comunicam o propósito do conteúdo — `<nav>` para navegação, `<article>` para conteúdo autocontido, `<header>` e `<footer>` para cabeçalho e rodapé, `<button>` para ações clicáveis — em vez de usar `<div>` genérico para tudo e depender só de classes CSS para diferenciar. Isso importa por três motivos concretos: leitores de tela (usados por pessoas cegas ou com baixa visão) dependem da semântica para anunciar corretamente a estrutura da página; buscadores usam a semântica como sinal de relevância e estrutura de conteúdo; e desenvolvedores que mantêm o código depois de você entendem a intenção de cada trecho muito mais rápido. Um `<div class="button" onclick="...">` visualmente idêntico a um `<button>` não recebe foco de teclado automaticamente, não é anunciado como botão por leitores de tela, e não responde à tecla Enter/Espaço sem JavaScript adicional — o elemento semântico correto resolve tudo isso de graça.

**Aprofundamento tático:** Antes de escrever `<div>`, pergunte "existe uma tag semântica que já descreve exatamente isso?" — HTML5 oferece `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<figure>`, `<time>`, entre outras, cobrindo a maioria dos casos de estrutura de página. Reserve `<div>` e `<span>` para agrupamentos puramente visuais, sem significado semântico próprio.

**Exemplo prático:**
A estrutura do `<body>` da página inicial da Casa Brasa, reduzida ao esqueleto (as reticências marcam o conteúdo omitido):
```html
<!-- index.html -->
<body>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

  <header class="site-header">
  ...
      <nav class="nav" id="menu-principal" aria-label="Principal" data-aberto="false">
  ...
  <main id="conteudo" tabindex="-1">
    <section class="hero" aria-labelledby="titulo-hero">
  ...
          <h1 id="titulo-hero">Café de torra própria, feito na hora para você.</h1>
  ...
    <section class="section" aria-labelledby="titulo-porque">
  ...
          <article class="card">
  ...
  <footer class="site-footer">
  ...
</body>
```
Cada tag diz o que o trecho é, sem nenhuma linha de CSS. O `<header>` abriga a marca e o `<nav>`; o `<main>` envolve o conteúdo principal, e só existe um por página; cada `<section>` é um bloco temático ligado ao seu título por `aria-labelledby` (a seção ganha um nome e vira um ponto de navegação para leitores de tela); o `<article>` marca um conteúdo que faria sentido sozinho, como o card de um benefício; e o `<footer>` fecha a página. O `<div>` fica reservado para agrupamentos puramente visuais. O primeiro link da página, "Pular para o conteúdo", aponta para `#conteudo`: quem navega por teclado aperta Tab uma vez e pula direto o cabeçalho, em vez de atravessar o menu em todas as páginas; o `tabindex="-1"` no `<main>` permite que ele receba o foco quando o link é acionado. A hierarquia dos títulos também é estrutura: um único `<h1>` por página, seguido de `<h2>` e `<h3>` sem pular níveis.
**Contraexemplo:** Páginas construídas inteiramente com `<div>` aninhados (o chamado "div soup") funcionam visualmente, mas são uma caixa-preta para leitores de tela e para qualquer ferramenta automatizada — incluindo os próprios bots de busca, que têm mais dificuldade em entender a hierarquia de importância do conteúdo.

**Erro comum:** Usar `<h1>` a `<h6>` pela aparência visual desejada (escolher `<h3>` porque o tamanho de fonte padrão "ficou bom") em vez de pela hierarquia real do conteúdo — hierarquia de cabeçalho deve refletir estrutura lógica, e o tamanho visual deve ser ajustado depois, via CSS.

**Exercício de fixação:** Pegue uma página HTML que você tenha escrito usando `<div>` para tudo e reescreva a estrutura usando as tags semânticas apropriadas, sem mudar a aparência visual final. Marco do projeto: monte o `<body>` do `index.html` de `meu-site` com skip link, `<header>` com `<nav>`, `<main>` com ao menos duas `<section>` (cada uma com seu `<h2>` ligado por `aria-labelledby`) e `<footer>`. Sem CSS, passe a página por um leitor de tela (NVDA ou VoiceOver) e confira se é possível pular direto para o conteúdo.
**Para ir além:** Consulte a "HTML5 sectioning elements" no MDN Web Docs e teste sua própria página com um leitor de tela gratuito (NVDA no Windows, VoiceOver no Mac) para sentir na prática a diferença entre HTML semântico e não semântico.

---

## 2.2 Formulários e inputs

**Objetivo:** Construir formulários que sejam fáceis de preencher, validáveis nativamente e acessíveis por teclado.

**Conceito central:** Formulários são o ponto de maior atrito em qualquer site — é onde o usuário precisa parar de navegar passivamente e começar a fazer esforço ativo (digitar, escolher, decidir). HTML oferece tipos de input especializados (`type="email"`, `type="tel"`, `type="date"`, `type="number"`) que, além de ativarem teclados otimizados em dispositivos móveis (teclado numérico para telefone, por exemplo), trazem validação nativa do navegador sem precisar de JavaScript. O elemento `<label>`, associado corretamente a um input via atributo `for` (ou envolvendo o input diretamente), é o que permite que leitores de tela anunciem o propósito do campo e que clicar no texto do label foque automaticamente o campo — um ganho de usabilidade e acessibilidade que custa uma linha de código. Atributos como `required`, `minlength`, `pattern` adicionam validação declarativa, sem lógica customizada.

**Aprofundamento tático:** Toda vez que criar um campo de formulário, garanta três coisas antes de estilizar: (1) um `<label>` associado corretamente, nunca apenas um placeholder fazendo esse papel (placeholder desaparece ao digitar, e a pessoa perde a referência do que estava preenchendo); (2) o `type` mais específico disponível para aquele dado; (3) mensagens de erro que aparecem próximas ao campo com problema, não só no topo do formulário, onde é fácil de perder o contexto.

**Exemplo prático:**
O formulário da página de contato da Casa Brasa, com os campos de nome, e-mail e assunto (a versão completa está em `contato.html`):
```html
<!-- contato.html -->
<form id="form-contato">
  <div class="campo">
    <label for="nome">Nome</label>
    <input id="nome" name="nome" type="text" autocomplete="name" required minlength="2" aria-describedby="nome-erro">
    <p class="campo__erro" id="nome-erro"></p>
  </div>

  <div class="campo">
    <label for="email">E-mail</label>
    <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-dica email-erro">
    <p class="campo__dica" id="email-dica">Só usamos para responder esta mensagem.</p>
    <p class="campo__erro" id="email-erro"></p>
  </div>

  <div class="campo">
    <label for="assunto">Assunto</label>
    <select id="assunto" name="assunto" required aria-describedby="assunto-erro">
      <option value="">Escolha um assunto</option>
      <option value="graos">Encomenda de grãos</option>
  ...
  <button class="btn btn--primario" type="submit">Enviar mensagem</button>
</form>
```
Cada campo segue o mesmo padrão. O `<label for="email">` se liga ao `<input id="email">`: clicar no texto foca o campo e o leitor de tela anuncia "E-mail" ao entrar nele; um placeholder não faria esse papel, porque desaparece ao digitar. O `type` mais específico ativa o teclado certo no celular (`email` mostra o `@`) e a validação nativa do formato. O `autocomplete="name"` e o `autocomplete="email"` deixam o navegador preencher sozinho, o que reduz esforço e é exigência de acessibilidade. `required` e `minlength` são validação declarativa: funcionam sem uma linha de JavaScript. O `aria-describedby` liga o campo à dica e à mensagem de erro, para que o leitor de tela leia essas frases junto com o campo, e o parágrafo de erro começa vazio: só ganha texto quando o JavaScript da aula 5.4 detectar um problema. Repare que o `<select>` tem uma primeira opção de valor vazio ("Escolha um assunto"), o que faz o `required` funcionar: enquanto ela estiver selecionada, o campo é considerado não preenchido.
**Contraexemplo:** Formulários que usam apenas placeholder como identificação do campo ("Digite seu nome" desaparecendo ao clicar) obrigam quem tem dificuldade de memória de curto prazo, ou que foi interrompido no meio do preenchimento, a apagar o que digitou para lembrar o que aquele campo pedia.

**Erro comum:** Depender exclusivamente de validação via JavaScript, ignorando os atributos nativos do HTML — o que duplica trabalho e ainda falha silenciosamente se o JavaScript não carregar por algum motivo (conexão instável, bloqueador de script).

**Exercício de fixação:** Construa um formulário de cadastro com nome, e-mail, telefone e data de nascimento, usando os tipos de input corretos para cada campo e labels associados corretamente — sem nenhum JavaScript de validação. Marco do projeto: crie o `contato.html` de `meu-site` com um formulário de nome, e-mail, assunto (`<select>`) e mensagem (`<textarea>`), cada campo com `<label for>`, `type` adequado, `autocomplete` e `required`. Teste no celular (ou na emulação do DevTools) se o teclado de e-mail aparece no campo certo.
**Para ir além:** Consulte a lista completa de tipos de `<input>` no MDN Web Docs e teste, no seu celular, como cada tipo altera o teclado exibido.

---

## 2.3 Imagens, mídia e atributos essenciais

**Objetivo:** Usar imagens de forma performática e acessível, com os atributos corretos.

**Conceito central:** A tag `<img>` tem dois atributos que são frequentemente esquecidos e que carregam responsabilidades importantes: `alt`, que descreve textualmente o conteúdo da imagem para leitores de tela e para quando a imagem falha ao carregar, e `width`/`height` (ou `aspect-ratio` via CSS), que informam ao navegador o espaço que a imagem vai ocupar antes mesmo dela terminar de carregar — evitando o efeito de "pulo de layout" (layout shift) quando a imagem chega depois do texto. Imagens são, na maioria dos sites, o maior peso em bytes transferidos — por isso formatos modernos como WebP e AVIF, que comprimem com muito mais eficiência que JPEG ou PNG tradicionais, e o atributo `loading="lazy"` (que adia o carregamento de imagens fora da tela inicial) têm impacto direto e mensurável na velocidade de carregamento.

**Aprofundamento tático:** Escreva o `alt` pensando em "o que essa imagem comunica, no contexto da página, para alguém que não pode vê-la?" — imagens puramente decorativas (sem informação relevante) devem ter `alt=""` vazio, não omitido, para que leitores de tela as ignorem explicitamente em vez de tentar descrever um nome de arquivo genérico. Aplique `loading="lazy"` em toda imagem que não aparece na primeira tela visível (above the fold).

**Exemplo prático:**
A imagem do topo da Casa Brasa é a mais importante da página e usa o conjunto completo de atributos:
```html
<!-- index.html -->
<picture>
  <source type="image/avif" srcset="img/hero-480.avif 480w, img/hero-960.avif 960w, img/hero-1600.avif 1600w" sizes="(min-width: 64em) 36rem, 100vw">
  <source type="image/webp" srcset="img/hero-480.webp 480w, img/hero-960.webp 960w, img/hero-1600.webp 1600w" sizes="(min-width: 64em) 36rem, 100vw">
  <img src="img/hero-960.jpg" srcset="img/hero-480.jpg 480w, img/hero-960.jpg 960w, img/hero-1600.jpg 1600w" sizes="(min-width: 64em) 36rem, 100vw"
       width="1600" height="900" fetchpriority="high"
       alt="Ilustração de uma xícara de café fumegante sobre fundo marrom, cercada de grãos">
</picture>
```
Já a foto da página "Sobre", que fica mais abaixo, troca `fetchpriority` por carregamento adiado:
```html
<!-- sobre.html -->
<img src="img/torra-640.jpg" srcset="img/torra-640.jpg 640w, img/torra-1280.jpg 1280w" sizes="(min-width: 64em) 36rem, 100vw"
     width="1280" height="853" loading="lazy" decoding="async"
     alt="Ilustração de grãos de café torrados espalhados sobre fundo marrom escuro">
```
O `<picture>` oferece o mesmo desenho em três formatos, do mais eficiente para o menos: o navegador usa o primeiro `<source>` que ele entende e, se não entender nenhum, cai no `<img>` em JPEG. O `srcset` lista as versões com a largura de cada uma (`480w`, `960w`, `1600w`) e o `sizes` diz quanto da tela a imagem ocupa (36rem no desktop, a tela inteira no celular), o que permite ao navegador escolher o arquivo certo para cada dispositivo. `width` e `height` reservam o espaço antes do carregamento e evitam o "pulo" do layout. A imagem do topo ganha `fetchpriority="high"` (é a mais visível, deve carregar primeiro) e a da página "Sobre" ganha `loading="lazy"` (só baixa quando o visitante se aproxima). O `alt` descreve o que a imagem comunica para quem não a vê; já o logo do cabeçalho tem `alt=""`, porque o nome "Casa Brasa" está escrito ao lado dele. O ganho é medido: a imagem do topo, na largura de 1600px, pesa 8,8 KB em AVIF, 12,5 KB em WebP e 22,4 KB em JPEG.
**Contraexemplo:** Sites de e-commerce com dezenas de fotos de produto em JPEG não comprimido, sem `width`/`height` definidos, costumam sofrer de "pulo de layout" visível — o usuário começa a ler um preço e o texto salta para baixo quando a imagem termina de carregar, um dos fatores que mais prejudicam a métrica CLS (Cumulative Layout Shift) do Core Web Vitals.

**Erro comum:** Deixar `alt` vazio (ou ausente) em imagens que carregam informação real, como gráficos ou fotos de produto — isso torna esse conteúdo completamente invisível para quem usa leitor de tela.

**Exercício de fixação:** Pegue cinco imagens de um projeto seu (ou baixadas de um banco gratuito) e escreva, para cada uma, um `alt` que descreva o conteúdo de forma útil em uma frase — depois compare com o que um colega escreveria para as mesmas imagens. Marco do projeto: coloque uma imagem de destaque no topo do `index.html` de `meu-site` com `width`, `height`, `alt` descritivo e `fetchpriority="high"`; e uma segunda, mais abaixo, com `loading="lazy"`. (Na aula 6.2 você gera as versões AVIF e WebP; por ora, use um JPEG.)
**Para ir além:** Pesquise sobre o elemento `<picture>` e o atributo `srcset`, que permitem servir imagens de resolução diferente conforme o tamanho da tela do dispositivo, economizando dados em mobile.

---

## 2.4 Links, navegação e arquitetura de informação

**Objetivo:** Estruturar a navegação de um site para que qualquer página esteja a poucos cliques de distância de qualquer outra.

**Conceito central:** Arquitetura de informação é a disciplina de organizar o conteúdo de um site em uma estrutura que faça sentido para quem usa, não apenas para quem construiu. Uma boa arquitetura segue geralmente a "regra dos três cliques" (mais um guia informal que uma lei rígida): a maioria dos conteúdos importantes deve ser alcançável em no máximo três cliques a partir da homepage. Links devem ter texto descritivo do destino — "clique aqui" não diz nada fora de contexto, enquanto "veja nossos planos de assinatura" já comunica o destino mesmo isolado do resto da frase, o que importa tanto para SEO quanto para leitores de tela (que frequentemente navegam listando todos os links da página fora de contexto). O atributo `rel="noopener"` em links que abrem em nova aba (`target="_blank"`) evita uma vulnerabilidade de segurança onde a página aberta pode manipular a página de origem.

**Aprofundamento tático:** Antes de desenhar o menu de navegação, mapeie todas as páginas do site em uma lista simples e agrupe-as por tema — o menu deve refletir esse agrupamento, não a ordem em que as páginas foram criadas. Limite o menu principal a 5-7 itens: mais que isso sobrecarrega a memória de curto prazo do usuário (o número mágico de Miller, "sete mais ou menos dois", segue sendo uma referência útil mesmo décadas depois do estudo original).

**Exemplo prático:** A navegação da Casa Brasa cabe em quatro itens, e o mapa do site mostra por quê:
```
Início (index.html)
├── Cardápio (cardapio.html)
├── Sobre (sobre.html)
└── Contato (contato.html)
```
O menu principal está presente nas quatro páginas, e a página atual se identifica por um atributo:
```html
<!-- cardapio.html -->
<nav class="nav" id="menu-principal" aria-label="Principal" data-aberto="false">
  <ul>
    <li><a href="index.html">Início</a></li>
    <li><a href="cardapio.html" aria-current="page">Cardápio</a></li>
    <li><a href="sobre.html">Sobre</a></li>
    <li><a href="contato.html">Contato</a></li>
  </ul>
</nav>
```
Acima do título, a trilha de navegação diz onde a pessoa está e como voltar:
```html
<!-- cardapio.html -->
<nav class="migalhas" aria-label="Você está aqui">
  <ol>
    <li><a href="index.html">Início</a></li>
    <li aria-current="page">Cardápio</li>
  </ol>
</nav>
```
Quatro itens, com os nomes que o visitante usaria ("Cardápio" e não "Produtos"), ficam bem abaixo do limite de 5 a 7; toda página está a um clique de qualquer outra. O `aria-current="page"` avisa o leitor de tela qual item representa a página atual, e o CSS usa o mesmo atributo para destacá-lo visualmente (`.nav a[aria-current="page"]`), de modo que o destaque nunca fica dessincronizado do significado. As migalhas usam uma lista ordenada (`<ol>`) porque a ordem importa, e cada `<nav>` tem um `aria-label` próprio ("Principal", "Você está aqui", "Rodapé"), para que quem usa leitor de tela distinga as áreas de navegação. Os textos dos links descrevem o destino mesmo fora de contexto: "Ver cardápio" e "Como chegar", nunca "clique aqui".
**Contraexemplo:** Sites institucionais grandes frequentemente têm menus com quinze ou mais itens de primeiro nível, refletindo a estrutura de departamentos internos da empresa em vez da forma como um visitante externo pensa sobre o conteúdo — o resultado é um visitante perdido, que não sabe em qual item clicar.

**Erro comum:** Usar texto genérico em links ("clique aqui", "saiba mais", "veja") sem contexto que sobreviva fora da frase — prejudica SEO e torna a navegação por leitor de tela (que lista links soltos) praticamente inutilizável.

**Exercício de fixação:** Liste todas as páginas de um site seu (ou de um projeto fictício) em uma planilha simples, agrupe-as por tema, e desenhe a estrutura de menu resultante — depois verifique se qualquer página está a mais de três cliques da home. Marco do projeto: crie as quatro páginas de `meu-site` (início, uma página de conteúdo, outra de conteúdo e contato) com o mesmo `<nav>` em todas e `aria-current="page"` no item certo de cada uma. Adicione migalhas nas páginas internas e confira se qualquer página é alcançável em até dois cliques.
**Para ir além:** Pesquise sobre "card sorting", técnica de pesquisa de UX onde usuários reais agrupam conteúdos em categorias, usada para validar arquitetura de informação com dados em vez de suposição.

---

## 2.5 Tabelas: quando usar (e quando não usar)

**Objetivo:** Reconhecer quando uma tabela HTML é a estrutura correta — e quando ela é usada por hábito, indevidamente, para layout.

**Conceito central:** No início da web, tabelas (`<table>`) eram usadas para tudo, inclusive layout geral de página — prática hoje considerada obsoleta e problemática, porque tabelas de layout confundem leitores de tela (que tentam interpretar cada célula como dado tabular) e são rígidas para responsividade. A regra moderna é simples: use `<table>` exclusivamente para dados genuinamente tabulares — informação que faz sentido ser lida em linhas e colunas, como uma planilha de preços, um calendário, resultados esportivos. Para qualquer outro tipo de layout (menus, cards, grids de produto), Flexbox e CSS Grid (assunto do Módulo 3) são as ferramentas corretas. Dentro de uma tabela de dados de verdade, `<th>` (table header) marca semanticamente os cabeçalhos de linha ou coluna, e o atributo `scope` (`scope="col"` ou `scope="row"`) informa a leitores de tela a qual eixo aquele cabeçalho se refere — sem isso, uma tabela complexa se torna difícil de navegar por áudio.

**Aprofundamento tático:** Antes de usar `<table>`, pergunte: "se eu imprimisse esse conteúdo e cortasse cada célula em um pedaço de papel separado, ainda faria sentido comparar linha com linha e coluna com coluna?" Se sim, é tabela de verdade. Se a resposta for "não, isso é só um jeito de alinhar coisas na tela", a estrutura correta é outra.

**Exemplo prático:**
A tabela de grãos da página de cardápio da Casa Brasa é um caso legítimo de dado tabular: três atributos de cada origem para comparar lado a lado.
```html
<!-- cardapio.html -->
<section class="tabela-wrap" tabindex="0" aria-labelledby="graos">
  <table>
    <caption>Preços dos grãos por embalagem</caption>
    <thead>
      <tr>
        <th scope="col">Origem</th>
        <th scope="col">Perfil de sabor</th>
        <th scope="col" class="num">250 g</th>
        <th scope="col" class="num">1 kg</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">Mantiqueira (MG)</th><td>Chocolate e nozes</td><td class="num">R$&nbsp;38,00</td><td class="num">R$&nbsp;140,00</td></tr>
  ...
```
E o CSS que a deixa legível, inclusive no celular:
```css
/* css/style.css */
.tabela-wrap {
  overflow-x: auto; /* em tela estreita a tabela rola dentro da caixa, não a página */
}

.num {
  text-align: right;
  font-variant-numeric: tabular-nums; /* algarismos do mesmo tamanho: preços alinham */
}
```
O `<caption>` dá nome à tabela; `<thead>` e `<tbody>` separam o cabeçalho dos dados; `<th scope="col">` marca os cabeçalhos de coluna e `<th scope="row">` o cabeçalho de cada linha (a origem), o que faz o leitor de tela anunciar "Mantiqueira, 250 g: R$ 38,00" ao navegar pelas células. A classe `num` alinha os preços à direita, e `tabular-nums` faz todos os algarismos terem a mesma largura, então as casas decimais se alinham em coluna. Como a tabela tem largura mínima de 30rem, num celular ela ficaria cortada: o `<section>` em volta com `overflow-x: auto` faz a tabela rolar horizontalmente dentro da própria caixa, sem criar rolagem na página inteira, e o `tabindex="0"` permite que quem navega por teclado role essa caixa com as setas. O cardápio de bebidas e doces, por outro lado, não é uma tabela: cada item é um cartão independente com nome, descrição e preço, que o visitante lê um de cada vez, e não compara.
**Contraexemplo:** Sites antigos que ainda usam `<table>` aninhadas para posicionar logotipo, menu e conteúdo lado a lado sofrem para se adaptar a telas menores — a tabela não "quebra linha" de forma fluida como um layout Flexbox ou Grid faria, exigindo scroll horizontal incômodo em mobile.

**Erro comum:** Usar `<div>` estilizado como se fosse tabela para dados genuinamente tabulares (evitando `<table>` por achar a tag "antiquada") — isso remove a semântica que leitores de tela e ferramentas de acessibilidade dependem para interpretar dados em grade corretamente.

**Exercício de fixação:** Pegue um conjunto de dados reais (por exemplo, uma tabela de preços ou horários) e marque corretamente com `<table>`, `<thead>`, `<tbody>`, `<th scope="col">` e `<caption>`. Marco do projeto: acrescente a `meu-site` uma tabela de dados reais do seu negócio (preços, planos ou horários), com `<caption>`, `<thead>`, `<th scope>` e uma classe para alinhar números. Estreite a janela a 375px e confirme que a tabela rola dentro da caixa, sem criar rolagem horizontal na página.
**Para ir além:** Consulte o guia de acessibilidade de tabelas do WebAIM, que detalha padrões para tabelas complexas com múltiplos níveis de cabeçalho.

---

## 2.6 SEO on-page e HTML acessível (aria, alt, landmarks) *(aula avançada)*

**Objetivo:** Usar a estrutura semântica do HTML como base tanto de SEO quanto de acessibilidade — porque, na maioria dos casos, é a mesma estrutura que serve às duas coisas.

**Conceito central:** SEO on-page (dentro da própria página, em oposição a fatores externos como backlinks) e acessibilidade compartilham uma base técnica comum: ambos dependem de a página comunicar claramente sua estrutura e significado através do HTML, não apenas da aparência visual. Um único `<h1>` por página, hierarquia de cabeçalhos sem pular níveis (de `<h2>` direto para `<h4>`, por exemplo, sem `<h3>` no meio), `<title>` e meta description descritivos, URLs legíveis (`/produtos/tenis-corrida` em vez de `/p?id=8827`) — tudo isso ajuda tanto buscadores a entender do que a página trata quanto leitores de tela a navegar de forma lógica. Landmarks ARIA (`role="navigation"`, `role="main"`, ou simplesmente o uso correto de `<nav>`, `<main>`, que já carregam esses papéis implicitamente) permitem que usuários de leitor de tela pulem diretamente para a seção que precisam, em vez de ouvir a página inteira do topo.

**Aprofundamento tático:** ARIA deve ser usado como último recurso, não como primeira escolha — a regra de ouro da acessibilidade web é "no ARIA is better than bad ARIA": se existe uma tag HTML semântica nativa que já carrega o papel necessário (como `<nav>` em vez de `<div role="navigation">`), use a tag nativa. Reserve atributos ARIA (`aria-label`, `aria-expanded`, `aria-hidden`) para casos onde o HTML puro não é suficiente — como um menu que abre/fecha, onde `aria-expanded="true/false"` comunica o estado atual ao leitor de tela.

**Exemplo prático:** A mesma estrutura que ajuda o Google ajuda quem usa leitor de tela. Na Casa Brasa, o `<head>` da página inicial carrega, além do título e da descrição, as etiquetas que controlam como o link aparece quando é compartilhado:
```html
<!-- index.html -->
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Casa Brasa">
<meta property="og:title" content="Casa Brasa | Cafeteria e torrefação artesanal">
<meta property="og:description" content="Café de torra própria, espresso e coado na hora.">
<meta property="og:url" content="https://casabrasa.example/">
<meta property="og:image" content="https://casabrasa.example/img/hero-1600.jpg">
```
O esqueleto de títulos da página inicial, que você pode conferir com uma extensão como o HeadingsMap, é este:
```
h1  Café de torra própria, feito na hora para você.
  h2  Por que a Casa Brasa
    h3  Torra própria · Origem conhecida · Feito na hora
  h2  Os queridinhos da casa
    h3  Espresso da Casa · Cold brew · Bolo de fubá com goiabada
  h2  Venha tomar um café
```
E os poucos atributos ARIA do site, todos nos pontos em que o HTML puro não basta:
```html
<!-- index.html -->
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal">Menu</button>
<nav class="nav" id="menu-principal" aria-label="Principal" data-aberto="false">
```
As etiquetas `og:` (Open Graph) definem título, descrição e imagem do cartão que WhatsApp, LinkedIn e outras redes mostram ao colar o endereço: sem elas, cada rede adivinha. O esqueleto de títulos mostra a regra: um `<h1>`, `<h2>` para as seções e `<h3>` para os itens, sem pular níveis, o que serve ao buscador (entende a estrutura) e ao leitor de tela (lista os títulos para a pessoa pular de seção em seção). Já o ARIA aparece pouco, de propósito: o `<nav>`, o `<main>`, o `<button>` e o `<label>` já carregam seus papéis nativamente, e só o botão de menu precisa de `aria-expanded` (aberto ou fechado) e `aria-controls` (qual elemento ele controla), informações que o HTML sozinho não expressa. A regra de ouro é essa: sem ARIA é melhor do que ARIA mal aplicado.
**Contraexemplo:** Sites otimizados apenas para SEO técnico (título, meta description, palavras-chave) mas com HTML não semântico e sem nenhum atributo ARIA aparecem bem no Google, mas são praticamente inutilizáveis por usuários de leitor de tela — SEO e acessibilidade não são a mesma coisa, mas compartilham fundação, e ignorar uma enquanto se otimiza a outra deixa metade do trabalho pela metade.

**Erro comum:** Adicionar `aria-label` em excesso, em elementos que já têm texto visível claro — ARIA mal aplicado pode piorar a experiência de leitor de tela, sobrepondo ou contradizendo informação que já estava correta no HTML nativo.

**Exercício de fixação:** Audite uma página sua com a ferramenta Lighthouse do Chrome DevTools (aba Accessibility e aba SEO) e corrija os três problemas de maior prioridade apontados em cada categoria. Marco do projeto: complete o `<head>` de cada página de `meu-site` com as etiquetas `og:title`, `og:description`, `og:url` e `og:image` e confira o esqueleto de títulos (um `<h1>`, sem pular níveis). Rode o Lighthouse (abas Accessibility e SEO) e corrija os três principais problemas de cada categoria.
**Para ir além:** Consulte o guia "Using ARIA" do W3C, especialmente a seção de regras de uso, e o checklist de SEO on-page do Google Search Central.

---

# Módulo 3 — CSS: layout e estilo

## 3.1 Seletores, especificidade e cascata

**Objetivo:** Entender por que uma regra CSS "não está funcionando" — quase sempre é uma questão de especificidade, não de sintaxe errada.

**Conceito central:** CSS significa Cascading Style Sheets — a palavra "cascata" descreve exatamente o mecanismo que determina qual regra vence quando duas ou mais regras tentam estilizar o mesmo elemento. Essa decisão é feita por especificidade, um sistema de pontuação: seletores de ID (`#header`) pesam mais que seletores de classe (`.header`), que pesam mais que seletores de tag (`header`). Regras `!important` sobrepõem qualquer especificidade normal (e por isso devem ser evitadas na maioria dos casos — usá-las em excesso torna o CSS imprevisível e difícil de sobrescrever depois). Quando duas regras têm a mesma especificidade, a que aparece por último no código vence — daí "cascata". Entender essa hierarquia resolve o problema mais comum de iniciantes: escrever uma regra CSS correta que simplesmente não aparece, porque outra regra mais específica (às vezes vinda de um framework CSS ou de um reset) está vencendo silenciosamente.

**Aprofundamento tático:** Ao debugar um estilo que "não aplica", abra as ferramentas de desenvolvedor, selecione o elemento e olhe o painel de estilos aplicados: o navegador mostra todas as regras que competem pelo elemento, com as vencedoras em destaque e as perdedoras riscadas — isso elimina 90% do tempo gasto adivinhando o motivo. Como prática geral, prefira seletores de classe (`.card`) a seletores de ID ou tag para estilização, reservando ID para casos únicos de página (como âncoras de navegação) e evitando `!important` como primeira solução.

**Exemplo prático:**
O menu da Casa Brasa tem um caso real de especificidade. No celular, o JavaScript recolhe o menu; no desktop, ele precisa voltar a aparecer. Estas são as três regras envolvidas, no `css/style.css`:
```css
/* css/style.css */
.js .nav {
  display: none;
  position: absolute;
  ...
}

.js .nav[data-aberto="true"] {
  display: block;
}

@media (min-width: 48em) {
  ...
  .nav,
  .js .nav {
    display: block;
    position: static;
  ...
```
E a conta de especificidade (ID, classe, tag) que explica a ordem:
```
Seletor                          Pontuação   Quem vence
.nav                             (0,1,0)     perde para .js .nav
.js .nav                         (0,2,0)     vence .nav, mesmo vindo antes
.js .nav[data-aberto="true"]     (0,3,0)     vence .js .nav (o atributo conta como uma classe)
```
`.js .nav` (duas classes) pesa mais que `.nav` (uma) e, por isso, esconde o menu no celular. É também por isso que o bloco do desktop repete `.js .nav` ao lado de `.nav`: se ele declarasse só `.nav { display: block }`, perderia para `.js .nav { display: none }` mesmo aparecendo mais tarde no arquivo, porque a especificidade vem antes da ordem. O seletor com `[data-aberto="true"]` ganha dos dois e é o que reabre o menu quando o botão é clicado. O resto do arquivo evita o problema na origem: todo estilo usa uma única classe (`.card`, `.btn`, `.campo`) e nomes no formato bloco, elemento e modificador (`.card__meta`, `.btn--primario`, `.campo__erro`), o que mantém a especificidade baixa e uniforme. Não há seletores de ID para estilizar e há um único `!important`, deliberado, no bloco de movimento reduzido:
```css
/* css/style.css */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
```
Esse é um dos poucos usos legítimos de `!important`: uma preferência de acessibilidade da pessoa precisa vencer qualquer animação declarada no resto do CSS. Quando uma regra "não pega", abra o DevTools, selecione o elemento e olhe o painel Styles: as regras derrotadas aparecem riscadas, e a vencedora, acima delas, mostra por que ganhou.
**Contraexemplo:** Projetos com CSS acumulado ao longo do tempo, cheios de `!important` espalhados para "forçar" estilos a funcionarem, acabam numa situação onde novas mudanças exigem `!important` sobre `!important`, tornando o arquivo praticamente impossível de prever ou manter sem testar cada mudança diretamente no navegador.

**Erro comum:** Usar `!important` como primeira solução para um estilo que "não funciona", em vez de investigar qual regra está realmente vencendo e por quê — isso mascara o sintoma sem resolver a causa, e acumula dívida técnica.

**Exercício de fixação:** Escreva três regras CSS conflitantes (uma por tag, uma por classe, uma por ID) para a mesma propriedade no mesmo elemento, preveja qual vai vencer antes de testar, e confira no navegador se sua previsão estava certa. Marco do projeto: organize o CSS de `meu-site` em seções comentadas (base, layout, componentes, responsivo) e nomeie as classes no padrão bloco__elemento--modificador. Confira que nenhum estilo usa seletor de ID ou `!important` (exceto, se quiser, o bloco de movimento reduzido da aula 3.6).
**Para ir além:** Pesquise a "calculadora de especificidade CSS" (specificity calculator) — ferramentas online que mostram visualmente a pontuação de qualquer seletor.

---

## 3.2 Flexbox na prática

**Objetivo:** Usar Flexbox para resolver o problema mais comum de layout: alinhar e distribuir elementos em uma linha ou coluna.

**Conceito central:** Flexbox (Flexible Box Layout) é um sistema de layout unidimensional — ele organiza elementos em uma única direção por vez, linha (`row`) ou coluna (`column`). O container que recebe `display: flex` se torna o "pai flex", e seus filhos diretos se tornam "itens flex", que passam a se comportar de forma coordenada em vez de empilhados isoladamente. As duas propriedades mais usadas no dia a dia são `justify-content` (alinhamento no eixo principal — geralmente horizontal) e `align-items` (alinhamento no eixo cruzado — geralmente vertical); a combinação `justify-content: center; align-items: center;` no container pai é, sozinha, a forma mais simples de centralizar qualquer elemento vertical e horizontalmente — um problema que, antes do Flexbox, exigia gambiarras conhecidas (como posicionamento absoluto combinado com transform) que boa parte dos desenvolvedores memorizava sem entender de fato.

**Aprofundamento tático:** Ao montar qualquer barra de navegação, linha de botões, ou lista de cards que precisa se distribuir horizontalmente, comece perguntando: "isso é uma sequência em uma única direção?" Se sim, Flexbox provavelmente é suficiente — reserve o CSS Grid (próxima aula) para layouts que exigem controle simultâneo de linhas E colunas. `flex-wrap: wrap` permite que os itens "quebrem linha" automaticamente quando não cabem mais na largura disponível, tornando o layout responsivo sem media queries adicionais em muitos casos.

**Exemplo prático:**
A Casa Brasa usa Flexbox onde os itens fluem em uma direção só: o cabeçalho, a linha nome e preço de cada card, os botões do topo e o menu.
```css
/* css/style.css */
.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--espaco-4);
  min-height: 4rem;
}

.card__meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--espaco-3);
}

.hero__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-3);
  margin-top: var(--espaco-5);
}
```
E o menu muda de direção conforme a tela, apenas trocando uma propriedade:
```css
/* css/style.css */
.nav ul {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-1);
}

@media (min-width: 48em) {
  .nav ul {
    flex-direction: row;
    gap: var(--espaco-2);
  }
```
No cabeçalho, o container é flex e `justify-content: space-between` empurra o logo para a esquerda e o menu para a direita, com `align-items: center` alinhando os dois na vertical. Nos cards, o nome (à esquerda) e o preço (à direita) usam `align-items: baseline`, que alinha pela linha de base do texto, e não pelo centro da caixa: quando o nome quebra em duas linhas, o preço continua alinhado com a primeira. Em `.hero__acoes`, o `flex-wrap: wrap` deixa os dois botões lado a lado enquanto couberem e os empilha quando faltar espaço, sem media query. O `gap` cria o espaço entre os itens sem precisar de margem em cada um (e sem a margem sobrando no último). O menu mostra o conceito de eixo principal: com `flex-direction: column` os itens se empilham (celular), e com `row` ficam em linha (desktop); as propriedades `justify-content` e `align-items` passam a se referir ao eixo novo automaticamente.
**Contraexemplo:** Layouts feitos com `float` (técnica pré-Flexbox, ainda encontrada em código legado) exigem "clearfix" — hacks de CSS para evitar que o container pai "colapse" e perca a altura — um sintoma de estar usando a ferramenta errada para o problema, resolvido de forma muito mais simples com Flexbox.

**Erro comum:** Aplicar `display: flex` no elemento errado — a propriedade transforma o comportamento dos filhos diretos de quem a recebe, não do próprio elemento; um erro comum é aplicar em um elemento que já é filho de outro flex container, esperando efeito no avô, não no pai.

**Exercício de fixação:** Construa uma barra de navegação com logotipo à esquerda e três links à direita, usando `display: flex` e `justify-content: space-between`, sem usar `float` ou posicionamento absoluto. Marco do projeto: faça o cabeçalho de `meu-site` com Flexbox (logo à esquerda, menu à direita, tudo alinhado ao centro) e a linha nome e preço dos itens com `align-items: baseline`. Teste com um nome de item muito longo e veja o preço permanecer alinhado à primeira linha.
**Para ir além:** Explore o "Flexbox Froggy" (flexboxfroggy.com), jogo gratuito que ensina Flexbox de forma interativa, resolvendo puzzles visuais.

---

## 3.3 CSS Grid na prática

**Objetivo:** Usar CSS Grid para layouts bidimensionais — quando é preciso controlar linhas e colunas ao mesmo tempo.

**Conceito central:** Enquanto Flexbox organiza elementos em uma única direção, CSS Grid é um sistema bidimensional: ele permite definir explicitamente uma grade de linhas e colunas, e posicionar elementos dentro dela com precisão. `display: grid` no container pai, combinado com `grid-template-columns`, define quantas colunas existem e qual a largura de cada uma — a unidade `fr` (fraction) é especialmente útil, porque distribui o espaço disponível proporcionalmente (`grid-template-columns: 1fr 1fr 1fr` cria três colunas de largura exatamente igual, ajustando-se automaticamente ao espaço total). A propriedade `gap` (compartilhada com Flexbox) define o espaçamento entre células, sem precisar de margin manual em cada item. Grid é a ferramenta certa para layouts de página inteira (cabeçalho, menu lateral, conteúdo, rodapé) e para grids de produto ou galeria de imagens, onde tanto linhas quanto colunas precisam ser controladas de forma coordenada.

**Aprofundamento tático:** Ao decidir entre Flexbox e Grid, use a regra prática: se o layout é uma lista que "flui" em uma direção (mesmo que quebre linha), Flexbox; se o layout é uma grade estruturada onde você precisa alinhar itens tanto na horizontal quanto na vertical simultaneamente (como um dashboard ou uma grade de fotos), Grid. Em muitos projetos reais, os dois são usados juntos: Grid para a estrutura macro da página, Flexbox para organizar o conteúdo dentro de cada célula do Grid.

**Exemplo prático:**
As galerias de cards da Casa Brasa (benefícios, destaques e o cardápio inteiro) usam a mesma regra de Grid, que se adapta sozinha à largura da tela:
```css
/* css/style.css */
.grid {
  display: grid;
  gap: var(--espaco-5);
}

.grid--cards {
  /* quantas colunas de pelo menos 16rem couberem; sem media query */
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
}
```
Para os blocos de duas colunas das páginas "Sobre" e "Contato", o Grid entra só a partir do desktop, com proporções fixas:
```css
/* css/style.css */
@media (min-width: 64em) {
  .duas-colunas {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--espaco-7);
    align-items: start;
  }

  .contato-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: var(--espaco-7);
    align-items: start;
  }
}
```
Em `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`, cada coluna tem no mínimo 16rem e no máximo uma fração igual do espaço restante (`1fr`); o navegador conta quantas cabem e distribui o resto. Resultado: uma coluna no celular, duas num tablet, três ou quatro num monitor, tudo com uma declaração. O `auto-fit` ainda faz as colunas vazias desaparecerem, então três cards ocupam a largura toda em vez de deixar um buraco, e o `min(100%, 16rem)` impede que a coluna passe da largura da tela em aparelhos muito estreitos. Nas páginas de duas colunas, `1fr 1fr` divide o espaço em partes iguais, e `2fr 1fr` dá ao formulário o dobro da largura da barra lateral. Repare na divisão de trabalho: Grid cuida da estrutura de colunas da página e da galeria (duas dimensões), e Flexbox, da aula anterior, cuida do alinhamento dentro de cada card e do cabeçalho (uma dimensão).
**Contraexemplo:** Tentar construir uma grade de produtos com Flexbox puro, sem Grid, geralmente exige calcular manualmente a largura de cada item em porcentagem e lidar com espaçamentos que não "fecham" perfeitamente — um problema que o Grid resolve nativamente com `grid-template-columns`.

**Erro comum:** Usar `grid-template-columns: 300px 300px 300px` com valores fixos em pixels, em vez de `1fr 1fr 1fr` ou `minmax()`, o que quebra o layout em telas menores que a soma das larguras fixas, exigindo media queries que poderiam ser evitadas com unidades flexíveis.

**Exercício de fixação:** Construa uma grade de seis cards de produto (imagem, nome, preço) que se organiza em três colunas em desktop, usando `display: grid` e `grid-template-columns: repeat(3, 1fr)`, com `gap` para o espaçamento. Marco do projeto: faça a galeria de cards de `meu-site` com `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` e conte, redimensionando a janela, quantas colunas aparecem em 375px, 768px e 1280px. Depois coloque um bloco de duas colunas (texto e imagem) que só vira grade a partir de 64em.
**Para ir além:** Explore o "CSS Grid Garden" (cssgridgarden.com), jogo interativo equivalente ao Flexbox Froggy, mas para Grid, e o Grid Generator do CSS-Tricks.

---

## 3.4 Responsividade e media queries

**Objetivo:** Fazer um layout se adaptar corretamente a diferentes tamanhos de tela, do celular ao monitor grande.

**Conceito central:** Design responsivo é a prática de construir um único layout que se adapta ao espaço disponível, em vez de construir versões separadas para desktop e mobile. Media queries são a ferramenta central desse trabalho — blocos de CSS que só se aplicam quando uma condição sobre a tela é verdadeira, mais comumente a largura da janela (`@media (max-width: 768px) { ... }`). A abordagem recomendada pela indústria hoje é "mobile-first": escrever o CSS base pensando primeiro na tela pequena (mais restritiva, forçando priorização do essencial), e usar media queries com `min-width` para adicionar complexidade progressivamente conforme a tela cresce — em vez do caminho inverso (desktop-first, com `max-width` removendo elementos conforme a tela encolhe), que tende a produzir mobile como "sobra" mal pensada. Unidades relativas (`%`, `rem`, `vw`, `vh`) em vez de fixas (`px`) para dimensões que devem se adaptar, combinadas com `max-width: 100%` em imagens, resolvem boa parte da responsividade antes mesmo de qualquer media query.

**Aprofundamento tático:** Defina de 2 a 4 breakpoints (pontos de quebra) fixos para o projeto inteiro — por exemplo, mobile (até 480px), tablet (481-768px), desktop (769px+) — e use exclusivamente esses valores em todas as media queries do projeto, nunca valores arbitrários decididos tela a tela, o que gera inconsistência visual entre páginas diferentes do mesmo site.

**Exemplo prático:**
O `css/style.css` da Casa Brasa é escrito mobile-first: tudo que está fora das media queries vale para o celular, e os dois blocos de `min-width` só acrescentam.
```css
/* css/style.css */
@media (min-width: 48em) {
  .menu-toggle,
  .js .menu-toggle {
    display: none;
  }

  .nav ul {
    flex-direction: row;
    gap: var(--espaco-2);
  }

  .footer__grid {
    grid-template-columns: 2fr 1fr 1fr;
  }
}

@media (min-width: 64em) {
  .hero__grid {
    grid-template-columns: 1fr 1fr;
  }
```
O que muda em cada largura, na prática:
```
Largura   Cabeçalho        Topo da página                Cardápio     Rodapé
375px     botão "Menu"     texto e imagem empilhados     1 coluna     1 coluna
768px     menu em linha    texto e imagem empilhados     2 colunas    3 colunas
1024px    menu em linha    texto e imagem lado a lado    3 colunas    3 colunas
1440px    menu em linha    texto e imagem lado a lado    4 colunas    3 colunas
```
(Valores medidos no DevTools. Repare que as colunas do cardápio mudam em quatro larguras, mas só existem duas media queries: o `auto-fit` das galerias cuida do resto sozinho.)
As larguras de ponto de quebra estão em `em` (48em e 64em, que valem 768px e 1024px quando a fonte do navegador é a padrão) e não em `px`: assim o layout também reage a quem aumentou o tamanho da fonte, que precisa de mais espaço para o mesmo conteúdo. Os pontos foram escolhidos pelo conteúdo (onde o menu em linha passa a caber, onde texto e imagem cabem lado a lado) e não por modelos de aparelho. Antes de recorrer a uma media query, o site já resolve boa parte da responsividade com as técnicas de aulas anteriores: `width: min(100% - 2rem, 72rem)` no container, `clamp()` nos títulos e `auto-fit` nas galerias. Só sobram duas media queries. Para testar, use a barra de dispositivos do DevTools (Ctrl+Shift+M), arraste a largura de 320px até 1440px e observe os pontos em que algo quebra; depois confirme em um celular de verdade.
**Contraexemplo:** Sites construídos desktop-first, onde o layout completo (com sidebar, múltiplas colunas, menu horizontal extenso) é escondido em partes via `display: none` conforme a tela encolhe, frequentemente carregam recursos desnecessários em mobile (imagens grandes, scripts de funcionalidades escondidas) mesmo quando o elemento não é visível — desperdiçando dados e velocidade de carregamento no dispositivo onde isso mais importa.

**Erro comum:** Testar responsividade apenas redimensionando a janela do navegador desktop, sem nunca testar em um dispositivo real ou no modo de emulação de dispositivo do DevTools — a experiência real de toque, zoom e teclado virtual é diferente da simulação por redimensionamento de janela.

**Exercício de fixação:** Pegue um layout de três colunas já pronto e reescreva-o mobile-first: comece definindo o CSS para uma coluna, depois adicione uma media query `min-width` que expande para três colunas a partir de 768px. Marco do projeto: reescreva o CSS de `meu-site` em mobile-first, com no máximo dois blocos `@media (min-width: ...)` em `em`. Arraste a janela de 320px a 1440px e anote em que larguras o layout muda; se alguma mudança acontece "fora" dos seus dois pontos, reveja a técnica fluida (`clamp`, `auto-fit`, `min()`).
**Para ir além:** Pesquise sobre "container queries" (`@container`), tecnologia mais recente que permite estilizar um elemento com base no tamanho do seu contêiner pai, não apenas da tela inteira — útil para componentes verdadeiramente reutilizáveis.

---

## 3.5 Variáveis CSS e design tokens

**Objetivo:** Centralizar valores repetidos (cores, espaçamentos, fontes) em variáveis, para que uma mudança em um lugar se propague pelo projeto inteiro.

**Conceito central:** CSS Custom Properties (popularmente chamadas de "variáveis CSS") permitem definir um valor uma única vez e reutilizá-lo em qualquer lugar do projeto, com a sintaxe `--nome-da-variavel: valor;` na definição e `var(--nome-da-variavel)` no uso. Definidas geralmente no seletor `:root` (que representa o elemento raiz do documento, tornando a variável acessível globalmente), elas resolvem um problema real de manutenção: sem variáveis, mudar a cor principal de uma marca exige encontrar e substituir manualmente o mesmo código hexadecimal em dezenas de arquivos; com variáveis, muda-se um único valor e o efeito se propaga automaticamente por todo o CSS que referencia aquela variável. Esse conceito se conecta diretamente a "design tokens" — a prática, mais ampla que CSS puro, de nomear valores de design (cores, espaçamentos, tamanhos de fonte, sombras) de forma sistemática e compartilhada entre design (Figma) e código, garantindo que "azul primário" signifique exatamente o mesmo hexadecimal nas duas pontas.

**Aprofundamento tático:** Ao iniciar qualquer projeto, defina no `:root` um conjunto mínimo de variáveis antes de escrever qualquer outro CSS: cores principais (`--cor-primaria`, `--cor-texto`, `--cor-fundo`), espaçamentos em escala (`--espaco-sm`, `--espaco-md`, `--espaco-lg`) e talvez raio de borda (`--raio-padrao`). Nomeie por função ("--cor-primaria"), não por valor literal ("--azul") — isso permite trocar a cor real sem que o nome da variável fique enganoso.

**Exemplo prático:**
Na Casa Brasa nenhum valor de design aparece solto no CSS: cores, espaços, tamanhos, raios e sombras são variáveis definidas em `css/tokens.css`.
```css
/* css/tokens.css */
:root {
  --cor-primaria: #8A3B12;
  --cor-primaria-hover: #6E2D0B;
  --cor-sobre-primaria: #FFFFFF;
  --espaco-1: 0.25rem;
  --espaco-2: 0.5rem;
  --espaco-3: 0.75rem;
  --espaco-4: 1rem;
  --espaco-5: 1.5rem;
  --raio-md: 0.75rem;
  --sombra-card: 0 1px 2px rgb(0 0 0 / 0.08), 0 8px 24px rgb(0 0 0 / 0.06);
}
```
E o componente de botão só consome esses nomes:
```css
/* css/style.css */
.btn--primario {
  background: var(--cor-primaria);
  color: var(--cor-sobre-primaria);
}

.btn--primario:hover {
  background: var(--cor-primaria-hover);
}
```
Os tokens têm nomes de função, e não de aparência: `--cor-primaria`, e não `--marrom`. Por isso o tema escuro (aula 1.6) só redefine os valores dentro de `@media (prefers-color-scheme: dark)`, e o site inteiro troca de tema sem tocar em uma linha de componente: o `.btn--primario` continua lendo `--cor-primaria`, que agora vale outra cor. A escala de espaços (`--espaco-1` a `--espaco-8`, de 0,25rem a 4,5rem) elimina medidas arbitrárias: em vez de decidir "16 ou 18px?" a cada tela, escolhe-se um degrau. O ganho aparece na manutenção: trocar a cor da marca é editar uma linha de `--cor-primaria`, e botões, links, foco, selos e o texto do menu atual mudam juntos; depois da troca, só é preciso refazer o teste de contraste (aula 1.6). Os valores de `tokens.css` têm uma única fonte, o arquivo `ferramentas/tokens.json`, que a aula 7.1 transforma em CSS por script.
**Contraexemplo:** Projetos sem variáveis, com o mesmo código hexadecimal (`#2563eb`) espalhado literalmente em dezenas de arquivos CSS diferentes, tornam uma simples mudança de cor de marca em uma tarefa arriscada — é fácil esquecer uma ocorrência, resultando em inconsistência visual sutil que só é percebida depois.

**Erro comum:** Criar variáveis demais, cedo demais, para valores que na prática nunca se repetem ou nunca mudam — o ganho de variáveis vem de reuso real, não de "por precaução"; um projeto pequeno com poucas variáveis bem escolhidas é mais fácil de manter que um com cinquenta variáveis pouco usadas.

**Exercício de fixação:** Pegue um arquivo CSS seu com cores e espaçamentos "hardcoded" (valores literais repetidos) e refatore-o para usar variáveis CSS centralizadas no `:root`. Marco do projeto: crie o `css/tokens.css` de `meu-site` com cores (com nomes de função), uma escala de espaços de 6 a 8 degraus, tamanhos de texto, raio e sombra, e substitua todos os valores soltos do `style.css` por `var(--...)`. Troque o valor de `--cor-primaria` e verifique quantos elementos mudam sem nenhuma outra edição.
**Para ir além:** Pesquise sobre "design tokens" no contexto de design systems (Módulo 4) e como ferramentas como o plugin "Tokens Studio" no Figma sincronizam tokens entre design e código.

---

## 3.6 Animações e microinterações com CSS *(aula avançada)*

**Objetivo:** Usar animação com propósito — para dar feedback e guiar atenção, não para decorar.

**Conceito central:** Microinterações são pequenas respostas visuais a uma ação do usuário — um botão que muda sutilmente de cor ao passar o mouse, um campo que treme levemente ao receber um erro de validação, um item que desliza suavemente para dentro da tela. Bem aplicadas, elas comunicam causalidade ("isso que eu fiz teve esse efeito") e guiam a atenção sem exigir texto adicional. CSS oferece duas ferramentas principais: `transition`, que anima suavemente a mudança entre dois estados de uma propriedade (útil para hover, foco, mudança de classe), e `@keyframes` combinado com `animation`, que define sequências de animação mais complexas e independentes de interação direta. Do ponto de vista de performance, animar `transform` e `opacity` é significativamente mais barato para o navegador do que animar propriedades como `width`, `height` ou `top/left`, porque as primeiras não forçam o navegador a recalcular o layout inteiro da página a cada frame (um processo chamado "reflow") — apenas a repintar a camada visual já posicionada.

**Aprofundamento tático:** Antes de adicionar qualquer animação, pergunte: "isso está comunicando algo útil (que uma ação teve efeito, que algo mudou de estado) ou é decoração pura?" Movimento sem propósito cansa e distrai. Prefira durações curtas (150-300ms para a maioria das microinterações) — animações longas fazem a interface parecer lenta, mesmo quando o processamento real é instantâneo. Respeite a preferência de sistema `prefers-reduced-motion`, que alguns usuários ativam por sensibilidade a movimento (incluindo motivos vestibulares/de saúde) — CSS permite desativar ou reduzir animações condicionalmente com essa media feature.

**Exemplo prático:**
As animações da Casa Brasa são poucas, curtas e respeitam a preferência de movimento reduzido. O feedback dos botões é uma transição:
```css
/* css/style.css */
.btn {
  transition: background-color 200ms ease, border-color 200ms ease, transform 200ms ease;
}

.btn:active {
  transform: translateY(1px);
}
```
A única animação de entrada é no texto do topo, e só para quem não pediu menos movimento:
```css
/* css/style.css */
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }

  .hero__texto {
    animation: subir 600ms ease both;
  }
}

@keyframes subir {
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
```
E, no fim do arquivo, a rede de segurança para quem pediu menos movimento no sistema operacional:
```css
/* css/style.css */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```
Três decisões a notar. Primeiro, só se animam `transform` e `opacity`, que o navegador resolve na placa de vídeo sem recalcular o layout da página, então a animação é suave mesmo em celulares simples. Segundo, a duração acompanha a função: 200ms para responder a um clique (rápido o bastante para parecer instantâneo) e 600ms para uma entrada que acontece uma vez só, com `both` para o texto já nascer na posição inicial e permanecer na final. Terceiro, o movimento é opcional: o bloco `no-preference` só liga o rolar suave e a entrada para quem não pediu redução, e o bloco `reduce` zera durações para quem pediu, o que importa para pessoas com distúrbios vestibulares, para quem movimento na tela provoca enjoo. Repare também no que não é animado: a imagem do topo, que é o elemento mais importante do carregamento (aula 6.1), aparece direto, sem fade.
**Contraexemplo:** Interfaces com animações de entrada em cascata (cada elemento da página "voando" de uma direção diferente ao carregar) que duram mais de um segundo são um exemplo comum de animação decorativa que ativamente atrapalha — o usuário precisa esperar o "show" terminar antes de conseguir interagir com o conteúdo que já queria ler.

**Erro comum:** Animar `width`, `height` ou propriedades de posição (`top`, `left`) em vez de `transform`, causando reflow constante do layout durante a animação — perceptível como "engasgos" (jank) em dispositivos mais fracos, mesmo quando a animação parece fluida em um computador potente de desenvolvimento.

**Exercício de fixação:** Adicione uma transição de hover a um card de produto (leve elevação com sombra e `translateY`) usando apenas `transform` e `box-shadow`, garantindo que a animação respeite `prefers-reduced-motion`. Marco do projeto: adicione a `meu-site` uma transição de 200ms nos botões e uma animação de entrada de 600ms no texto principal, ambas só com `transform` e `opacity`, e o bloco `prefers-reduced-motion: reduce`. No DevTools (Rendering, Emulate CSS media feature prefers-reduced-motion), confirme que as animações desaparecem.
**Para ir além:** Explore o site "cubic-bezier.com" para entender curvas de easing personalizadas, e pesquise sobre a propriedade `will-change` — útil, mas frequentemente usada incorretamente por otimização prematura.

---

# Módulo 4 — UI/UX e design de interface

## 4.1 Princípios de UX: usabilidade e heurísticas de Nielsen

**Objetivo:** Avaliar (e corrigir) uma interface usando um checklist consagrado, em vez de opinião estética isolada.

**Conceito central:** As "10 heurísticas de usabilidade" de Jakob Nielsen, publicadas originalmente em 1994 e ainda amplamente usadas hoje como base de avaliação de UX, descrevem princípios gerais que qualquer boa interface deve seguir — entre as mais citadas: "visibilidade do status do sistema" (o usuário sempre sabe o que está acontecendo, como um indicador de carregamento), "consistência e padrões" (elementos com a mesma função devem parecer e se comportar da mesma forma em todo o produto), "prevenção de erros" (melhor impedir um erro de acontecer do que exibir uma boa mensagem depois que ele já ocorreu) e "reconhecimento em vez de memorização" (o usuário não deveria precisar lembrar informação de uma tela para usar em outra — ela deveria estar visível quando necessária). Essas heurísticas não são regras absolutas de design visual, mas um checklist de avaliação: elas servem para testar se uma interface já desenhada tem problemas estruturais de usabilidade, independentemente de ela ser "bonita".

**Aprofundamento tático:** Ao revisar qualquer tela antes de considerá-la pronta, rode mentalmente as heurísticas mais relevantes para aquele contexto — para um formulário, foque especialmente em "prevenção de erros" (validação em tempo real) e "visibilidade do status" (o usuário sabe se o envio está processando); para uma navegação, foque em "consistência" e "controle e liberdade do usuário" (existe um jeito óbvio de "desfazer" ou voltar, sem se sentir preso em um fluxo?).

**Exemplo prático:** Uma avaliação heurística é uma auditoria com checklist: você percorre as páginas e, para cada uma das dez heurísticas, procura onde ela aparece (ou falta). Esta é a da Casa Brasa, com a evidência no código:
```
Heurística                         Onde aparece no site                          Evidência no código
1  Visibilidade do status          Cardápio avisa "11 itens em Todos";           role="status" em #status-cardapio
                                   formulário confirma o envio                   e em #status-form
2  Correspondência com o mundo     "Cardápio", "Como chegar", preço em R$ 7,00    Intl.NumberFormat('pt-BR', ...)
3  Controle e liberdade            Esc fecha menu e diálogo; "Entendi" fecha     keydown Escape; <form method="dialog">
4  Consistência e padrões          Mesmo cabeçalho, rodapé e botões nas páginas  .btn--primario, .site-header
5  Prevenção de erros              Campo de e-mail, telefone com padrão,         type="email", pattern, required
                                   assunto com opção vazia
6  Reconhecer em vez de lembrar    Rótulos sempre visíveis; migalhas             <label for>, .migalhas
7  Flexibilidade e eficiência      Preenchimento automático; filtros; skip link  autocomplete="email"
8  Estética e minimalismo          Uma ação primária por tela; sem carrossel     briefing da aula 1.1
9  Ajudar a corrigir erros         Mensagem diz o problema e a correção          MENSAGENS em js/main.js
10 Ajuda e documentação            Diálogo "Como encomendar grãos"               #dialogo-pedido
```
Duas dessas evidências, no código do `js/main.js`:
```js
// js/main.js
const MENSAGENS = {
  nome: { valueMissing: 'Conte como podemos te chamar.', tooShort: 'Use pelo menos 2 letras.' },
  email: {
    valueMissing: 'Informe um e-mail para a resposta.',
    typeMismatch: 'Esse e-mail não parece válido: confira o @ e o final (.com.br).',
  },
```
```js
// js/main.js
status.textContent = `${visiveis.length} ${visiveis.length === 1 ? 'item' : 'itens'} em "${CATEGORIAS[categoria]}".`;
```
A linha de status do cardápio é a heurística 1 aplicada: sem ela, quem usa leitor de tela clicaria em "Cafés" e não saberia se o filtro funcionou; com ela, ouve "4 itens em Cafés". As mensagens do formulário são a heurística 9: dizem o que houve ("não parece válido") e o que fazer ("confira o @ e o final"), sem código de erro. O procedimento para a sua avaliação é o mesmo: percorra cada página, anote cada falha da heurística correspondente com uma gravidade (cosmética, importante, bloqueante) e conserte primeiro as bloqueantes. Cinco pessoas testando encontram a maior parte dos problemas de usabilidade de uma página, segundo a pesquisa de Jakob Nielsen.
**Contraexemplo:** Formulários que só mostram todos os erros de validação depois que o usuário clica em "enviar" — sem feedback em tempo real enquanto preenche — violam diretamente o princípio de prevenção de erros, forçando o usuário a descobrir problemas só no fim, depois de já ter investido tempo preenchendo tudo.

**Erro comum:** Confundir "seguir uma heurística" com "copiar literalmente a interface de outro site que a segue bem" — as heurísticas são princípios a interpretar no contexto do seu produto, não um template visual a replicar sem adaptação.

**Exercício de fixação:** Escolha um app ou site que você usa e ache frustrante, e identifique explicitamente qual das 10 heurísticas de Nielsen ele está violando — escreva em uma frase o que mudaria para corrigir. Marco do projeto: faça a avaliação heurística de `meu-site` com a tabela de dez linhas, com a evidência (ou a falta dela) em cada uma e a gravidade das falhas. Corrija as bloqueantes antes de seguir.
**Para ir além:** Leia o artigo original "10 Usability Heuristics for User Interface Design" no site do Nielsen Norman Group, com exemplos visuais de cada princípio.

---

## 4.2 Hierarquia visual e grid systems

**Objetivo:** Usar uma grade (grid system) de layout para trazer ordem e alinhamento consistente a qualquer composição visual.

**Conceito central:** Um grid system é uma estrutura invisível de colunas (e às vezes linhas) que guia o posicionamento e alinhamento de elementos em uma página — o padrão mais comum na web é a grade de 12 colunas, porque 12 é divisível por 2, 3, 4 e 6, permitindo combinações flexíveis de largura (uma seção pode ocupar 6 de 12 colunas — metade — ou 4 de 12 — um terço, e assim por diante) sem quebrar o alinhamento geral. Grids trazem dois benefícios simultâneos: consistência (elementos alinhados entre si parecem parte de um mesmo sistema, mesmo em páginas diferentes) e velocidade de decisão (em vez de decidir a posição exata de cada elemento do zero, você decide "isso ocupa 4 colunas" e o alinhamento acontece automaticamente). Margens e "gutters" (o espaço entre colunas) consistentes em todo o site reforçam essa sensação de coesão, mesmo quando o conteúdo de cada página é completamente diferente.

**Aprofundamento tático:** Ao iniciar o design de uma nova página, defina a grade (número de colunas, largura máxima do conteúdo, gutter) antes de posicionar qualquer elemento — isso evita a tentação de alinhar "no olho", que produz inconsistências sutis, mas perceptíveis, entre seções diferentes da mesma página.

**Exemplo prático:** A hierarquia do topo da Casa Brasa se constrói com quatro variáveis ao mesmo tempo (tamanho, peso, cor e espaço), e o ritmo de espaçamento vem de uma escala:
```css
/* css/style.css */
.eyebrow {
  margin-bottom: var(--espaco-2);
  color: var(--cor-primaria);
  font-size: var(--texto-sm);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.section {
  padding-block: var(--espaco-8);
}

.stack > * + * {
  margin-top: var(--espaco-4); /* espaçamento vertical entre irmãos, sem margem em cada item */
}
```
A leitura do topo da página inicial acontece em quatro níveis, sem ler uma palavra: a linha pequena em maiúsculas e cor da marca ("cafeteria e torrefação artesanal", nível 4, contexto), o título grande em fonte com serifa (nível 1, a promessa), o parágrafo de apoio (nível 3) e os dois botões, o primeiro preenchido e o segundo só com contorno (nível 2, a ação, com uma única ação primária). A distância entre as coisas também comunica, e cresce a cada nível: 0,5rem entre o título e o texto de um card, 1,5rem de respiro interno e entre um card e outro, e 4,5rem em cima e embaixo de cada seção. Isso agrupa por proximidade (o que está perto pertence junto) e dá fôlego entre os assuntos. Todos os espaços são degraus da escala (`--espaco-1` a `--espaco-8`) e a classe `.stack` aplica o espaço vertical entre irmãos de uma vez só, sem margem em cada elemento. Quanto à grade, o site não precisa de 12 colunas: o `.container` fixa a margem esquerda comum a tudo, o `auto-fit` divide as galerias e `2fr 1fr` define o formulário e a lateral, e o resultado é que todos os blocos se alinham à mesma borda. Para auditar a hierarquia da sua página, aplique o teste de apertar os olhos: se, borrando a tela, ainda dá para ver a ordem de leitura, ela funciona.
**Contraexemplo:** Páginas construídas sem grade formal frequentemente têm seções com larguras de conteúdo ligeiramente diferentes entre si (720px aqui, 740px ali) — imperceptível isoladamente, mas perceptível como "desalinhamento" ao rolar a página inteira, mesmo que o usuário não consiga articular exatamente o motivo do desconforto visual.

**Erro comum:** Aplicar a mesma grade de 12 colunas rigidamente em desktop e mobile, sem adaptar — em telas estreitas, uma grade de 12 colunas geralmente colapsa para 4 ou até 1 coluna efetiva, e insistir na estrutura original produz colunas absurdamente estreitas.

**Exercício de fixação:** Pegue uma página com múltiplas seções de larguras "no olho" e realinhe todo o conteúdo usando uma grade explícita de 12 colunas com CSS Grid, documentando quantas colunas cada seção ocupa. Marco do projeto: refaça o topo de `meu-site` com quatro níveis (linha de contexto, título, apoio, ação), uma única ação primária, e aplique a escala de espaços entre blocos. Aperte os olhos (ou aplique blur no DevTools) e confira se a ordem de leitura sobrevive.
**Para ir além:** Explore o "8-point grid system", convenção de espaçamento (não confundir com grade de colunas) onde todos os valores de espaçamento são múltiplos de 8px, amplamente adotada em design systems de produtos digitais.

---

## 4.3 Wireframes e prototipagem (Figma)

**Objetivo:** Usar wireframes de baixa fidelidade para validar estrutura e fluxo antes de investir tempo em estética.

**Conceito central:** Wireframe é uma representação esquemática de uma tela — caixas, linhas e texto placeholder no lugar de conteúdo real, sem cor, sem tipografia refinada, sem imagens finais — usada para validar estrutura, hierarquia e fluxo de navegação antes de qualquer investimento em design visual detalhado. A lógica por trás disso é económica: é muito mais barato descobrir, em um wireframe, que a ordem de informação de um checkout está confusa do que descobrir o mesmo problema depois que uma tela final, polida, já foi construída e mostrada a stakeholders — mudanças estruturais em fidelidade baixa custam minutos; a mesma mudança em fidelidade alta pode custar dias de retrabalho, e frequentemente gera resistência ("já está pronto, deixa assim") mesmo quando o problema é real. Figma se tornou a ferramenta padrão da indústria para esse trabalho por combinar wireframing, design visual de alta fidelidade e prototipagem interativa (conectar telas com transições clicáveis, simulando o fluxo real do produto) em uma única ferramenta colaborativa baseada em navegador.

**Aprofundamento tático:** Ao começar um projeto novo, resista ao impulso de abrir o Figma direto em alta fidelidade (cores finais, fontes decididas) — comece com wireframes literalmente em escala de cinza, usando apenas retângulos e texto placeholder, e valide a estrutura com quem vai usar ou aprovar o produto antes de investir em qualquer decisão visual. Só avance para fidelidade média (tipografia real, mas cores ainda neutras) depois que a estrutura estiver validada, e só para fidelidade alta depois disso.

**Exemplo prático:** O wireframe da página inicial da Casa Brasa foi desenhado em baixa fidelidade, em duas larguras, antes de qualquer cor ou fonte:
```
Mobile (375)                        Desktop (1440)
+------------------------+          +---------------------------------------------+
| logo              Menu |          | logo                Início Cardápio ...     |
+------------------------+          +---------------------------------------------+
| CAFETERIA E TORREFAÇÃO |          | CAFETERIA...             +---------------+  |
| Café de torra própria, |          | Café de torra própria,   |               |  |
| feito na hora          |          | feito na hora            |    imagem     |  |
| [ Ver cardápio ]       |          | [Ver cardápio][Chegar]   |               |  |
| [ Como chegar  ]       |          |                          +---------------+  |
| +--------------------+ |          +---------------------------------------------+
| |       imagem       | |          | POR QUE A CASA BRASA                        |
| +--------------------+ |          | [ card ]      [ card ]      [ card ]        |
| POR QUE A CASA BRASA   |          +---------------------------------------------+
| [ card ]               |          | OS QUERIDINHOS DA CASA                      |
| [ card ]               |          | [ card ]      [ card ]      [ card ]        |
| [ card ]               |          +---------------------------------------------+
| ...                    |          | VENHA TOMAR UM CAFÉ     endereço / horário  |
+------------------------+          +---------------------------------------------+
```
Cada caixa do wireframe virou um bloco do HTML e uma classe do CSS, com os mesmos nomes que você usaria no Figma:
```
Caixa do wireframe        Elemento no código
logo + menu               .site-header (aula 2.1)
texto do topo             .hero__texto
imagem do topo            .hero__imagem (picture, aula 2.3)
fileira de cards          .grid.grid--cards (aula 3.3)
endereço e horário        .duas-colunas com .info-lista
```
O wireframe responde a perguntas que o visual esconderia: a ordem do conteúdo no celular (texto antes da imagem, porque a ação vem primeiro), onde ficam os dois botões e o que sai ou entra no desktop. Para fazer o mesmo no Figma: crie dois frames (375×812 e 1440×900), desenhe só com retângulos cinza e texto (sem cor de marca nem imagem), use Auto Layout nos grupos para que o espaçamento seja o mesmo que o CSS terá, transforme o card em Component (assim, mudar um muda todos) e ligue os frames com Prototype para simular o fluxo "início, cardápio, contato". Teste o clicável com pelo menos cinco pessoas antes de escrever código: corrigir um retângulo é muito mais barato do que corrigir uma página.
**Contraexemplo:** Times que pulam direto para alta fidelidade descobrem problemas estruturais (uma etapa desnecessária no checkout, um campo confuso) só depois de o design "bonito" já estar pronto e aprovado por várias pessoas — nesse ponto, sugerir uma mudança estrutural encontra resistência política, mesmo quando os dados de usabilidade mostram claramente que é necessária.

**Erro comum:** Tratar wireframe como uma etapa burocrática obrigatória a ser feita rápido e mal, em vez de usá-lo de fato para pensar e testar estrutura — um wireframe feito sem cuidado real não cumpre sua função e só adiciona uma etapa sem benefício.

**Exercício de fixação:** Desenhe, em wireframe (papel ou Figma, sem cor nem fonte especial), o fluxo completo de cadastro de um usuário em três telas, e peça para alguém "navegar" pelas telas descrevendo em voz alta o que espera que aconteça em cada clique. Marco do projeto: desenhe o wireframe da página inicial de `meu-site` em mobile e desktop (papel ou Figma), liste qual classe cada caixa vai virar e mostre o wireframe a cinco pessoas, pedindo que apontem onde clicariam para realizar a ação principal.
**Para ir além:** Explore os recursos de prototipagem interativa do Figma (conectar frames com transições) e pesquise sobre "Crazy Eights", técnica rápida de esboço de wireframes em grupo usada em sprints de design.

---

## 4.4 Design system: componentes reutilizáveis

**Objetivo:** Construir uma biblioteca de componentes reutilizáveis em vez de redesenhar o mesmo botão de formas ligeiramente diferentes em cada tela.

**Conceito central:** Um design system é uma coleção documentada de componentes reutilizáveis (botões, campos de formulário, cards, modais) junto com as regras de quando e como usar cada um — o objetivo é que qualquer pessoa da equipe, ao precisar de um botão, use o componente já existente em vez de criar um novo do zero, garantindo consistência visual e economia de tempo simultaneamente. Em ferramentas como Figma, isso é implementado através de "componentes" e "variantes" — um componente de botão pode ter variantes para estado primário, secundário, desabilitado, com ícone, sem ícone — todas derivadas de uma única fonte, de forma que uma mudança no componente principal (por exemplo, arredondar mais as bordas) se propaga automaticamente para todos os lugares onde aquele botão é usado, exatamente como as variáveis CSS do Módulo 3 se propagam no código. O paralelo entre design tokens (cor, espaçamento, tipografia definidos uma vez) e componentes (combinações desses tokens em padrões reutilizáveis) forma a base de qualquer design system maduro.

**Aprofundamento tático:** Ao identificar que o mesmo elemento visual (um card de produto, por exemplo) está sendo desenhado do zero em mais de uma tela, esse é o sinal de que ele deveria virar um componente — a regra prática é: na segunda vez que você for redesenhar algo visualmente idêntico ou quase idêntico a algo que já existe, pare e componentize antes de continuar.

**Exemplo prático:** O design system da Casa Brasa é pequeno e fica documentado na página `guia-de-estilo.html`. Um componente completo é o botão, com uma base e duas variantes:
```css
/* css/style.css */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--espaco-2);
  min-height: 2.75rem;
  padding: var(--espaco-2) var(--espaco-5);
  border: 2px solid transparent;
  border-radius: var(--raio-md);
  font: inherit;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.btn--primario {
  background: var(--cor-primaria);
  color: var(--cor-sobre-primaria);
}

.btn--secundario {
  border-color: var(--cor-primaria);
  background: transparent;
  color: var(--cor-primaria);
}
```
E a página-guia mostra cada variante e cada estado em uso real:
```html
<!-- guia-de-estilo.html -->
<a class="btn btn--primario" href="cardapio.html">Primário</a>
<a class="btn btn--secundario" href="cardapio.html">Secundário</a>
<button class="btn btn--primario" type="button" disabled>Desabilitado</button>
```
O padrão se repete em todo componente: uma classe base (`.btn`, `.card`, `.campo`, `.badge`, `.alerta`) com o que é comum, e modificadores (`--primario`, `--secundario`, `--sucesso`) com o que varia. Os valores vêm dos tokens, e os estados (`:hover`, `:active`, `:focus-visible`, `[disabled]`) estão definidos uma vez, no próprio componente. Em termos de Atomic Design, os tokens são a matéria-prima, `.btn` e `.badge` são átomos, `.campo` e `.card` são moléculas (juntam átomos), e as seções da página são organismos. O guia funciona como documentação viva e como regra: se um componente não aparece em `guia-de-estilo.html`, ele não deveria existir no site, e uma nova variante só entra no sistema depois de aparecer em pelo menos dois lugares. Abra a página e confira: o mesmo `.btn--primario` do cardápio, do formulário e da página inicial é o desta lista.
**Contraexemplo:** Produtos que crescem sem design system frequentemente acumulam, ao longo do tempo, dezenas de variações do "mesmo" botão — cantos com raios ligeiramente diferentes, sombras diferentes, paddings diferentes — cada um criado por uma pessoa diferente, em um momento diferente, sem referência a um padrão compartilhado; o retrabalho de unificar isso depois é significativamente mais caro do que teria sido estabelecer o padrão desde o início.

**Erro comum:** Criar um design system extenso e detalhado antes de o produto ter validado seu design básico — investir semanas documentando componentes que ainda vão mudar completamente depois dos primeiros testes com usuários é esforço prematuro; design systems devem crescer organicamente conforme padrões reais emergem, não ser especificados inteiramente do zero no início.

**Exercício de fixação:** Audite um projeto seu (ou um site real) e liste quantas variações visuais diferentes de "botão" você consegue encontrar — depois desenhe uma versão unificada, com variantes claras, que cobriria todos os casos de uso encontrados. Marco do projeto: crie em `meu-site` uma página `guia-de-estilo.html` com os componentes que você já usa (botão com duas variantes e estados, campo com erro, card, aviso) e confira se alguma página usa um estilo que não está no guia. Se usa, ou ele entra no guia ou sai da página.
**Para ir além:** Explore design systems públicos e documentados, como o Material Design (Google) ou o Human Interface Guidelines (Apple), observando como eles documentam não só a aparência, mas as regras de uso de cada componente.

---

## 4.5 Mobile-first e design responsivo

**Objetivo:** Projetar pensando primeiro na experiência mais restritiva (mobile), não como um afterthought do desktop.

**Conceito central:** Mobile-first não é apenas uma técnica de CSS (já vista no Módulo 3) — é primeiro uma filosofia de design: mais da metade do tráfego da maioria dos sites hoje vem de dispositivos móveis, e a tela pequena impõe uma disciplina saudável, forçando a priorizar o que realmente importa, porque simplesmente não há espaço para tudo. Um site desenhado mobile-first tende a ter hierarquia mais clara mesmo na versão desktop, porque as decisões difíceis de priorização já foram feitas cedo. Na prática de design (não só de código), isso significa desenhar primeiro o wireframe e o protótipo da versão mobile, validar que ela funciona e comunica o essencial, e só depois expandir para tablet e desktop — adicionando elementos que fazem sentido no espaço extra (uma barra lateral, colunas adicionais), nunca simplesmente "esticando" o layout mobile.

**Aprofundamento tático:** Ao desenhar qualquer tela nova, comece literalmente redimensionando o frame do Figma para a largura de um celular comum (375px, por exemplo) antes de pensar em desktop — essa restrição artificial mas útil força decisões de priorização que, se adiadas para depois de desenhar em desktop, tendem a nunca acontecer (é sempre mais fácil "cortar" de um design mobile já disciplinado do que "adicionar" disciplina a um design desktop que já cresceu sem restrição).

**Exemplo prático:** O menu da Casa Brasa é desenhado começando pelo celular e funciona mesmo se o JavaScript falhar. O HTML tem um botão e a lista de links:
```html
<!-- index.html -->
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal">Menu</button>
<nav class="nav" id="menu-principal" aria-label="Principal" data-aberto="false">
```
E o CSS decide, pela classe `js`, se o menu vira "gaveta":
```css
/* css/style.css */
.menu-toggle {
  display: none; /* sem JavaScript o menu já aparece aberto, então o botão não faz sentido */
  align-items: center;
  min-height: 2.75rem; /* alvo de toque de pelo menos 44px */
}

.js .menu-toggle {
  display: inline-flex;
}

.js .nav {
  display: none;
}

.js .nav[data-aberto="true"] {
  display: block;
}
```
Sem JavaScript, a página não tem a classe `js`: o botão fica escondido e a lista de links aparece inteira, em coluna; ninguém perde acesso à navegação. Com JavaScript, o `<html>` ganha `js` logo no início da página, o botão aparece e o menu recolhe até ser aberto (o código que alterna o `data-aberto` está na aula 5.3). Essa abordagem se chama melhoria progressiva: a base funciona para todos, e o recurso extra entra por cima. O botão tem 44px de altura (`min-height: 2.75rem`), tamanho mínimo confortável para o polegar; as recomendações da Apple e do Google variam entre 44 e 48 px, e a WCAG 2.2 exige no mínimo 24px. A ordem de desenho também importa: o CSS base descreve a tela pequena, e a partir de 48em o menu vira uma linha horizontal e o botão some. Para testar, use a emulação de dispositivo do DevTools, o modo de rede lenta (Slow 4G) e, principalmente, um celular de verdade nas suas mãos: o alcance do polegar e a luz do sol não aparecem em nenhuma emulação.
**Contraexemplo:** Sites institucionais adaptados de uma versão desktop antiga, "espremendo" o mesmo conteúdo denso (menu de quinze itens, três colunas de texto, sidebar completa) para caber em uma tela de celular, resultam em experiências mobile visivelmente inferiores — não porque a tecnologia falhou, mas porque as decisões de priorização nunca foram feitas de fato, apenas comprimidas.

**Erro comum:** Tratar "responsivo" como sinônimo de "funciona sem quebrar visualmente em qualquer tamanho de tela" — responsividade técnica sem repensar prioridade de conteúdo produz um site que não quebra, mas também não é bom em nenhum tamanho de tela específico.

**Exercício de fixação:** Pegue uma homepage desktop existente (sua ou de um site que admire) e redesenhe a versão mobile do zero, decidindo ativamente o que cortar, o que simplificar e o que manter — sem apenas encolher os elementos existentes. Marco do projeto: implemente em `meu-site` o menu que recolhe no celular com a classe `js` (botão com `aria-expanded` e lista com `data-aberto`), com alvos de toque de 44px. Desligue o JavaScript no DevTools (Command Menu, Disable JavaScript) e confirme que a navegação continua inteira na tela.
**Para ir além:** Leia "Mobile First", de Luke Wroblewski, o livro que popularizou o termo e a filosofia por trás dele.

---

## 4.6 Microcopy e UX writing *(aula avançada)*

**Objetivo:** Escrever os pequenos textos de interface (botões, mensagens de erro, textos vazios) com a mesma intenção estratégica de qualquer outro elemento de design.

**Conceito central:** Microcopy é o texto curto e funcional espalhado pela interface — o texto de um botão, uma mensagem de erro, o placeholder de um campo, o texto de um estado vazio ("você ainda não tem nenhum pedido") — e frequentemente é a última parte do design considerada, quando deveria ser tratada com a mesma intenção que a hierarquia visual ou a paleta de cores. Um botão que diz apenas "Enviar" comunica menos e converte pior do que um que diz "Finalizar pedido" ou "Criar minha conta" — texto específico sobre o resultado da ação reduz a incerteza e a hesitação do usuário no momento de decisão. Mensagens de erro que dizem apenas "Erro" ou "Algo deu errado" frustram porque não dizem o que fazer a seguir; uma boa mensagem de erro explica o que aconteceu, em linguagem humana (não um código de erro técnico), e, sempre que possível, o que a pessoa pode fazer para resolver.

**Aprofundamento tático:** Para cada texto de botão, substitua verbos genéricos ("Enviar", "Confirmar", "OK") por verbos que descrevem especificamente o resultado da ação ("Criar conta", "Finalizar compra", "Agendar horário") — o texto do botão deveria, sozinho, completar a frase "eu quero ___" de forma clara. Para mensagens de erro, siga a estrutura: o que aconteceu (em linguagem simples) + o que fazer a seguir — nunca apenas um dos dois.

**Exemplo prático:** Toda frase do site da Casa Brasa foi escrita como interface, e não como enfeite. Estas são as trocas feitas em relação ao texto "automático" de cada situação:
```
Situação            Texto genérico            Texto escrito para a Casa Brasa
Botão do formulário Enviar                    Enviar mensagem
Botão da home       Saiba mais                Ver cardápio
Erro de e-mail      Erro: campo inválido      Esse e-mail não parece válido: confira o @ e o final (.com.br).
Carregando          Aguarde...                Carregando o cardápio…
Falha de rede       Erro 500                  Não foi possível carregar o cardápio agora. Atualize a página em instantes.
Sucesso             Operação concluída        Mensagem enviada! Respondemos em até 1 dia útil.
```
Os estados de carregamento e de falha do cardápio, em `js/main.js`:
```js
// js/main.js
status.textContent = 'Carregando o cardápio…';
...
status.textContent = 'Não foi possível carregar o cardápio agora. Atualize a página em instantes.';
```
E a autorização do formulário, escrita no tom da marca, em `contato.html`:
```html
<!-- contato.html -->
<label for="consentimento">Autorizo a Casa Brasa a usar meus dados somente para responder esta mensagem.</label>
```
As quatro regras aplicadas: o botão diz a ação e o objeto ("Enviar mensagem", "Ver cardápio"), e não um verbo solto; a mensagem de erro diz o que aconteceu e o que fazer, sem culpar a pessoa e sem jargão ("campo inválido", "erro 500"); o estado de espera diz o que está carregando; e a confirmação diz o que acontece depois ("respondemos em até 1 dia útil"). A voz é a mesma em todas as frases: direta, acolhedora e em segunda pessoa, como uma pessoa da casa falaria no balcão. Repare também em onde o texto mora: as mensagens do formulário ficam reunidas num único objeto (`MENSAGENS`), o que facilita revisar o tom de uma só vez e, se um dia o site ganhar outro idioma, traduzir sem caçar frases espalhadas pelo código.
**Contraexemplo:** Estados vazios genéricos ("Nenhum resultado encontrado") desperdiçam uma oportunidade de orientar o próximo passo — comparado a "Nenhum pedido ainda. Que tal explorar nossos produtos em destaque?" (com um link para a ação sugerida), a primeira versão deixa o usuário sem saber o que fazer a seguir, aumentando a chance de ele simplesmente sair.

**Erro comum:** Escrever microcopy só no fim do projeto, como um preenchimento rápido de texto genérico ("Lorem ipsum" nunca deveria chegar à versão final, mas frequentemente textos igualmente genéricos como "Clique aqui" tomam esse lugar) — microcopy deveria ser escrito com a mesma antecedência e cuidado que o layout.

**Exercício de fixação:** Pegue cinco textos de botão genéricos de um projeto seu ("Enviar", "OK", "Confirmar") e reescreva cada um para descrever especificamente o resultado da ação. Marco do projeto: reescreva os textos de `meu-site` na tabela de duas colunas (genérico e específico) para botões, erros, carregamento, falha e confirmação, no tom de voz do seu negócio, e aplique-os no HTML e no JavaScript.
**Para ir além:** Leia "Nicely Said", de Nicole Fenton e Kate Kiefer Lee, referência prática sobre escrita de interface, e explore o guia de voz e tom do Mailchimp (Content Style Guide), um dos mais citados publicamente na indústria.

---

# Módulo 5 — JavaScript para web design

## 5.1 Lógica de JS: variáveis, funções, eventos

**Objetivo:** Entender os três blocos fundamentais de JavaScript necessários para dar interatividade a qualquer interface.

**Conceito central:** JavaScript, no contexto de web design, se resume na prática a três blocos fundamentais que se combinam para criar qualquer interação. Variáveis (`let`, `const`) armazenam valores que podem mudar ao longo do tempo — o estado de um menu (aberto ou fechado), o conteúdo digitado em um campo. Funções agrupam um conjunto de instruções sob um nome reutilizável, evitando repetir o mesmo código toda vez que uma ação precisa acontecer. Eventos são a ponte entre a ação do usuário (clicar, digitar, rolar a página) e o código que deve reagir a ela — `addEventListener` é o método central para "escutar" esses eventos e disparar uma função em resposta. A lógica geral de praticamente qualquer interatividade de interface segue o mesmo padrão: algo acontece (evento) → uma função reage → o estado (variável) muda → a interface é atualizada para refletir o novo estado.

**Aprofundamento tático:** Ao planejar qualquer interação (um menu que abre, um contador que incrementa, um formulário que valida), escreva primeiro em português simples a sequência lógica antes de escrever código: "quando o usuário clica no botão do menu (evento), a variável que guarda se o menu está aberto muda de valor (estado), e a interface adiciona ou remove uma classe CSS que mostra ou esconde o menu (atualização visual)." Só depois de ter essa lógica clara em palavras, traduza para JavaScript — isso evita o erro comum de começar a escrever código sem ter pensado na lógica completa antes.

**Exemplo prático:**
O `js/main.js` da Casa Brasa começa com dados e uma função pequena, e liga as duas a um evento. Os dados primeiro: um formatador de moeda e um objeto que traduz o código de cada categoria no nome exibido.
```js
// js/main.js
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

const CATEGORIAS = {
  todos: 'Todos',
  cafes: 'Cafés',
  frios: 'Bebidas geladas',
  doces: 'Para acompanhar',
};
```
Depois, a função que abre e fecha o menu, e o evento que a chama:
```js
// js/main.js
function definirMenu(aberto) {
  botaoMenu.setAttribute('aria-expanded', String(aberto)); // leitores de tela anunciam "expandido"
  menu.dataset.aberto = String(aberto); // o CSS mostra ou esconde pelo atributo
}

if (botaoMenu && menu) {
  botaoMenu.addEventListener('click', () => {
    definirMenu(botaoMenu.getAttribute('aria-expanded') !== 'true');
  });
```
Cada peça tem um papel. `const` declara valores que não são reatribuídos (use `let` só quando o valor muda). `Intl.NumberFormat('pt-BR', ...)` cria um formatador uma vez e o reutiliza: `moeda.format(8.5)` devolve `"R$ 8,50"`, com vírgula, duas casas e o símbolo, sem montar texto à mão. O objeto `CATEGORIAS` é uma tabela de consulta: dado o código `cafes`, `CATEGORIAS['cafes']` devolve `"Cafés"`, e trocar um nome exibido é editar uma linha. A função `definirMenu` faz uma coisa só, com um parâmetro, e é chamada de vários lugares (clique, tecla Esc e clique num link), então o comportamento nunca diverge entre eles. O padrão é sempre o mesmo, evento, função, estado e atualização da tela: o clique (evento) chama a função, que grava o estado em `aria-expanded` e `data-aberto`, e o CSS atualiza o visual a partir desse atributo. Repare que o estado vive no próprio HTML, e não numa variável solta (como `let menuAberto = false`): assim o leitor de tela, o CSS e o JavaScript leem a mesma fonte e não podem discordar. O `if (botaoMenu && menu)` protege o código: se um dia a página não tiver esses elementos, o bloco simplesmente não roda, em vez de quebrar o script inteiro.
**Contraexemplo:** Código que manipula diretamente o estilo inline de um elemento a cada clique (`elemento.style.display = 'block'`), sem nenhuma variável guardando o estado atual, torna difícil saber, em qualquer ponto do código, se o menu está aberto ou fechado sem consultar o DOM diretamente — o estado vive "escondido" na aparência visual, em vez de explícito em uma variável, dificultando manutenção conforme a lógica cresce.

**Erro comum:** Usar `var` em vez de `let`/`const` (uma convenção antiga do JavaScript com comportamento de escopo menos previsível), ou usar `let` para valores que nunca deveriam mudar (que deveriam ser `const`) — pequenos hábitos que, cedo, evitam bugs difíceis de rastrear conforme o código cresce.

**Exercício de fixação:** Construa um botão de "curtir" simples: ao clicar, ele alterna entre os estados "curtido" e "não curtido", mudando de cor e do texto do botão (de "Curtir" para "Curtido"), usando uma variável para guardar o estado atual. Marco do projeto: crie o `js/main.js` de `meu-site` com uma função `definirMenu(aberto)` que grava o estado em `aria-expanded`, um evento de clique que a chama e um objeto de consulta para os nomes das categorias do seu negócio. Teste no console: `moeda.format(8.5)` deve devolver o valor com vírgula.
**Para ir além:** Explore o MDN Web Docs sobre `addEventListener` e a diferença entre `let`, `const` e `var`, incluindo o conceito de "hoisting" que explica por que `var` tem comportamento menos previsível.

---

## 5.2 DOM: selecionar e manipular elementos

**Objetivo:** Selecionar elementos HTML via JavaScript e modificar seu conteúdo, classes e atributos de forma confiável.

**Conceito central:** O DOM (Document Object Model) é a representação do HTML como uma estrutura de objetos que o JavaScript pode ler e modificar diretamente — quando o JavaScript muda algo no DOM, o navegador atualiza a tela imediatamente para refletir essa mudança, sem precisar recarregar a página. Os métodos mais usados para selecionar elementos são `document.querySelector()` (retorna o primeiro elemento que casa com um seletor CSS) e `document.querySelectorAll()` (retorna todos os elementos que casam, como uma lista) — a vantagem de usar sintaxe de seletor CSS é reaproveitar o mesmo conhecimento de seletores já visto no Módulo 3, em vez de aprender uma sintaxe de seleção completamente separada. Uma vez selecionado, um elemento pode ter seu conteúdo alterado (`textContent` para texto puro, `innerHTML` para inserir HTML, com o cuidado de que `innerHTML` pode ser um risco de segurança se o conteúdo vier de uma fonte não confiável), suas classes manipuladas (`classList.add`, `.remove`, `.toggle`) e seus atributos modificados (`setAttribute`).

**Aprofundamento tático:** Prefira manipular classes CSS (`classList.toggle`) em vez de estilos inline diretos (`element.style.propriedade`) sempre que possível — isso mantém a definição visual centralizada no CSS (onde ela pertence) e o JavaScript responsável apenas por decidir QUANDO aplicar aquele visual, mantendo a separação de responsabilidades vista na aula 1.2. Prefira `textContent` a `innerHTML` sempre que o conteúdo inserido for texto simples, sem necessidade de HTML — reduz superfície de risco de segurança sem custo de funcionalidade.

**Exemplo prático:**
A lista do cardápio da Casa Brasa é desenhada pelo JavaScript a partir de dados, mas o molde de cada card fica no HTML, num `<template>` (o navegador não exibe nem processa o conteúdo dele):
```html
<!-- cardapio.html -->
<template id="modelo-item">
  <article class="card">
    <div class="card__meta">
      <h3 class="card__nome">Nome do item</h3>
      <p class="card__preco"></p>
    </div>
    <p class="card__descricao"></p>
    <span class="badge"></span>
  </article>
</template>
```
O JavaScript clona o molde para cada item e preenche os campos:
```js
// js/main.js
function desenharItens(itens, categoria, lista, status) {
  const modelo = document.querySelector('#modelo-item');
  const visiveis = categoria === 'todos' ? itens : itens.filter((item) => item.categoria === categoria);

  const fragmento = document.createDocumentFragment();
  for (const item of visiveis) {
    const card = modelo.content.cloneNode(true);
    // textContent trata o valor como texto puro: nada de HTML vindo dos dados é interpretado
    card.querySelector('.card__nome').textContent = item.nome;
    card.querySelector('.card__preco').textContent = moeda.format(item.preco);
    card.querySelector('.card__descricao').textContent = item.descricao;
    card.querySelector('.badge').textContent = CATEGORIAS[item.categoria];
    fragmento.append(card);
  }

  lista.replaceChildren(fragmento);
```
`document.querySelector` seleciona o primeiro elemento que casa com o seletor CSS (`querySelectorAll` devolve todos). O `<template>` mantém a marcação onde quem desenha a interface consegue enxergá-la e editá-la; o JavaScript só preenche. `cloneNode(true)` copia o molde inteiro, e a lista de itens passa pelo `filter` antes. Os textos entram com `textContent`, e essa escolha é de segurança: ele trata o valor como texto puro, enquanto `innerHTML` interpretaria HTML. Veja o que aconteceria com um dado hostil:
```js
// estudo: o que NÃO fazer com dados que não são seus
lista.innerHTML = itens.map((item) => `<h3>${item.nome}</h3>`).join('');
// se item.nome valer <img src=x onerror="alert(1)">, o navegador executa o script
```
O `DocumentFragment` monta todos os cards fora da página e `replaceChildren` troca o conteúdo da lista de uma vez, o que evita reorganizar o layout a cada card inserido, e já limpa a lista anterior, o que importa quando o visitante troca de filtro.
**Contraexemplo:** Código que usa `innerHTML` para inserir texto vindo diretamente de um campo de formulário do próprio usuário, sem nenhum tratamento, abre uma vulnerabilidade de XSS (Cross-Site Scripting) — se o usuário digitar código HTML/JavaScript malicioso, ele pode ser executado na página; usar `textContent` para esse caso elimina o risco automaticamente.

**Erro comum:** Selecionar o mesmo elemento repetidamente dentro de um loop ou de uma função chamada com frequência (`document.querySelector` toda vez), em vez de selecionar uma única vez e guardar em uma variável — impacto de performance perceptível em páginas com muita interatividade, e código desnecessariamente repetitivo.

**Exercício de fixação:** Construa uma lista de tarefas simples: um input de texto, um botão de "adicionar", e uma lista onde cada item adicionado pode ser marcado como concluído (classe CSS riscando o texto) ao ser clicado. Marco do projeto: coloque em `meu-site` uma lista desenhada por JavaScript a partir de um array de objetos (produtos ou serviços do seu negócio), com um `<template>` no HTML e `textContent` para preencher. Teste com um nome que contém `<b>negrito</b>` e confirme que aparece como texto, sem virar negrito.
**Para ir além:** Pesquise sobre "event delegation" (delegação de eventos) — técnica de adicionar um único listener no elemento pai em vez de um listener em cada filho individual, mais eficiente para listas que crescem dinamicamente.

---

## 5.3 Interatividade: menus, modais, sliders

**Objetivo:** Construir os três componentes interativos mais comuns de interfaces web usando os fundamentos já vistos.

**Conceito central:** Menu mobile (hamburguer), modal (janela sobreposta) e slider/carrossel são os três componentes interativos mais reutilizados em projetos reais, e todos seguem o mesmo padrão fundamental visto na aula 5.1: um evento dispara uma mudança de estado, que é refletida via toggle de classe CSS. Um modal bem construído precisa, além da abertura/fechamento básica, de alguns cuidados de acessibilidade frequentemente esquecidos: mover o foco do teclado para dentro do modal ao abrir (para que usuários de teclado não continuem navegando "por trás" do modal invisível), permitir fechar com a tecla Esc, e devolver o foco ao elemento que abriu o modal quando ele fecha. Sliders, embora visualmente atraentes, têm uma reputação mista em UX — estudos de eye-tracking mostram que a maioria dos usuários interage apenas com o primeiro slide de um carrossel automático, tornando conteúdo nos slides seguintes praticamente invisível na prática, mesmo estando tecnicamente presente.

**Aprofundamento tático:** Antes de construir um modal do zero, considere usar o elemento nativo `<dialog>` do HTML, que já resolve boa parte da acessibilidade (foco, fechamento com Esc) de graça, exigindo bem menos JavaScript customizado do que uma implementação manual com `<div>`. Antes de adicionar um carrossel automático à página, pergunte se o conteúdo dos slides seguintes é realmente importante — se for, considere se uma lista estática visível de uma vez não comunicaria melhor do que escondê-lo atrás de um slide que a maioria nunca vê.

**Exemplo prático:**
A interatividade da Casa Brasa se resume a três recursos, todos com o teclado funcionando. O menu fecha com a tecla Esc e devolve o foco ao botão que o abriu:
```js
// js/main.js
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
      definirMenu(false);
      botaoMenu.focus(); // devolve o foco a quem abriu o menu
    }
  });
```
O diálogo "Como encomendar grãos" usa o elemento nativo `<dialog>`:
```js
// js/main.js
const dialogo = document.querySelector('#dialogo-pedido');
const abrirDialogo = document.querySelector('[data-abrir-dialogo]');

if (dialogo && abrirDialogo && typeof dialogo.showModal === 'function') {
  abrirDialogo.hidden = false; // sem suporte a <dialog>, o botão nem aparece
  abrirDialogo.addEventListener('click', () => dialogo.showModal());
  dialogo.addEventListener('click', (evento) => {
    if (evento.target === dialogo) dialogo.close(); // clique no fundo escuro fecha
  });
}
```
```html
<!-- cardapio.html -->
<dialog id="dialogo-pedido" aria-labelledby="titulo-dialogo">
  <h2 id="titulo-dialogo">Como encomendar grãos</h2>
  ...
  <form method="dialog">
    <button class="btn btn--primario" type="submit">Entendi</button>
  </form>
</dialog>
```
E os filtros do cardápio usam um único ouvinte de clique na caixa (delegação de eventos):
```js
// js/main.js
function ligarFiltros(itens, lista, status) {
  const caixa = document.querySelector('#filtros'); // os botões já estão no HTML; aqui só ganham comportamento

  caixa.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button');
    if (!botao) return;
    for (const outro of caixa.querySelectorAll('button')) {
      outro.setAttribute('aria-pressed', String(outro === botao));
    }
    desenharItens(itens, botao.dataset.categoria, lista, status);
  });
}
```
O `<dialog>` com `showModal()` entrega de graça o que um modal feito à mão precisa implementar: o foco fica preso dentro dele, Esc fecha, o fundo da página fica inerte e o leitor de tela o anuncia como diálogo. O botão "Entendi" fecha sem JavaScript, por estar dentro de `<form method="dialog">`. O botão de abrir começa com `hidden` e só aparece se o navegador suportar `showModal`, de modo que ninguém vê um botão que não funciona. Nos filtros, um único ouvinte na caixa trata o clique de qualquer botão (`closest('button')` descobre qual), em vez de um ouvinte por botão, e `aria-pressed` comunica ao leitor de tela qual filtro está ativo. Um carrossel (slider), se o seu projeto realmente precisar de um, não exige biblioteca: o CSS `scroll-snap` resolve o essencial, e as setas acessíveis são um acréscimo:
```css
/* estudo: carrossel sem JavaScript, só com scroll-snap */
.faixa { display: flex; gap: 1rem; overflow-x: auto; scroll-snap-type: x mandatory; }
.faixa > * { flex: 0 0 80%; scroll-snap-align: start; }
```
**Contraexemplo:** Modais construídos manualmente com `<div>` e `display: block/none`, sem gerenciamento de foco, permitem que um usuário navegando por teclado continue tabulando por elementos "atrás" do modal, invisíveis mas ainda tecnicamente presentes na página — uma armadilha de acessibilidade comum mesmo em produtos maduros.

**Erro comum:** Adicionar carrossel automático com rotação rápida (menos de 5-6 segundos por slide) sem controle manual de pausa — usuários que ainda estão lendo o primeiro slide veem o conteúdo trocar antes de terminar, uma fonte comum e evitável de frustração.

**Exercício de fixação:** Construa um modal simples de confirmação ("Tem certeza que deseja excluir?") usando a tag `<dialog>` nativa, com botões de "Confirmar" e "Cancelar", testando que a tecla Esc fecha o modal corretamente. Marco do projeto: adicione a `meu-site` um `<dialog>` aberto por um botão (com o botão escondido caso `showModal` não exista) e filtros por categoria com um único ouvinte de clique e `aria-pressed`. Teste só com o teclado: Tab chega ao botão, Enter abre, Esc fecha e o foco volta ao botão.
**Para ir além:** Consulte a documentação do MDN sobre `<dialog>` e pesquise sobre os padrões ARIA Authoring Practices para modais (APG Dialog Pattern), referência de acessibilidade para quem precisa construir modais customizados sem a tag nativa.

---

## 5.4 Formulários dinâmicos e validação

**Objetivo:** Validar formulários em tempo real com JavaScript, complementando (não substituindo) a validação nativa do HTML vista no Módulo 2.

**Conceito central:** Validação de formulário existe em três camadas complementares, não excludentes: validação nativa do HTML (atributos como `required`, `type="email"`, vista na aula 2.2), validação client-side via JavaScript (feedback em tempo real, mensagens customizadas, lógica mais complexa que HTML puro não cobre, como "senha e confirmação de senha precisam ser iguais") e validação server-side (a única realmente confiável para segurança, porque JavaScript no navegador pode sempre ser contornado por alguém mal-intencionado). A API de Constraint Validation do JavaScript (`checkValidity()`, `setCustomValidity()`) permite construir mensagens de erro customizadas em cima da validação nativa do HTML, em vez de reescrever toda a lógica de validação do zero — combinando o melhor dos dois mundos: robustez nativa mais controle de apresentação.

**Aprofundamento tático:** Valide em tempo real (no evento `input`, conforme a pessoa digita, ou no `blur`, quando sai do campo) em vez de validar só no envio do formulário — feedback imediato, próximo ao campo com problema, segue diretamente o princípio de "prevenção de erros" das heurísticas de Nielsen visto na aula 4.1. Nunca remova a validação nativa do HTML ao adicionar JavaScript — trate JavaScript como uma camada adicional de refinamento de mensagem e experiência, com a validação HTML como base de segurança que funciona mesmo se o script falhar.

**Exemplo prático:**
A validação do formulário da Casa Brasa usa o que o navegador já sabe (os atributos `required`, `type`, `pattern` do HTML da aula 2.2) e só acrescenta mensagens melhores e o aviso na hora certa. As funções centrais, em `js/main.js`:
```js
// js/main.js
function mensagemDeErro(campo) {
  const textos = MENSAGENS[campo.name] ?? {};
  for (const tipo in campo.validity) {
    if (campo.validity[tipo] && textos[tipo]) return textos[tipo];
  }
  return campo.validationMessage; // texto padrão do navegador, se não escrevemos um nosso
}

function validarCampo(campo) {
  const valido = campo.checkValidity();
  campo.setAttribute('aria-invalid', String(!valido));
  document.getElementById(`${campo.id}-erro`).textContent = valido ? '' : mensagemDeErro(campo);
  return valido;
}
```
Quando validar, e o que fazer ao enviar:
```js
// js/main.js
  for (const campo of campos) {
    campo.addEventListener('blur', () => validarCampo(campo));
    campo.addEventListener('input', () => {
      // depois do primeiro erro, corrige em tempo real; antes disso, não interrompe quem está digitando
      if (campo.getAttribute('aria-invalid') === 'true') validarCampo(campo);
    });
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const invalidos = campos.filter((campo) => !validarCampo(campo));

    if (invalidos.length > 0) {
      status.className = 'alerta alerta--erro';
      status.textContent = `Revise ${invalidos.length} ${invalidos.length === 1 ? 'campo' : 'campos'} antes de enviar.`;
      invalidos[0].focus(); // leva o foco ao primeiro problema
      return;
    }
```
A API de validação do navegador (Constraint Validation) faz o trabalho pesado: `campo.checkValidity()` diz se o campo cumpre os atributos do HTML, e `campo.validity` lista o motivo (`valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`). A função `mensagemDeErro` percorre esses motivos e devolve o texto escrito para a Casa Brasa, caindo na mensagem padrão do navegador quando não há texto próprio. `validarCampo` mostra a mensagem no parágrafo que o `aria-describedby` do HTML já liga ao campo e marca `aria-invalid` (o CSS pinta a borda e o leitor de tela avisa). O momento do aviso é uma decisão de experiência: o erro só aparece ao sair do campo (`blur`), e depois do primeiro erro passa a se corrigir enquanto a pessoa digita (`input`), em vez de gritar "e-mail inválido" na primeira letra. No envio, `preventDefault` segura o formulário, todos os campos são conferidos, o primeiro com problema recebe o foco e o aviso geral é lido por ser uma região `role="status"`. Um limite importante: esta validação é do navegador, e qualquer pessoa pode ignorá-la; quando o formulário passar a enviar dados a um servidor, o servidor precisa validar de novo (módulo 3 do curso Full-Stack).
**Contraexemplo:** Formulários que reescrevem toda a validação do zero em JavaScript, ignorando a Constraint Validation API nativa, tendem a duplicar lógica (checar formato de e-mail manualmente com expressão regular customizada, por exemplo) que o navegador já resolve de forma mais robusta e testada com `type="email"`.

**Erro comum:** Validar apenas no evento de envio (`submit`) do formulário inteiro, mostrando todos os erros de uma vez no topo — obriga o usuário a rolar a página para cima, entender qual campo corresponde a qual erro, e só então corrigir, um fluxo mais lento e frustrante que feedback próximo ao campo em tempo real.

**Exercício de fixação:** Adicione validação em tempo real a um formulário de cadastro com campo de senha e confirmação de senha, exibindo uma mensagem próxima ao campo assim que os dois valores não coincidem — sem esperar o envio do formulário. Marco do projeto: valide o formulário de `meu-site` com `checkValidity()`, mensagens próprias por tipo de erro, `aria-invalid`, aviso no `blur` e correção em tempo real depois do primeiro erro. Envie o formulário vazio e confira que o foco vai para o primeiro campo com problema.
**Para ir além:** Consulte a documentação do MDN sobre "Constraint Validation API" e sobre `:invalid`/`:valid`, pseudo-classes CSS que permitem estilizar campos automaticamente conforme seu estado de validação nativo.

---

## 5.5 Fetch API e dados externos

**Objetivo:** Buscar e exibir dados vindos de fora da página (uma API) sem recarregar a página inteira.

**Conceito central:** A Fetch API é o mecanismo nativo do JavaScript para fazer requisições HTTP a partir do navegador — buscar dados de uma API externa (ou do próprio backend do site) e usá-los para atualizar a página dinamicamente, sem o recarregamento completo que uma navegação tradicional exigiria. Uma requisição via `fetch()` retorna uma Promise (um objeto que representa um valor que ainda não está disponível, mas estará no futuro, quando a resposta chegar) — o padrão moderno para trabalhar com Promises de forma legível é `async/await`, que permite escrever código assíncrono com uma sintaxe parecida com código síncrono comum, evitando o aninhamento excessivo de `.then()` encadeados que dificultava a leitura em código JavaScript mais antigo. Dados vindos de uma API geralmente chegam no formato JSON (JavaScript Object Notation), que precisa ser convertido (`response.json()`) antes de ser usado como um objeto JavaScript comum.

**Aprofundamento tático:** Sempre trate os três estados possíveis de uma requisição de dados externos na interface: carregando (mostre um indicador visual enquanto espera, nunca deixe a tela "parada" sem explicação), sucesso (exiba os dados) e erro (a requisição pode falhar por conexão, servidor fora do ar, ou dados inválidos — trate isso explicitamente com `try/catch`, mostrando uma mensagem útil, nunca deixando a interface simplesmente travada silenciosamente sem explicação para o usuário).

**Exemplo prático:**
O cardápio da Casa Brasa não está escrito no HTML: vem de um arquivo de dados, buscado com `fetch` quando a página abre.
```json
// data/cardapio.json
[
  { "id": "espresso", "nome": "Espresso da Casa", "categoria": "cafes", "descricao": "Blend de grãos da Mantiqueira, corpo cremoso e final de chocolate.", "preco": 7 },
  ...
]
```
```js
// js/main.js
async function iniciarCardapio(lista) {
  const status = document.querySelector('#status-cardapio');
  status.textContent = 'Carregando o cardápio…';

  try {
    const resposta = await fetch('data/cardapio.json');
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`); // fetch só rejeita em falha de rede
    const itens = await resposta.json();

    ligarFiltros(itens, lista, status);
    desenharItens(itens, 'todos', lista, status);
  } catch (erro) {
    console.error('cardápio', erro);
    lista.classList.remove('reserva'); // sem dados, não há motivo para segurar o espaço
    status.textContent = 'Não foi possível carregar o cardápio agora. Atualize a página em instantes.';
  }
}
```
A função é `async`, o que permite usar `await`: `await fetch(...)` pausa só esta função até a resposta chegar, sem travar a página. Há três estados e os três são comunicados: carregando (a frase no `role="status"`), sucesso (os cards e a contagem de itens) e falha (a mensagem de erro). A linha `if (!resposta.ok)` existe porque o `fetch` só rejeita quando a rede falha: um 404 ou 500 volta como resposta "normal", e sem essa checagem o `.json()` quebraria com uma mensagem confusa. Colocar os dados num JSON separado permite editar o cardápio sem tocar no código, e trocar o arquivo por uma API de verdade (`fetch('/api/cardapio')`, o assunto do curso Full-Stack) não muda mais nada. Três cuidados práticos: o `fetch` precisa de um servidor (abrir o arquivo direto, com `file://`, é bloqueado pelo navegador); APIs de outros domínios só funcionam se permitirem CORS, e hospedagens com política de segurança restrita (CSP, `connect-src`) bloqueiam o que não for listado; e para testar a falha, abra o DevTools, aba Network, marque Offline e recarregue: a página deve mostrar a mensagem de erro, e não ficar em branco.
**Contraexemplo:** Interfaces que fazem `fetch()` sem nenhum tratamento de erro (`try/catch` ausente) simplesmente "travam" silenciosamente quando a requisição falha — sem indicador de carregamento nem mensagem de erro, o usuário não sabe se deve esperar, recarregar a página, ou se algo quebrou.

**Erro comum:** Esquecer de tratar o estado de carregamento, fazendo a interface parecer "travada" ou vazia durante o tempo — geralmente breve, mas perceptível — entre o clique que dispara a requisição e a chegada da resposta.

**Exercício de fixação:** Construa uma pequena interface que busca dados de uma API pública gratuita (como a PokéAPI ou uma API de piadas) ao clicar em um botão, exibindo claramente os três estados: carregando, sucesso e erro (simule o erro desconectando a internet momentaneamente). Marco do projeto: mova os dados de `meu-site` (produtos, serviços ou depoimentos) para um arquivo `data/*.json` e carregue-os com `fetch` e `async/await`, com os três estados (carregando, sucesso e falha) e a checagem de `resposta.ok`. Teste a falha pela aba Network, em modo Offline.
**Para ir além:** Explore a documentação do MDN sobre `async/await` e Promises, e pesquise sobre "loading skeletons" (esqueletos de carregamento) como alternativa visual mais sofisticada a um simples texto "Carregando...".

---

## 5.6 Frameworks modernos: React, Vue, mapa mental de quando usar cada um *(aula avançada)*

**Objetivo:** Entender o que um framework JavaScript resolve, e quando HTML/CSS/JS puro (vanilla) ainda é a escolha certa.

**Conceito central:** Frameworks como React e Vue existem para resolver um problema específico que cresce junto com a complexidade de um projeto: quando uma interface tem muitos estados interdependentes (um carrinho de compras que afeta contador, subtotal, disponibilidade de frete, tudo ao mesmo tempo), manter tudo sincronizado manualmente com JavaScript puro, seleção manual de elementos e atualização manual do DOM se torna cada vez mais difícil de manter sem bugs. Frameworks resolvem isso através de um modelo declarativo: em vez de descrever passo a passo como atualizar o DOM quando algo muda (o modelo imperativo do JavaScript puro), você descreve como a interface deveria parecer para um dado estado, e o framework se encarrega de calcular e aplicar as mudanças necessárias no DOM automaticamente. React usa uma sintaxe chamada JSX (HTML dentro de JavaScript) e um modelo baseado em componentes reutilizáveis com estado próprio; Vue tem uma proposta similar, com uma sintaxe geralmente considerada mais próxima do HTML tradicional, e uma curva de aprendizado frequentemente descrita como mais suave para quem vem de HTML/CSS puro.

**Aprofundamento tático:** Não escolha um framework por padrão de mercado — avalie a complexidade real do projeto. Para um site institucional, uma landing page, um blog, ou qualquer projeto onde a interatividade é limitada a alguns componentes isolados (menu, modal, formulário), HTML/CSS/JS puro (chamado "vanilla") continua sendo a escolha mais simples, mais leve e mais rápida de carregar — adicionar um framework inteiro para resolver um menu que abre e fecha é usar uma ferramenta desproporcional ao problema. Reserve frameworks para projetos com múltiplas telas interconectadas, estado complexo compartilhado entre partes distantes da interface, ou aplicações que se comportam mais como "programas" do que como "documentos".

**Exemplo prático:** O card de item do cardápio da Casa Brasa, escrito na aula 5.2 em JavaScript puro, ficaria assim como componente React:
```jsx
// estudo: o mesmo card do cardápio como componente React
function ItemCardapio({ nome, preco, descricao, categoria }) {
  return (
    <article className="card">
      <div className="card__meta">
        <h3 className="card__nome">{nome}</h3>
        <p className="card__preco">{moeda.format(preco)}</p>
      </div>
      <p className="card__descricao">{descricao}</p>
      <span className="badge">{categoria}</span>
    </article>
  );
}

function Cardapio({ itens, categoria }) {
  const visiveis = categoria === 'todos' ? itens : itens.filter((item) => item.categoria === categoria);
  return (
    <div className="grid grid--cards">
      {visiveis.map((item) => <ItemCardapio key={item.id} {...item} />)}
    </div>
  );
}
```
A lógica é a mesma (filtrar e desenhar), e o CSS do projeto funciona sem alteração. O que muda é quem cuida da atualização da tela: no JavaScript puro você manda (`replaceChildren`) e em React você declara o resultado e o React atualiza. A decisão de usar ou não um framework vem de números e de critérios, e para a Casa Brasa a conta é esta:
```
Critério                                   Casa Brasa                    Projeto que pede framework
Páginas                                    4, independentes              dezenas, com layout compartilhado
Estado compartilhado entre partes          1 lista filtrável             filtros que afetam tabela, gráfico e totais
Quem mantém                                1 pessoa                      equipe com vários níveis de experiência
Tamanho do JavaScript                      6,9 KB (2,7 KB comprimido)    React + ReactDOM: dezenas de KB, antes do seu código
Resultado da decisão                       JavaScript puro               React, Vue ou Next.js
```
Ferramentas como o Next.js, que o curso Full-Stack usa, entram quando o projeto cresce a ponto de precisar de rotas, dados no servidor e componentes reutilizáveis entre dezenas de páginas. Antes disso, um framework acrescenta código, dependências e um passo de construção (build) que o site simples não precisa. A pergunta útil não é "qual framework é melhor?", e sim "qual problema do meu projeto o framework resolve?". Se a resposta for "nenhum ainda", o `main.js` de 169 linhas é a escolha certa.
**Contraexemplo:** É comum ver sites institucionais simples, de poucas páginas e baixa interatividade, construídos inteiramente em React com toda a infraestrutura de build associada — o resultado costuma ser um site mais pesado, mais lento para carregar e mais complexo de manter do que a mesma página feita em HTML/CSS/JS puro teria sido, sem nenhum ganho real de funcionalidade que justifique o custo.

**Erro comum:** Aprender um framework antes de dominar os fundamentos de HTML, CSS e JavaScript puro que este curso cobriu até aqui — frameworks são abstrações sobre esses fundamentos, e tentar aprendê-los sem essa base gera dependência de "receitas prontas" sem entender o que está de fato acontecendo por baixo, dificultando debugar qualquer problema que fuja do padrão comum.

**Exercício de fixação:** Pegue um projeto que você construiu neste curso usando JavaScript vanilla e escreva, em texto, se ele se beneficiaria de um framework — justificando com a complexidade real de estado envolvida, não com "porque é mais moderno". Marco do projeto: preencha a tabela de critérios para o `meu-site` (páginas, estado compartilhado, quem mantém, tamanho do JavaScript) e escreva a decisão com a justificativa. Reescreva o card principal do seu site como componente React num arquivo de estudo, só para sentir a diferença.
**Para ir além:** Explore os tutoriais oficiais de introdução do React (react.dev) e do Vue (vuejs.org) — ambos hoje têm documentação com exemplos interativos direto no navegador, sem precisar instalar nada para começar a experimentar.

---

## 5.7 Bibliotecas de animação (GSAP, Framer Motion) *(aula avançada)*

**Objetivo:** Reconhecer quando animações CSS puras (Módulo 3) não são suficientes, e uma biblioteca especializada se justifica.

**Conceito central:** Animações CSS (`transition`, `@keyframes`, vistas na aula 3.6) resolvem bem microinterações simples e estados de dois pontos (hover, foco, abrir/fechar). Quando a necessidade cresce — sequências complexas encadeadas, animações sincronizadas com a posição de scroll da página, controle fino de timing entre múltiplos elementos — bibliotecas especializadas como GSAP (GreenSock Animation Platform, agnóstica de framework, amplamente usada em sites de alta produção visual) ou Framer Motion (voltada especificamente para projetos React) oferecem controle programático que CSS puro não alcança com a mesma facilidade, como animações "scroll-triggered" (que disparam conforme o usuário rola a página até um ponto específico) ou sequências com timing preciso entre dezenas de elementos diferentes.

**Aprofundamento tático:** Antes de adicionar uma biblioteca de animação ao projeto (o que adiciona peso de código a ser baixado pelo usuário), confirme que o efeito desejado realmente não é alcançável com CSS puro — muitas animações que parecem exigir JavaScript avançado (fade-in ao entrar na viewport, por exemplo) hoje são alcançáveis com a API nativa `IntersectionObserver` combinada com `transition` CSS simples, sem nenhuma biblioteca externa. Reserve GSAP ou Framer Motion para projetos onde animação é parte central da proposta de valor visual (portfólios criativos, sites de produto de alto impacto visual), não para todo projeto por padrão.

**Exemplo prático:** A Casa Brasa não usa biblioteca de animação, e a decisão se justifica comparando com o que uma biblioteca faria. Este seria o efeito de "cards entrando em sequência ao rolar a página" com GSAP:
```js
// estudo: GSAP com ScrollTrigger (instalados por npm ou CDN): cards entrando em sequência
gsap.registerPlugin(ScrollTrigger);

gsap.from('.grid--cards .card', {
  opacity: 0,
  y: 24,
  duration: 0.6,
  stagger: 0.12,
  scrollTrigger: { trigger: '.grid--cards', start: 'top 80%' },
});
```
E este é o mesmo efeito sem biblioteca, com o `IntersectionObserver` do navegador e o CSS que você já conhece:
```js
// estudo: o mesmo efeito com IntersectionObserver e CSS
const observador = new IntersectionObserver((entradas) => {
  for (const entrada of entradas) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    }
  }
});

document.querySelectorAll('.card').forEach((card) => observador.observe(card));
```
```css
/* estudo: estado inicial e final do efeito, só para quem aceita movimento */
@media (prefers-reduced-motion: no-preference) {
  .js .card { opacity: 0; transform: translateY(1.5rem); transition: opacity 600ms ease, transform 600ms ease; }
  .js .card.visivel { opacity: 1; transform: none; }
}
```
A biblioteca vale a pena quando o movimento é o produto: linhas do tempo com várias animações sincronizadas, texto que se monta letra por letra, animações guiadas pela rolagem, controle de pausa e reversão. Para fazer cards aparecerem, a combinação de `IntersectionObserver` e CSS resolve com cerca de dez linhas de JavaScript, sem peso extra, e foi por isso que o site de exemplo ficou sem nenhuma das duas opções: o movimento dele (a transição dos botões e a entrada do texto do topo, aula 3.6) já cabe só no CSS. Qualquer que seja a escolha, três regras valem: respeite `prefers-reduced-motion` (no GSAP, com `gsap.matchMedia()`), anime só `transform` e `opacity`, e nunca anime o elemento principal do carregamento (aula 6.1), porque um fade-in na imagem do topo atrasa o LCP.
**Contraexemplo:** Adicionar GSAP (uma biblioteca de peso considerável) a um site institucional simples apenas para animar um botão ao passar o mouse é desproporcional — o mesmo efeito é alcançado com poucas linhas de CSS puro, sem o custo adicional de carregamento de uma biblioteca inteira para um efeito que não precisa dela.

**Erro comum:** Aprender uma biblioteca de animação antes de entender os fundamentos de `transition` e `@keyframes` do CSS puro — como frameworks JavaScript, bibliotecas de animação são construídas sobre os mesmos princípios (easing, duração, propriedades animáveis) vistos na aula 3.6, e pular essa base dificulta usar a biblioteca de forma intencional, em vez de copiar exemplos prontos sem entender o que cada parâmetro faz.

**Exercício de fixação:** Escolha uma animação de scroll (elementos que aparecem conforme a página rola) e implemente primeiro usando apenas `IntersectionObserver` nativo mais `transition` CSS — só depois pesquise como a mesma animação seria feita em GSAP, comparando a complexidade das duas abordagens. Marco do projeto (opcional): implemente em `meu-site` o efeito de entrada dos cards com `IntersectionObserver` e CSS, só para quem aceita movimento, e confirme no DevTools (Rendering, prefers-reduced-motion) que ele some quando a preferência está ligada.
**Para ir além:** Explore a documentação oficial do GSAP, especialmente o plugin ScrollTrigger, e observe sites de portfólio premiados (Awwwards.com é uma boa fonte de referência) analisando quais efeitos usam bibliotecas versus CSS puro através das ferramentas de desenvolvedor.

---

## 5.8 Projeto prático: formulário de cadastro completo para uma barbearia

**Objetivo:** Construir, do zero, um formulário de cadastro completo (HTML, CSS e JavaScript) para uma barbearia, juntando o que você viu nas aulas 2.2, 3.4, 4.6 e 5.4: estrutura acessível, visual consistente, validação em tempo real e envio com retorno claro.

**Conceito central:** Um formulário é onde o site deixa de mostrar e passa a pedir, e é onde mais se perde gente. O Baymard Institute, que estuda checkout e cadastro há mais de uma década, aponta como causas recorrentes de abandono formulários longos, campos desnecessários e mensagens de erro vagas. Por isso este projeto parte de uma decisão de design antes do código: a barbearia só precisa de nome, WhatsApp e e-mail para confirmar horários; o resto (data de nascimento, barbeiro preferido, serviços, frequência, observação) melhora o atendimento, mas não pode atrapalhar. O trabalho se divide nas três camadas que você já conhece: o HTML garante que o formulário funcione e seja acessível (rótulos, `fieldset`, `autocomplete`, atributos de validação), o CSS cuida de legibilidade, estados e telas pequenas, e o JavaScript refina a experiência (máscara de telefone, mensagens próprias, conferência de senha) sem ser a única barreira.

**Aprofundamento tático:** Siga esta ordem, porque cada etapa se apoia na anterior. Primeiro o HTML, e só ele: teste o formulário sem CSS e sem JavaScript, preenchendo e enviando. Segundo o CSS, começando pelo celular (aula 4.5), com alvos de toque de pelo menos 44 px e foco visível. Terceiro o JavaScript, sempre como camada extra. Cinco decisões merecem atenção. (1) Todo campo tem `label` ligado por `for` e `id`, nunca só `placeholder`, que some quando a pessoa digita. (2) `autocomplete` correto (`name`, `tel-national`, `email`, `bday`, `new-password`) faz o navegador preencher por você, e reduz o esforço mais do que qualquer máscara. (3) Agrupe com `fieldset` e `legend`, ou `role="group"` quando o grupo for de caixas de seleção, para que o leitor de tela anuncie a pergunta junto de cada opção. (4) Mensagens de erro dizem o que fazer ("Use o formato (11) 91234-5678"), não o que deu errado ("Campo inválido"), e ficam coladas ao campo, ligadas por `aria-describedby`. (5) A cor nunca é a única pista: o erro tem texto, a força da senha tem texto, e o contraste do texto sobre o fundo escuro passa de 4,5:1 (aula 1.6).

**Exemplo prático:**
A barbearia fictícia Navalha & Prosa tem uma página única de cadastro, com três grupos: dados, preferências e acesso. O site completo e funcionando está em `/exemplos/webdesign/barbearia/index.html`. Abra no navegador, tente enviar vazio e depois preencha de verdade. Veja as peças, uma camada por vez. Começamos pelo HTML de um campo com ajuda e erro:
```html
<!-- barbearia/index.html -->
<div class="campo">
  <label for="telefone">WhatsApp <span aria-hidden="true">*</span></label>
  <input id="telefone" name="telefone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(11) 91234-5678" required pattern="\(\d{2}\) \d{5}-\d{4}" aria-describedby="telefone-ajuda telefone-erro">
  <p class="ajuda" id="telefone-ajuda">Usamos só para confirmar o horário.</p>
  <p class="erro" id="telefone-erro"></p>
</div>
```
O `type="tel"` abre o teclado numérico no celular, `inputmode="numeric"` reforça isso, `required` e `pattern` fazem a validação nativa, e `aria-describedby` liga o campo à ajuda e ao parágrafo de erro (vazio até o JavaScript preenchê-lo). Para perguntas de várias respostas, o grupo recebe nome e a mensagem de erro própria:
```html
<!-- barbearia/index.html -->
<div class="campo" role="group" aria-labelledby="servicos-rotulo" aria-describedby="servicos-erro">
  <p class="rotulo" id="servicos-rotulo">O que você costuma fazer? <span aria-hidden="true">*</span></p>
  <div class="opcoes">
    <label class="opcao"><input type="checkbox" name="servicos" value="corte"> Corte</label>
    <label class="opcao"><input type="checkbox" name="servicos" value="barba"> Barba</label>
```
Agora o CSS. As cores e medidas ficam em variáveis (aula 3.5), o estado de erro é uma regra que reage ao atributo que o JavaScript escreve, e a opção marcada ganha destaque com `:has()`:
```css
/* barbearia/css/cadastro.css */
:root {
  --fundo: #14110f;
  --cartao: #1f1a17;
  --borda: #4a413b;
  --texto: #f3ece4;
  --destaque: #d9a441;
  --erro: #ff9b8f;
}
:focus-visible { outline: 3px solid var(--destaque); outline-offset: 2px; }
input[aria-invalid='true'], select[aria-invalid='true'], textarea[aria-invalid='true'] { border-color: var(--erro); }
.erro:empty { display: none; }
.opcao:has(input:checked) { border-color: var(--destaque); background: rgba(217, 164, 65, 0.12); }
```
Por fim o JavaScript. A base é a mesma da aula 5.4: a mensagem vem do tipo de erro que o navegador reporta, e as regras que o HTML não cobre entram por `setCustomValidity`, como a conferência da senha:
```js
// barbearia/js/cadastro.js
function validarCampo(campo) {
  // regras que o HTML sozinho não cobre entram como erro personalizado
  if (campo.name === 'confirmacao') {
    campo.setCustomValidity(campo.value !== formulario.senha.value ? 'As senhas não são iguais.' : '');
  }
  return mostrarErro(campo, campo.checkValidity() ? '' : mensagemDeErro(campo));
}
```
A máscara do telefone troca o que a pessoa digitou pelo formato `(11) 91234-5678`, mantendo só os dígitos como fonte da verdade:
```js
// barbearia/js/cadastro.js
formulario.telefone.addEventListener('input', (evento) => {
  const digitos = evento.target.value.replace(/\D/g, '').slice(0, 11);
  const ddd = digitos.slice(0, 2);
  const parteA = digitos.slice(2, 7);
  const parteB = digitos.slice(7);
  let texto = ddd ? `(${ddd}` : '';
  if (ddd.length === 2) texto += ') ' + parteA;
  if (parteB) texto += '-' + parteB;
  evento.target.value = texto;
});
```
O envio junta tudo. O `submit` é interceptado, todos os campos e o grupo de serviços são conferidos, o foco vai ao primeiro problema, e só então os dados são montados, sem a senha e a confirmação, e enviados:
```js
// barbearia/js/cadastro.js
formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const invalidos = campos.filter((campo) => !validarCampo(campo));
  const servicosOk = validarServicos();

  if (invalidos.length > 0 || !servicosOk) {
    const total = invalidos.length + (servicosOk ? 0 : 1);
    status.className = 'status status--erro';
    status.textContent = `Revise ${total} ${total === 1 ? 'campo' : 'campos'} antes de enviar.`;
    (invalidos[0] ?? servicos[0]).focus(); // leva o foco ao primeiro problema
    return;
  }
```
Quatro detalhes explicam por que ele parece profissional. O botão fica desabilitado durante o envio, para impedir clique duplo, e volta ao normal num bloco `finally`, mesmo se der erro. O resultado é anunciado numa região `role="status"`, então quem usa leitor de tela também fica sabendo. A senha tem um botão "Mostrar" com `aria-pressed`, porque ver o que digitou reduz erros em telas pequenas. E a força da senha é dita em palavras ("Senha fraca", "Senha forte"), nunca só com cor. Um limite precisa ficar claro: no site de exemplo não existe servidor, então `enviarCadastro` apenas simula uma espera. Num projeto real ela vira um `fetch` com `POST` (aula 5.5) e o servidor valida tudo de novo, guarda a senha com hash e só então responde.
**Contraexemplo:** Um cadastro de barbearia com doze campos obrigatórios (CPF, endereço completo, profissão, como conheceu), `placeholder` no lugar do rótulo, erros que aparecem todos juntos em um `alert()` e um botão "Enviar" que continua clicável enquanto a requisição está em andamento. O resultado típico é desistência no meio, cadastros duplicados e dados falsos, porque quem quer só marcar um corte não vai entregar o CPF para isso.

**Erro comum:** Tratar a validação do JavaScript como segurança. Ela é conforto: qualquer pessoa pode desligar o script ou chamar o endereço de envio direto. Outro erro frequente é mascarar com `type="number"` campos que não são quantidades, como telefone: o navegador passa a aceitar `e`, mostra setas de incremento e apaga zeros à esquerda. Para telefone, use `type="tel"`.

**Exercício de fixação:** Refaça o formulário da barbearia para o seu próprio cliente fictício (uma barbearia, um salão, uma clínica) em três arquivos, `index.html`, `css/cadastro.css` e `js/cadastro.js`, seguindo a ordem da aula: primeiro só HTML, depois CSS mobile-first, depois JavaScript. Requisitos: pelo menos um campo de cada tipo (texto, `tel`, `email`, `date`, `select`, caixas de seleção, `radio`, `textarea`, senha); `label` em todos; `autocomplete` correto; validação com `checkValidity()` e mensagens próprias; máscara de telefone; confirmação de senha; foco no primeiro erro; resultado anunciado em `role="status"`. Marco do projeto: publique a página no seu `meu-site` com o link no menu. Depois teste só com o teclado (Tab, Espaço, Enter), com o zoom em 200% e com a tela em 320 px de largura.
**Para ir além:** Leia no MDN os guias "Client-side form validation" e "HTML attribute: autocomplete", e as pesquisas de formulários do Baymard Institute (baymard.com). Como desafio, acrescente um segundo passo ("Escolha o horário") com uma barra de progresso acessível, ou salve o rascunho no `localStorage` para que quem fechou a aba sem querer não perca o que digitou (nunca guarde a senha).

---

# Módulo 6 — Performance, acessibilidade e publicação

## 6.1 Performance web: Core Web Vitals

**Objetivo:** Entender as três métricas que o Google usa para medir a experiência real de velocidade e estabilidade de uma página.

**Conceito central:** Core Web Vitals são um conjunto de três métricas definidas pelo Google para medir experiência de carregamento de forma centrada no usuário real, não apenas em números técnicos abstratos. LCP (Largest Contentful Paint) mede quanto tempo leva até o maior elemento visível da tela (geralmente uma imagem principal ou título grande) terminar de carregar — a referência de "bom" é até 2.5 segundos. INP (Interaction to Next Paint, que substituiu o antigo FID em 2024) mede a responsividade da página a interações do usuário — quanto tempo leva entre um clique e a página reagir visualmente a ele — com referência de bom abaixo de 200 milissegundos. CLS (Cumulative Layout Shift) mede a estabilidade visual — quanto os elementos da página "pulam" de posição durante o carregamento (o problema de imagens sem `width`/`height` visto na aula 2.3 é uma das causas mais comuns de CLS ruim) — com referência de bom abaixo de 0.1. Essas três métricas, juntas, são hoje um fator de ranking direto no Google, tornando performance não apenas uma questão de experiência, mas de SEO mensurável.

**Aprofundamento tático:** Meça Core Web Vitals regularmente usando o PageSpeed Insights (que combina dados de laboratório com dados reais de usuários do Chrome, quando disponíveis) em vez de confiar apenas na sensação subjetiva de "o site parece rápido no meu computador" — sua máquina de desenvolvimento, com conexão rápida, não representa a experiência real da maioria dos visitantes, especialmente em celular com conexão móvel mais lenta.

**Exemplo prático:** O Lighthouse (mobile, com rede e processador simulados como os de um celular simples) foi rodado na Casa Brasa por dois motivos: medir e achar o que o olho não vê. A primeira medição do cardápio trouxe um problema real:
```
Página      Desempenho   LCP    CLS     TBT      Observação
Início      99           1,1 s  0       100 ms   bom
Contato     100          0,9 s  0       0 ms     bom
Cardápio    80           0,9 s  0,451   0 ms     CLS ruim (limite recomendado: 0,1)
```
O CLS de 0,451 era um deslocamento de layout: o cardápio é desenhado por JavaScript depois que os dados chegam, então a seção de grãos, logo abaixo, "pulava" mais de 2000px para baixo quando os cards apareciam, e os filtros, escondidos até o JavaScript rodar, empurravam o texto ao surgir. A correção foi reservar o espaço em vez de esperar os dados:
```css
/* css/style.css */
.status-linha {
  min-height: 1.6em; /* reserva a linha de status para o texto não empurrar nada ao aparecer */
}

.reserva {
  min-height: 60vh; /* reserva a área da lista enquanto os dados chegam: evita o "pulo" do que vem abaixo */
}
```
Os filtros passaram a existir no HTML (escondidos por CSS só quando não há JavaScript), e a área da lista ganhou `min-height`. Depois da correção o cardápio foi de 80 para 100 em desempenho, e o CLS de 0,451 para 0. O resto da página já nascia otimizado, e vale conferir o porquê de cada item:
```html
<!-- index.html -->
<script src="js/main.js" defer></script>
```
`defer` não bloqueia a montagem da página; a imagem do topo tem `width`, `height` e `fetchpriority="high"` (aula 2.3), que fazem o navegador reservar o espaço e baixá-la primeiro; as fontes são as do sistema, sem arquivo para baixar; e a página inicial inteira transfere cerca de 15 KB no celular (HTML, CSS, JavaScript e a imagem em AVIF). Para medir o LCP direto no console, sem ferramenta:
```js
// estudo: mede o LCP no console do navegador
new PerformanceObserver((lista) => {
  const entradas = lista.getEntries();
  const lcp = entradas[entradas.length - 1];
  console.log('LCP:', Math.round(lcp.startTime), 'ms', lcp.element);
}).observe({ type: 'largest-contentful-paint', buffered: true });
```
Uma observação do próprio Lighthouse ficou sem correção de propósito: ele aponta ~170 ms de CSS bloqueando a renderização (dois arquivos, `tokens.css` e `style.css`). Em produção, uma etapa de build concatena os dois num só; num site pequeno como este, o ganho não compensa a complexidade.
**Contraexemplo:** Sites que investem pesado em SEO de conteúdo (palavras-chave, backlinks) mas ignoram Core Web Vitals competem em desvantagem contra concorrentes tecnicamente mais rápidos, mesmo com conteúdo de qualidade equivalente ou superior — desde que Core Web Vitals se tornaram fator de ranking, performance técnica deixou de ser "só uma boa prática" e passou a ter impacto direto e mensurável na posição de busca.

**Erro comum:** Otimizar Core Web Vitals olhando apenas para a média geral do site, sem segmentar por dispositivo — um site pode ter excelente performance em desktop (onde a equipe testa) e péssima performance em mobile (de onde vem a maior parte do tráfego real), porque os dois ambientes têm capacidade de processamento e velocidade de conexão muito diferentes.

**Exercício de fixação:** Rode o PageSpeed Insights em um site seu (ou de um projeto que você admire) e identifique qual das três métricas está pior, e qual elemento específico da página é o principal responsável por isso. Marco do projeto: rode o Lighthouse (mobile) em cada página de `meu-site`, anote desempenho, LCP, CLS e TBT numa tabela e corrija o pior item de cada uma. Se algum CLS passar de 0,1, procure o elemento que "pula" (aba Performance, Layout Shifts) e reserve o espaço dele.
**Para ir além:** Consulte a documentação oficial "web.dev/vitals" do Google, que detalha a metodologia exata de cada métrica e as técnicas de otimização recomendadas para cada uma.

---

## 6.2 Otimização de imagens e assets

**Objetivo:** Reduzir o peso de imagens, fontes e outros arquivos sem perder qualidade visual perceptível.

**Conceito central:** Imagens são, na maioria dos sites, o maior contribuinte para o peso total de bytes transferidos — otimizá-las é geralmente a alavanca de maior impacto sobre performance. Formatos modernos (WebP, e mais recentemente AVIF) comprimem com significativamente mais eficiência que JPEG ou PNG tradicionais, frequentemente reduzindo o tamanho de arquivo em 30-50% sem perda visível de qualidade. Compressão "lossy" (com perda) é adequada para a maioria das fotos, onde pequenas perdas de detalhe são imperceptíveis ao olho; compressão "lossless" (sem perda) é necessária para imagens onde precisão exata importa, como logotipos com texto pequeno. Fontes customizadas, se carregadas sem cuidado, também impactam performance — usar `font-display: swap` no `@font-face` garante que o texto apareça imediatamente com uma fonte de sistema enquanto a fonte customizada ainda carrega, em vez de deixar o texto invisível (o problema conhecido como "flash of invisible text") até a fonte estar pronta.

**Aprofundamento tático:** Antes de subir qualquer imagem ao projeto, passe por um processo mínimo: redimensione para o tamanho máximo real em que será exibida (nunca suba uma imagem de 4000px de largura para um espaço que exibe 800px), converta para WebP, e comprima com uma ferramenta de otimização (Squoosh.app é gratuita e roda no navegador). Limite o número de pesos e estilos de fonte customizada carregados — cada peso adicional (regular, bold, italic, cada um como arquivo separado) é um arquivo a mais para baixar; a maioria dos projetos precisa de no máximo 2-3 pesos.

**Exemplo prático:** As imagens da Casa Brasa são geradas por um script, e não exportadas à mão: a partir de um arquivo de origem, ele cria cada largura em três formatos. O coração do `ferramentas/gerar-imagens.mjs`:
```js
// ferramentas/gerar-imagens.mjs
import sharp from 'sharp';
...
const formatos = {
  avif: (img) => img.avif({ quality: 50 }),
  webp: (img) => img.webp({ quality: 75 }),
  jpg: (img) => img.jpeg({ quality: 78, mozjpeg: true }),
};
...
for (const { arquivo, base, larguras } of origens) {
  const svg = readFileSync(arquivo);
  for (const largura of larguras) {
    for (const [extensao, converter] of Object.entries(formatos)) {
      const destino = `img/${base}-${largura}.${extensao}`;
      const info = await converter(sharp(svg, { density: 144 }).resize({ width: largura })).toFile(destino);
```
E o resultado medido para a imagem do topo (cada coluna é uma largura, e cada linha, um formato):
```
Formato   480 px    960 px    1600 px
AVIF      2,8 KB    5,1 KB    8,8 KB
WebP      2,9 KB    6,5 KB    12,5 KB
JPEG      5,9 KB    12,3 KB   22,4 KB
```
No tamanho de 1600px, o AVIF pesa 61% menos que o JPEG e o WebP, 44% menos; e uma tela de celular recebe o arquivo de 960px (5,1 KB em AVIF), e não o de 1600px, graças ao `srcset` da aula 2.3. Para a sua própria imagem, o procedimento é o mesmo: reduza para o tamanho em que ela é exibida (no máximo o dobro, para telas de alta densidade) e nunca aumente uma imagem pequena; gere as larguras que o `srcset` precisa; comprima com qualidade entre 50 e 80, conferindo a olho; e guarde o original grande fora da pasta publicada. O script mostra o princípio da automação: quando a imagem de origem muda, um comando recria todas as versões, sem esquecer nenhuma. Ilustrações e logos, como o `logo.svg` do projeto (327 bytes), devem ser SVG: vetor escala sem perder nitidez e quase não pesa. Por fim, arquivos de imagem raramente mudam, então podem ficar no cache do navegador por um ano (`Cache-Control: public, max-age=31536000, immutable`), configuração que aparece no `vercel.json` da aula 6.5. O Squoosh (squoosh.app) faz o mesmo no navegador, uma imagem por vez, se você preferir uma ferramenta visual.
**Contraexemplo:** É comum encontrar sites onde a imagem de fundo do cabeçalho (hero) tem resolução e peso de uma foto pronta para impressão profissional, quando a tela do usuário nunca vai exibir mais que 1920px de largura — o excesso de resolução é peso desperdiçado, baixado inteiramente pelo usuário sem nenhum benefício visual correspondente.

**Erro comum:** Carregar todas as fontes de um projeto de design (às vezes seis ou mais pesos diferentes de uma família) sem revisar quais são realmente usadas na versão final — cada peso não utilizado ainda é baixado pelo navegador se declarado no CSS, mesmo que nunca apareça visualmente na página.

**Exercício de fixação:** Pegue três imagens de um projeto seu, meça o peso atual de cada uma, e otimize-as (redimensionar para o tamanho real de exibição, converter para WebP, comprimir) usando o Squoosh — compare o peso antes e depois. Marco do projeto: gere, para a imagem principal de `meu-site`, versões em AVIF, WebP e JPEG em duas ou três larguras (com o script do exemplo ou com o Squoosh), monte o `<picture>` com `srcset` e meça o peso antes e depois. Registre a economia em porcentagem.
**Para ir além:** Explore o Squoosh.app (ferramenta do Google Chrome Labs) em detalhe, testando diferentes níveis de compressão para entender o ponto de equilíbrio entre peso de arquivo e qualidade visual perceptível.

---

## 6.3 Acessibilidade (WCAG) na prática

**Objetivo:** Consolidar, em um checklist prático, os princípios de acessibilidade já vistos ao longo do curso.

**Conceito central:** A WCAG (Web Content Accessibility Guidelines) organiza acessibilidade em quatro princípios, conhecidos pelo acrônimo POUR: Perceptível (a informação deve estar disponível de forma que qualquer sentido consiga perceber — texto alternativo para imagens, legendas para vídeo), Operável (a interface deve ser utilizável por diferentes formas de interação — teclado, não apenas mouse ou toque), Compreensível (conteúdo e operação da interface devem ser claros e previsíveis) e Robusto (o conteúdo deve funcionar de forma confiável em diferentes tecnologias assistivas, atuais e futuras). Os níveis de conformidade A, AA e AAA representam rigor crescente — AA é o padrão mais comumente exigido, tanto por boas práticas de mercado quanto por legislação em diversos países (incluindo, no Brasil, a Lei Brasileira de Inclusão, que exige acessibilidade em serviços digitais de diversos setores). Acessibilidade não é um recurso "extra" adicionado no fim do projeto — como este curso mostrou desde o Módulo 1, ela nasce de decisões tomadas em cada camada: HTML semântico, contraste de cor adequado, navegação por teclado funcional, formulários com labels corretos.

**Aprofundamento tático:** Rode um checklist mínimo antes de considerar qualquer página pronta: (1) toda a página é navegável usando apenas o teclado (Tab, Shift+Tab, Enter, Esc), sem nenhuma armadilha de foco? (2) toda imagem com informação relevante tem `alt` descritivo? (3) todo texto tem contraste suficiente contra seu fundo (WCAG AA)? (4) todo campo de formulário tem label associado corretamente? (5) a página tem hierarquia de cabeçalhos lógica, sem pular níveis?

**Exemplo prático:** A acessibilidade da Casa Brasa foi verificada em três camadas, porque nenhuma ferramenta sozinha enxerga tudo. A primeira é automática, com o axe-core, que você pode rodar no console de qualquer página:
```js
// estudo: rodar o axe-core na página (depois de carregar o axe.min.js)
const resultado = await axe.run(document, {
  runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
});
console.table(resultado.violations.map((v) => ({ regra: v.id, impacto: v.impact, elementos: v.nodes.length })));
```
Rodado nas cinco páginas, nos temas claro e escuro, ele terminou em zero violações; e o Lighthouse deu 100 em acessibilidade. Mas o caminho até lá teve um apontamento real: na primeira versão do cardápio, o axe acusou `heading-order` (os cards, que são `<h3>`, vinham logo depois do `<h1>`, sem um `<h2>`). A correção foi um título que só leitores de tela enxergam:
```html
<!-- cardapio.html -->
<h2 class="sr-only">Itens do cardápio</h2>
```
A segunda camada é o teclado, e o site foi desenhado para ele desde o CSS: foco sempre visível, link para pular o menu e uma classe para texto só para leitores de tela.
```css
/* css/style.css */
:focus-visible {
  outline: 3px solid var(--cor-primaria);
  outline-offset: 3px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
```
O teste de teclado é este roteiro, sem tocar no mouse: Tab percorre os elementos na ordem em que aparecem na tela; o foco é sempre visível; o link "Pular para o conteúdo" aparece no primeiro Tab; o menu abre com Enter e fecha com Esc devolvendo o foco; o diálogo prende o foco e fecha com Esc; e é possível preencher e enviar o formulário inteiro. A terceira camada é um leitor de tela (NVDA no Windows, VoiceOver no Mac), para ouvir se os rótulos, os erros e as mudanças de estado (`role="status"`) fazem sentido falados. Ferramentas automáticas pegam em torno de um terço dos problemas de acessibilidade, e o que sobra, como a qualidade de um `alt` ou a ordem lógica de leitura, só uma pessoa avalia. Também entram no que o site cuida: contraste calculado (aula 1.6), alvos de toque de 44px (aula 4.5), movimento reduzido (aula 3.6) e erros que não dependem só de cor (aula 2.2).
**Contraexemplo:** Elementos clicáveis construídos com `<div onclick="...">` em vez de `<button>` ou `<a>` não recebem foco de teclado automaticamente e não respondem a Enter/Espaço sem JavaScript adicional específico para simular esse comportamento — um problema evitável desde a aula 2.1, escolhendo a tag semântica correta desde o início.

**Erro comum:** Tratar acessibilidade como uma auditoria final feita com uma ferramenta automatizada (como o Lighthouse) e considerar "resolvida" assim que a pontuação numérica melhora — ferramentas automatizadas capturam talvez 30-40% dos problemas reais de acessibilidade; testes manuais com teclado e leitor de tela continuam sendo necessários para os demais.

**Exercício de fixação:** Navegue uma página sua inteira usando apenas o teclado (sem tocar no mouse) e documente cada ponto onde você ficou "preso" ou perdeu a noção de qual elemento estava focado. Marco do projeto: rode o axe-core em cada página de `meu-site` (nos dois temas, se tiver) e corrija todas as violações; depois faça o roteiro de teclado completo e ouça a página inicial com um leitor de tela por dois minutos, anotando o que soou estranho.
**Para ir além:** Consulte o "WCAG 2.1 Quick Reference" do W3C (filtrável por nível de conformidade), e experimente navegar a web inteira por alguns minutos usando um leitor de tela real (NVDA, gratuito, no Windows) para sentir a experiência diretamente.

---

## 6.4 Testes cross-browser e responsivo

**Objetivo:** Garantir que o site funciona corretamente em diferentes navegadores e dispositivos reais, não apenas no ambiente de desenvolvimento.

**Conceito central:** Navegadores diferentes (Chrome, Safari, Firefox, Edge) implementam padrões web com pequenas diferenças de comportamento — uma propriedade CSS relativamente nova pode ter suporte completo no Chrome e suporte parcial ou ausente no Safari, por exemplo. Testar exclusivamente no navegador de desenvolvimento (geralmente Chrome, o mais usado por desenvolvedores) cria um ponto cego real: funcionalidades que parecem perfeitas podem quebrar silenciosamente para uma parcela significativa dos usuários que navegam em outro navegador. Sites como o "Can I Use" (caniuse.com) mostram, para qualquer funcionalidade CSS ou JavaScript, exatamente quais navegadores e versões a suportam, permitindo decidir conscientemente se vale a pena usar um recurso mais recente (com fallback para navegadores antigos) ou evitá-lo. Safari, em particular, historicamente atrasa a adoção de algumas funcionalidades web modernas em relação ao Chrome, tornando-o um dos navegadores mais importantes de testar especificamente, especialmente considerando o predomínio de iPhones em determinados mercados.

**Aprofundamento tático:** Estabeleça uma lista mínima de navegadores e dispositivos para testar antes de publicar qualquer projeto: pelo menos Chrome e Safari (cobrindo tanto motores de renderização Blink quanto WebKit), em desktop e em pelo menos um dispositivo mobile real (não apenas o modo de emulação do DevTools, que simula tamanho de tela mas não o comportamento real de toque e performance do dispositivo).

**Exemplo prático:** O site da Casa Brasa foi escrito para funcionar em qualquer navegador moderno e para degradar bem nos que não conhecem um recurso. Dois exemplos do `js/main.js` e do HTML mostram a técnica, a detecção de recurso em vez de detecção de navegador:
```js
// js/main.js
if (dialogo && abrirDialogo && typeof dialogo.showModal === 'function') {
  abrirDialogo.hidden = false; // sem suporte a <dialog>, o botão nem aparece
```
```html
<!-- index.html -->
<picture>
  <source type="image/avif" srcset="img/hero-480.avif 480w, img/hero-960.avif 960w, img/hero-1600.avif 1600w" sizes="(min-width: 64em) 36rem, 100vw">
  <source type="image/webp" srcset="img/hero-480.webp 480w, img/hero-960.webp 960w, img/hero-1600.webp 1600w" sizes="(min-width: 64em) 36rem, 100vw">
```
E para recursos de CSS cuja ausência não atrapalha, a melhoria progressiva dispensa até a condição, porque o navegador ignora o que não entende:
```css
/* estudo: melhoria progressiva com @supports */
.card { background: var(--cor-superficie); }

@supports (backdrop-filter: blur(4px)) {
  .site-header { backdrop-filter: blur(4px); }
}
```
No site, `text-wrap: balance` nos títulos segue a mesma lógica: se o navegador não conhece, a quebra de linha fica normal e ninguém percebe falta nenhuma. A matriz de testes que você deve cumprir antes de publicar:
```
Navegador                  Larguras              O que conferir
Chrome (Windows ou Android) 375, 768, 1440       layout, menu, filtros, formulário, diálogo
Safari (iPhone)             375                  diálogo, foco, campos de formulário, rolagem
Firefox                     768, 1440            layout, tema escuro, mensagens de validação
Teclado (qualquer um)       -                    roteiro da aula 6.3
JavaScript desligado        375                  menu aberto, filtros ocultos, aviso de noscript
Rede lenta (Slow 4G)        375                  cardápio com estado de carregamento
```
Para consultar o suporte de um recurso antes de usá-lo, use o MDN (a tabela de compatibilidade no fim de cada página) ou o caniuse.com: se menos de 95% do seu público o suporta, planeje uma alternativa. Uma honestidade necessária: os testes automáticos feitos para este curso (axe, Lighthouse e os de comportamento) rodaram em Chromium; Safari e Firefox ficam para a sua matriz, de preferência em aparelhos reais ou em um serviço como o BrowserStack. A emulação de dispositivo do DevTools ajuda com o tamanho da tela, mas não reproduz as diferenças de motor entre navegadores.
**Contraexemplo:** Times que testam exclusivamente no Chrome, em uma única resolução de tela de desktop grande (1920px), frequentemente só descobrem problemas de layout ou funcionalidade quebrada depois que usuários reais reportam — quando o teste em múltiplos navegadores e tamanhos de tela reais, antes de publicar, teria identificado o mesmo problema em minutos.

**Erro comum:** Confiar apenas no modo de emulação de dispositivo do Chrome DevTools como substituto completo de teste em dispositivo real — a emulação simula corretamente o tamanho de tela, mas não replica com precisão a performance real, o comportamento de toque, nem eventuais diferenças de renderização específicas do navegador mobile real (Safari no iOS, por exemplo, é significativamente diferente do Chrome mesmo em modo de emulação "Safari" no DevTools).

**Exercício de fixação:** Abra um projeto seu em pelo menos dois navegadores diferentes (por exemplo, Chrome e Safari, ou Chrome e Firefox) e compare visualmente lado a lado, procurando ativamente por qualquer diferença de espaçamento, fonte ou comportamento. Marco do projeto: execute a matriz de testes acima em `meu-site` (pelo menos Chrome, um segundo navegador, 375px, teclado e JavaScript desligado) e registre o que falhou. Para cada falha, aplique detecção de recurso ou melhoria progressiva em vez de remover o recurso.
**Para ir além:** Explore o "Can I Use" (caniuse.com) em detalhe, e pesquise sobre BrowserStack, ferramenta paga (com plano gratuito limitado) que permite testar em navegadores e dispositivos reais remotamente sem precisar possuir fisicamente cada aparelho.

---

## 6.5 Deploy: domínio, hospedagem e CI/CD (Vercel/Netlify) *(aula avançada)*

**Objetivo:** Entender o caminho técnico entre "site pronto no computador" e "site acessível publicamente por um domínio real".

**Conceito central:** Publicar um site envolve três peças que frequentemente se confundem para quem está começando: o domínio (o endereço, como "meusite.com.br", registrado junto a um registrador como Registro.br) é apenas um "apelido" legível que aponta para um endereço técnico real; a hospedagem é onde os arquivos do site efetivamente residem e são servidos ao mundo; e o DNS (Domain Name System) é o sistema que traduz o domínio legível para o endereço técnico da hospedagem, através de registros configurados no painel do domínio. Plataformas modernas como Vercel e Netlify simplificaram drasticamente esse processo para sites estáticos ou baseados em frameworks modernos: conectando o repositório de código (geralmente no GitHub) diretamente à plataforma, cada alteração enviada (`git push`) dispara automaticamente um novo deploy — esse fluxo automatizado é chamado CI/CD (Continuous Integration/Continuous Deployment), e elimina a necessidade de upload manual de arquivos via FTP, prática comum e mais propensa a erro em décadas anteriores da web.

**Aprofundamento tático:** Ao configurar um domínio próprio para um projeto hospedado em Vercel ou Netlify, o fluxo típico é: registrar o domínio em um registrador (Registro.br para domínios .com.br, ou outros para domínios internacionais), e então adicionar os registros DNS fornecidos pela plataforma de hospedagem no painel do domínio — a propagação desses registros pelo mundo pode levar de minutos a algumas horas, então testar imediatamente após configurar nem sempre reflete o resultado final.

**Exemplo prático:** Publicar a Casa Brasa são três etapas: colocar o código num repositório, conectá-lo a uma hospedagem e ajustar o domínio. O repositório, no terminal, a partir da pasta do site:
```bash
# estudo: do site local ao repositório no GitHub
git init
git add .
git commit -m "feat: primeira versão do site"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/casa-brasa.git
git push -u origin main
```
Na Vercel (ou na Netlify), você escolhe "importar projeto do GitHub", seleciona o repositório e confirma; como o site é só HTML, CSS e JavaScript, não há comando de build nem pasta de saída (a raiz do repositório já é o site). A cada `git push` na branch `main`, a hospedagem publica sozinha a nova versão em segundos, e cada branch ganha um endereço de visualização antes de entrar no ar. O arquivo `vercel.json` do projeto configura dois cuidados de produção:
```json
// vercel.json
{
  "headers": [
    {
      "source": "/img/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
```
As imagens ganham cache de um ano (o navegador não as baixa de novo), e todas as páginas ganham dois cabeçalhos de segurança simples. Para que um erro não vá ao ar, uma verificação automática no repositório (arquivo na raiz do seu projeto, em `.github/workflows/verificar.yml`) valida o HTML a cada envio:
```yaml
# estudo: .github/workflows/verificar.yml, valida o HTML a cada push
name: Verificar
on: [push, pull_request]
jobs:
  html:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npx --yes html-validate "*.html"
```
Para usar um domínio próprio, compre o domínio num registrador, adicione-o no painel da hospedagem e crie no DNS os registros que ela indicar (um registro `A` ou `CNAME` para o domínio e outro para o `www`; os valores exatos aparecem no painel e podem mudar, então copie de lá). A hospedagem emite o certificado HTTPS sozinha. Depois do primeiro deploy, a lista de conferência é: remover `<meta name="robots" content="noindex">` de cada página (ele existe aqui só porque o site é de exemplo), trocar `casabrasa.example` pelo seu domínio no canonical, nas etiquetas Open Graph, no `sitemap.xml` e no `robots.txt`, abrir o endereço no celular e rodar o Lighthouse de novo, já no endereço público. Deploy bem-sucedido é isto: qualquer pessoa abre o seu site e ele funciona.
**Contraexemplo:** Fluxos antigos de publicação via FTP manual (arrastar arquivos atualizados para um servidor via um cliente FTP) são propensos a erro humano — esquecer de subir um arquivo alterado, subir uma versão desatualizada por engano — problemas que o deploy automatizado via Git elimina, porque o que está no repositório é sempre, por definição, o que será publicado.

**Erro comum:** Confundir "comprar um domínio" com "ter um site no ar" — um domínio sozinho, sem hospedagem configurada e sem os registros DNS apontando corretamente, não exibe nada; essa confusão é comum entre quem está publicando o primeiro projeto.

**Exercício de fixação:** Suba um projeto HTML/CSS/JS simples a um repositório no GitHub e conecte-o à Vercel ou Netlify (ambas com planos gratuitos generosos para projetos pessoais), publicando-o com uma URL gratuita da própria plataforma (sem precisar comprar domínio ainda) — depois faça uma pequena alteração e observe o deploy automático acontecer. Marco do projeto: publique `meu-site` (repositório no GitHub conectado à Vercel ou à Netlify), faça uma alteração, dê `git push` e confirme que ela chega ao ar sozinha. Depois execute a lista de conferência pós-deploy e guarde o endereço público: ele é a primeira peça do seu portfólio.
**Para ir além:** Explore a documentação oficial da Vercel sobre "Custom Domains" para entender o processo completo de conectar um domínio próprio, e pesquise sobre a diferença entre hospedagem de site estático e hospedagem que exige servidor (necessária para certas funcionalidades de backend).

---

## 6.6 SEO técnico para sites *(aula avançada)*

**Objetivo:** Aplicar, de forma técnica e sistemática, os fundamentos de SEO on-page já vistos ao longo do curso.

**Conceito central:** SEO técnico é a camada de otimização que garante que buscadores consigam efetivamente encontrar, entender e indexar o conteúdo de um site — complementando (não substituindo) o SEO on-page de conteúdo já visto na aula 2.6. Um arquivo `sitemap.xml` lista todas as páginas importantes do site, facilitando que buscadores as descubram sem depender apenas de seguir links internamente; um arquivo `robots.txt` instrui quais partes do site buscadores podem ou não rastrear. Dados estruturados (Schema.org, geralmente implementados via JSON-LD) são um vocabulário padronizado que descreve explicitamente o tipo de conteúdo de uma página (um produto, um artigo, uma receita, um evento) de forma que buscadores possam exibir resultados enriquecidos (rich snippets) — como estrelas de avaliação, preço, ou disponibilidade diretamente no resultado de busca, sem precisar visitar a página. URLs canônicas (`<link rel="canonical">`) resolvem o problema de conteúdo duplicado acessível por mais de um endereço, informando ao buscador qual versão é a "oficial" a ser indexada.

**Aprofundamento tático:** Ao publicar qualquer site novo, garanta minimamente: um `sitemap.xml` gerado (muitos frameworks modernos, incluindo Next.js, geram isso automaticamente), meta tags Open Graph (`og:title`, `og:description`, `og:image`) para que links compartilhados em redes sociais exibam prévia visual correta, e verificação de indexação através do Google Search Console, ferramenta gratuita que mostra exatamente como o Google enxerga o site, incluindo erros de rastreamento que não são visíveis de nenhuma outra forma.

**Exemplo prático:** O SEO técnico da Casa Brasa se resume a quatro arquivos e blocos que dizem aos buscadores o que existe e o que ele é. Os dois arquivos da raiz do site:
```
# robots.txt
User-agent: *
Allow: /

Sitemap: https://casabrasa.example/sitemap.xml
```
```xml
<!-- sitemap.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://casabrasa.example/</loc></url>
  <url><loc>https://casabrasa.example/cardapio.html</loc></url>
```
E os dados estruturados da página inicial, que descrevem a cafeteria em um formato que o Google entende:
```html
<!-- index.html -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "name": "Casa Brasa",
  ...
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "07:00", "closes": "19:00" },
```
O `robots.txt` diz o que os robôs podem rastrear e aponta para o `sitemap.xml`, que lista as páginas importantes; o `canonical` de cada página (aula 1.3) evita conteúdo duplicado; e o JSON-LD do tipo `CafeOrCoffeeShop` informa nome, endereço e horário em formato estruturado, o que pode alimentar o cartão do negócio no Google. Páginas que não existem devem responder com um código 404 e uma página própria: o `404.html` do projeto cumpre esse papel (Vercel, Netlify e GitHub Pages o servem automaticamente). Depois de publicar, o roteiro é: cadastrar o site no Google Search Console, enviar o endereço do `sitemap.xml`, testar os dados estruturados na ferramenta Teste de Resultados Relevantes do Google e acompanhar quais páginas foram indexadas. Atenção a um detalhe do site de exemplo: o Lighthouse dá 69 em SEO porque a auditoria "página não rastreável" falha, de propósito, já que as páginas têm `noindex` e a plataforma do curso bloqueia `/exemplos/` no `robots.txt`; rodando sem essa auditoria, todas as demais passam e a nota é 100. No seu site real, sem o `noindex`, ela passa também. Dados estruturados com informações falsas violam as diretrizes do Google, então os do exemplo (endereço e telefone fictícios, domínio `.example`) existem só para estudo.
**Contraexemplo:** Sites tecnicamente bem construídos, mas sem nenhum arquivo `sitemap.xml` e com páginas órfãs (não linkadas de nenhum outro lugar do site), podem ter conteúdo relevante que o Google simplesmente nunca descobre — não por penalização, mas por ausência total de caminho de descoberta.

**Erro comum:** Bloquear acidentalmente páginas importantes no `robots.txt` (uma regra `Disallow: /` genérica, por exemplo, esquecida de um ambiente de testes) — um erro de configuração simples que pode remover o site inteiro dos resultados de busca sem nenhum aviso óbvio, até que alguém note a queda de tráfego.

**Exercício de fixação:** Verifique se um site seu tem `sitemap.xml` e `robots.txt` configurados corretamente (acessando `/sitemap.xml` e `/robots.txt` diretamente no navegador), e cadastre-o no Google Search Console se ainda não estiver, verificando quantas páginas estão de fato indexadas. Marco do projeto: crie `robots.txt`, `sitemap.xml`, `404.html` e o JSON-LD do tipo do seu negócio em `meu-site`, publique, cadastre o site no Search Console e envie o sitemap. Valide o JSON-LD na ferramenta de teste de resultados relevantes e corrija os avisos.
**Para ir além:** Consulte o Google Search Central (documentação oficial de SEO do Google) e explore o "Rich Results Test", ferramenta gratuita do Google que valida se dados estruturados Schema.org estão implementados corretamente.

---

# Módulo 7 — Estratégia avançada e carreira

## 7.1 Design systems em escala e Figma-to-code

**Objetivo:** Entender como design systems maduros conectam diretamente o trabalho de design ao código, reduzindo retrabalho de tradução manual.

**Conceito central:** Em produtos maduros, o design system (visto de forma introdutória na aula 4.4) evolui de uma biblioteca de componentes no Figma para uma infraestrutura compartilhada entre design e engenharia: os mesmos tokens (cores, espaçamentos, tipografia) definidos no Figma são exportados e sincronizados diretamente com as variáveis CSS ou variáveis de tema usadas no código, eliminando a etapa manual (e propensa a erro) de um desenvolvedor "adivinhar" o valor hexadecimal exato de uma cor olhando o design. Ferramentas de "Figma-to-code" (incluindo a própria funcionalidade de inspeção do Figma, que gera CSS diretamente de qualquer elemento selecionado, e plugins mais avançados que geram componentes React ou HTML completos) reduzem — mas não eliminam completamente — a distância entre a intenção de design e a implementação real; ainda exigem revisão humana, especialmente para comportamento responsivo e interatividade, que ferramentas automatizadas historicamente têm dificuldade de inferir corretamente a partir de um design estático.

**Aprofundamento tático:** Ao trabalhar em um projeto com design system estabelecido, priorize sempre usar o token ou componente já existente antes de criar um novo valor ou elemento visual do zero — mesmo quando a diferença pareça pequena ("esse cinza está quase igual ao cinza do sistema, mas um pouco diferente"), pequenas variações não documentadas acumuladas ao longo do tempo são exatamente o que corrói a consistência de um design system maduro.

**Exemplo prático:** Na Casa Brasa, o arquivo `css/tokens.css` não é escrito à mão: ele é gerado a partir de uma fonte única, `ferramentas/tokens.json`, que é o mesmo formato que uma ferramenta de design consegue exportar.
```json
// ferramentas/tokens.json
{
  "cor": {
    "claro": {
      "fundo": "#FFF8F0",
      "primaria": "#8A3B12",
```
Um script de poucas linhas transforma cada grupo em variáveis CSS:
```js
// ferramentas/tokens-para-css.mjs
const bloco = (prefixo, grupo) => Object.entries(grupo).map(([nome, valor]) => `  --${prefixo}-${nome}: ${valor};`);

const claro = bloco('cor', tokens.cor.claro);
const escuro = bloco('cor', tokens.cor.escuro);
```
O resultado, no topo do arquivo gerado, avisa quem abrir:
```css
/* css/tokens.css */
/* GERADO por ferramentas/tokens-para-css.mjs a partir de tokens.json. Não edite à mão. */
:root {
  --cor-fundo: #FFF8F0;
  --cor-primaria: #8A3B12;
```
A função `bloco` percorre um grupo do JSON (`{ fundo: '#FFF8F0' }`) e devolve linhas no formato `--cor-fundo: #FFF8F0;`; os grupos `claro` e `escuro` viram, respectivamente, o `:root` normal e o bloco de `prefers-color-scheme: dark`. Rodar `node ferramentas/tokens-para-css.mjs` reescreve o arquivo inteiro em milissegundos, então mudar a cor da marca é editar uma linha do JSON e rodar o comando. O fluxo que isso habilita entre design e código é este: no Figma, os valores vivem em Variables (uma coleção para cor, com os modos Claro e Escuro, outra para espaço e outra para tamanho de texto); um plugin como o Tokens Studio ou a API do Figma exporta as variáveis em JSON; o arquivo vai para o repositório, o script gera o CSS e o componente continua lendo `var(--cor-primaria)`. Os nomes precisam ser os mesmos nos dois lados, e é essa disciplina de nomes (aula 3.5) que faz o sistema funcionar. Para garantir que ninguém edite o arquivo gerado por engano, uma verificação no processo de integração contínua falha se o CSS versionado diferir do que o script produz:
```bash
# estudo: falha se o tokens.css foi editado à mão
node ferramentas/tokens-para-css.mjs && git diff --exit-code css/tokens.css
```
Esse esquema compensa quando há mais de uma pessoa ou mais de um produto usando os mesmos valores. Num projeto de uma pessoa só, o `tokens.css` manual da aula 3.5 é suficiente; o importante é a regra: cada valor de design tem uma única fonte.
**Contraexemplo:** Times onde design e código evoluem de forma desconectada — o Figma é atualizado, mas o código não é revisado contra ele com regularidade — acumulam "drift" (desvio) visual ao longo do tempo: o produto real, em produção, gradualmente deixa de corresponder ao que está documentado no Figma, e ninguém tem certeza de qual dos dois é a "fonte da verdade" real.

**Erro comum:** Tratar a exportação Figma-to-code como um processo totalmente automatizado e confiável sem revisão — o código gerado automaticamente frequentemente ignora nuances de responsividade, acessibilidade semântica e performance que exigem julgamento humano, e publicar esse código sem revisão é um risco real de qualidade.

**Exercício de fixação:** Se você tem acesso ao Figma, selecione um componente qualquer e use o painel de inspeção (Inspect) para ver o CSS gerado automaticamente — compare com como você mesmo escreveria esse CSS manualmente, e identifique diferenças. Marco do projeto: crie `ferramentas/tokens.json` para `meu-site` com cores (claro e escuro), espaços e tamanhos, escreva o script que gera `css/tokens.css` e confirme que rodar o script duas vezes produz o mesmo arquivo. Troque uma cor no JSON e veja o site inteiro mudar.
**Para ir além:** Explore a documentação sobre "Variables" no Figma (a funcionalidade nativa de design tokens) e pesquise sobre ferramentas como Tokens Studio, que expandem essa sincronização entre design e código.

---

## 7.2 IA no fluxo de web design (geração, código assistido)

**Objetivo:** Integrar ferramentas de IA generativa ao fluxo de trabalho de web design como acelerador — sem abdicar do julgamento aprendido ao longo do curso.

**Conceito central:** Ferramentas de IA aplicadas a web design operam hoje em duas frentes principais: geração de código assistida (assistentes de IA integrados a editores de código, capazes de escrever HTML/CSS/JS a partir de descrição em linguagem natural ou de completar trechos de código) e geração de design visual (ferramentas que produzem layouts, variações de componente, ou até protótipos completos a partir de um prompt de texto). O ganho real dessas ferramentas está em velocidade de primeira versão e redução de trabalho repetitivo (escrever o esqueleto de um componente comum, gerar variações de um layout para escolher entre elas) — não em substituir o julgamento sobre hierarquia, usabilidade e acessibilidade construído ao longo deste curso. Um código gerado por IA que "parece funcionar" visualmente pode conter os mesmos problemas estruturais discutidos em módulos anteriores (HTML não semântico, contraste insuficiente, ausência de labels em formulários) — a IA aprendeu a partir de código real da internet, que inclui tanto boas quanto más práticas, sem necessariamente distinguir entre elas de forma consistente.

**Aprofundamento tático:** Use IA generativa como ponto de partida acelerado, nunca como entrega final sem revisão — depois de gerar código ou design com IA, rode o mesmo checklist de qualidade que se aplicaria a qualquer trabalho humano: a estrutura HTML é semântica? O contraste passa WCAG AA? A hierarquia visual comunica a ordem de importância correta? Formulários têm labels? Trate a IA como um assistente júnior rápido, cujo trabalho sempre passa por revisão de alguém que entende os princípios — exatamente o papel que este curso construiu.

**Exemplo prático:** A IA rende mais quando recebe o contexto do projeto e restrições que você consegue verificar. Este é um pedido para um componente novo da Casa Brasa, um card de depoimento:
```
Crie um card de depoimento para o site da Casa Brasa.

Contexto: HTML semântico e CSS puro, sem frameworks. Use APENAS as variáveis de
css/tokens.css (--cor-*, --espaco-*, --texto-*, --raio-*, --sombra-*) e as classes
que já existem (.card, .badge).

Requisitos: <figure> com <blockquote> e <figcaption>; contraste AA nos dois temas
(claro e escuro); funciona de 320px a 1440px; sem JavaScript; sem fontes, ícones ou
imagens externas.

Entregue só o HTML e o CSS novo, com no máximo 25 linhas.
```
O que a IA devolve é um rascunho, e a revisão é o seu trabalho. Uma verificação automática barata, que pega o erro mais comum em código gerado (cores soltas em vez de tokens), cabe em cinco linhas:
```js
// estudo: acusa cores soltas (hex) fora de tokens.css, erro comum em código gerado por IA
import { readFileSync } from 'node:fs';

const css = readFileSync('css/style.css', 'utf-8');
const soltas = css.match(/#[0-9a-fA-F]{3,8}\b/g) ?? [];
console.log(soltas.length === 0 ? 'ok: nenhuma cor solta' : `cores soltas: ${[...new Set(soltas)].join(', ')}`);
```
E a lista de revisão que se aplica a qualquer saída de IA, com as ferramentas que você já tem do curso:
```
Verificação                         Como
Usa só tokens e classes do projeto  script acima + leitura do diff
HTML semântico (figure, blockquote) revisar tags; rodar o axe-core (aula 6.3)
Contraste nos dois temas            calculadora da aula 1.6 e DevTools (emular tema escuro)
Funciona em 320px e 1440px          barra de dispositivos do DevTools
Nada externo                        aba Network: nenhuma requisição a outro domínio
Sem excesso                         comparar com o limite de linhas pedido
```
O que torna o pedido bom: ele diz o contexto (o que existe e o que não pode mudar), as restrições mensuráveis (tokens, tamanhos de tela, contraste) e o formato de entrega, em vez de "faça um card bonito". O que a IA costuma errar nesse tipo de tarefa: inventar valores em vez de usar os seus tokens, usar `<div>` onde existe uma tag semântica, esquecer o estado de foco e o tema escuro, e produzir texto de interface genérico (reescreva com as regras da aula 4.6). Regras de uso: você responde pelo que publica, então leia cada linha; não cole dados de clientes nem senhas em ferramentas externas; e confira a licença de qualquer imagem ou trecho que a ferramenta traga.
**Contraexemplo:** Publicar diretamente código gerado por IA sem nenhuma revisão é uma prática cada vez mais comum e arriscada — projetos assim frequentemente acumulam os mesmos problemas de acessibilidade e semântica vistos em código humano descuidado, apenas gerados em maior volume e mais rapidamente, tornando a auditoria posterior mais trabalhosa, não menos.

**Erro comum:** Depender de IA para gerar código antes de entender os fundamentos que este curso cobriu — sem essa base, é impossível avaliar criticamente se o código gerado está correto, ou apenas "parece" correto visualmente na primeira olhada, sem revisão real de estrutura e acessibilidade.

**Exercício de fixação:** Gere um componente simples (um card de produto, por exemplo) usando uma ferramenta de IA de sua escolha, e audite o resultado usando os critérios das aulas 2.1 (semântica) e 6.3 (acessibilidade) — documente o que precisou ser corrigido. Marco do projeto: escreva para `meu-site` um pedido de componente novo com contexto, restrições mensuráveis e formato de entrega, gere o rascunho com uma ferramenta de IA e passe-o pela lista de revisão (inclusive a verificação de cores soltas). Anote o que precisou corrigir à mão.
**Para ir além:** Acompanhe a Skill "product-self-knowledge" e a documentação oficial de assistentes de IA de código para entender as capacidades e limitações específicas de cada ferramenta, que evoluem rapidamente.

---

## 7.3 Tendências de design (2026) e o que não muda

**Objetivo:** Diferenciar tendências estéticas passageiras de princípios fundamentais que seguem válidos independente da moda visual do momento.

**Conceito central:** Tendências visuais em web design mudam em ciclos relativamente curtos — o "flat design" dos anos 2010, o "neumorfismo" de curta duração, o "glassmorphism" mais recente, cada um com seu momento de popularidade e posterior arrefecimento. O que não muda, e é exatamente o conteúdo dos Módulos 1 a 6 deste curso, são os princípios fundamentais: hierarquia visual clara, contraste adequado, usabilidade testada, performance de carregamento, acessibilidade — esses fundamentos permanecem relevantes independentemente de qual estética visual estiver em alta no momento. Isso não significa ignorar tendências: entender a estética contemporânea (no momento deste curso, tendências incluem tipografia mais expressiva e grande, uso extensivo de gradientes suaves, micro-animações discretas, e um retorno a densidades de informação um pouco maiores após anos de minimalismo extremo) mantém o trabalho visualmente relevante — mas aplicar uma tendência sem os fundamentos de usabilidade por trás dela produz sites que parecem atuais e funcionam mal, exatamente o padrão discutido na aula 1.1.

**Aprofundamento tático:** Ao avaliar se incorporar uma tendência visual nova a um projeto, pergunte: "essa tendência resolve ou piora a hierarquia visual e a usabilidade que já defini para esse projeto?" — tendências que reforçam clareza (tipografia expressiva usada para reforçar hierarquia, por exemplo) valem a pena adotar; tendências que a prejudicam (excesso de efeito visual competindo com o conteúdo principal) devem ser usadas com moderação ou evitadas, independente de quão populares estejam no momento.

**Exemplo prático:** Para decidir o que adotar sem se render a modismos, a Casa Brasa classifica cada tendência com a mesma pergunta: resolve um problema que o projeto tem? A classificação, feita para este site:
```
Tendência                              Decisão       Por quê
Variáveis CSS, clamp(), min()          adotar        já resolvem tema, espaço e tipografia (aulas 1.5 e 3.5)
<dialog>, :focus-visible, <picture>    adotar        nativos, acessíveis e amplamente suportados
Tema escuro automático                 adotar        uma preferência do sistema, quase sem custo
Container queries (@container)         experimentar  o card se adapta ao espaço, não à tela
Seletor :has()                         experimentar  estilizar o campo pelo estado de seus filhos
color-mix() para variações de cor      avaliar       útil, mas os tokens já cobrem
View Transitions entre páginas         avaliar       ganho de acabamento, sem problema real a resolver
Carrossel automático, parallax pesado  evitar        prejudicam acessibilidade e desempenho
Glassmorphism sobre texto              evitar        reduz o contraste (aula 6.3)
```
Os dois que ficaram em "experimentar" mostram como entram sem risco, com melhoria progressiva (aula 6.4): se o navegador não conhecer o recurso, o site continua correto.
```css
/* estudo: container query, o card muda conforme a largura do espaço que recebe */
.card { container-type: inline-size; }

@container (min-width: 22rem) {
  .card__meta { font-size: var(--texto-lg); }
}

/* estudo: :has() destaca o rótulo de um campo com erro, sem JavaScript */
.campo:has([aria-invalid="true"]) label { color: var(--cor-erro); }
```
Uma container query pergunta "quanto espaço eu tenho?" em vez de "qual é a largura da tela?": o mesmo card, dentro de uma coluna estreita ou de uma larga, ajusta-se sozinho. E o `:has()` seleciona um elemento pelo que ele contém: aqui, o rótulo fica na cor de erro quando o campo ao lado fica inválido, sem uma linha de JavaScript. Antes de usar qualquer um, consulte o suporte no caniuse.com e no MDN. O mais importante, porém, é o que não muda: HTML semântico, contraste, desempenho medido, texto claro e um fluxo que o usuário entende continuam sendo o que separa um site bom de um bonito. Uma tendência só entra quando passa nas três perguntas: resolve um problema meu? Funciona para quem tem um navegador mais antigo? Sobrevive a uma auditoria de acessibilidade?
**Contraexemplo:** Sites que adotam a tendência visual mais recente de forma completa e sem filtro, sem avaliar se ela serve ao conteúdo específico daquele projeto, frequentemente envelhecem mal — ficam visualmente datados assim que a tendência perde popularidade, e nesse meio-tempo, se a tendência prejudicava usabilidade, o site sofreu com isso durante todo o período em que esteve no ar.

**Erro comum:** Redesenhar um site inteiro só para "acompanhar tendência", sem nenhum dado real (métricas de uso, feedback de usuário) indicando que o design anterior tinha problema funcional — mudança visual por si só não é garantia de melhoria, e redesigns motivados puramente por estética têm alto risco de piorar métricas que o design anterior, mesmo visualmente "datado", vinha resolvendo bem.

**Exercício de fixação:** Escolha uma tendência visual atual (pesquise sites premiados em Awwwards ou similar) e analise criticamente: ela reforça ou compete com a hierarquia visual e legibilidade do conteúdo? Escreva sua avaliação em algumas frases. Marco do projeto: liste seis tendências atuais (de sites premiados ou de novidades do CSS) e classifique cada uma para `meu-site` em adotar, experimentar, avaliar ou evitar, com a justificativa. Implemente uma de "experimentar" com melhoria progressiva e teste num navegador que não a suporte.
**Para ir além:** Acompanhe publicações como Smashing Magazine e o próprio Awwwards.com regularmente — não para copiar tendências cegamente, mas para manter repertório visual atualizado e treinar o julgamento crítico sobre quando uma tendência serve ao conteúdo e quando compete com ele.

---

## 7.4 Precificação e proposta para clientes de web design

**Objetivo:** Estruturar uma proposta comercial de web design que comunique valor, não apenas horas trabalhadas.

**Conceito central:** Precificar trabalho de web design apenas por hora trabalhada tende a subvalorizar o resultado entregue — um site que aumenta conversão de um cliente em 20% vale, para esse cliente, muito mais do que o número de horas gastas para construí-lo sugere. Uma proposta comercial eficaz começa não pelo preço, mas pelo diagnóstico do problema do cliente (o mesmo princípio da aula 1.1, aplicado agora ao próprio negócio de quem constrói sites): que problema de negócio esse projeto resolve, e que valor mensurável isso representa? Estruturar a proposta em pacotes com escopo claro (o que está incluído, o que não está, quantas rodadas de revisão) evita o problema comum de "escopo infinito", onde o cliente pede ajustes indefinidamente porque o contrato nunca definiu limites claros. Cobrar por valor entregue, quando aplicável (por exemplo, um percentual sobre aumento de conversão mensurado), é uma prática mais sofisticada, mas exige métricas de baseline bem definidas antes do projeto começar — sem elas, não há como provar o valor gerado depois.

**Aprofundamento tático:** Ao montar uma proposta, defina explicitamente por escrito: escopo exato (quais páginas, quais funcionalidades), quantidade de rodadas de revisão incluídas, prazo de entrega, e o que conta como "fora de escopo" (e como isso será cobrado se solicitado) — a ausência dessas definições é a causa mais comum de atrito e prejuízo de margem em projetos de web design para clientes externos.

**Exemplo prático:** A proposta para um site como o da Casa Brasa começa pelo problema do cliente e termina em escopo, prazo e preço, em uma página que o cliente consegue ler e aprovar:
```
PROPOSTA: site da Casa Brasa (cafeteria e torrefação)

Problema: quem procura a cafeteria no celular não encontra cardápio, preço nem
horário sem abrir o Instagram e descer vários posts.
Objetivo: em até 3 toques, o visitante vê o cardápio e sabe se a loja está aberta.

Entregas (cada etapa só começa depois da aprovação da anterior):
1. Diagnóstico e wireframes           (briefing, mapa do site, wireframes de 4 páginas)
2. Design system e páginas            (guia de estilo, tema claro e escuro, 4 páginas)
3. Interação e conteúdo               (cardápio filtrável, formulário com validação)
4. Qualidade e publicação             (acessibilidade, desempenho, SEO, domínio, deploy)

Inclui: 2 rodadas de revisão por etapa; publicação e domínio; treinamento de 1 hora.
Não inclui: fotografia, redação de textos extensos, loja virtual, integração com
sistema de pedidos (pode virar uma segunda proposta).
Critério de aceite: Lighthouse acima de 90 nas quatro categorias e formulário testado.

Horas e preço (hora: R$ 120)
  Diagnóstico e wireframes ......................   14 h
  Design system e páginas .......................   30 h
  Interação e conteúdo ..........................    8 h
  Qualidade e publicação ........................    9 h
  Gestão e revisões .............................    6 h
  Subtotal ......................................   67 h  = R$ 8.040,00
  Reserva para imprevistos (15%) ................         = R$ 1.206,00
  TOTAL ......................................... R$ 9.246,00
Pagamento: 50% na aprovação e 50% na entrega. Prazo: 5 semanas.

Manutenção (opcional): R$ 250 por mês, com atualização de cardápio, correções e relatório.
```
Cada bloco da proposta tem uma função. O problema e o objetivo mostram que você entendeu o negócio e ancoram a conversa em resultado, e não em páginas. As etapas aprovadas uma a uma limitam o retrabalho em cascata. "Inclui" e "Não inclui" evitam o desgaste mais comum: o cliente achar que um item estava combinado. O número de rodadas de revisão e o critério de aceite tornam o fim do trabalho objetivo. E a conta mostra de onde vem o preço (67 horas a R$ 120 mais 15% de reserva, `67 × 120 × 1,15 = 9.246`), mas o preço não deve ser só horas: compare com o valor para o negócio. Numa hipótese ilustrativa (troque pelos números do cliente), se o site trouxer 10 clientes novos por mês com um gasto médio de R$ 60, isso é R$ 600 por mês, e o investimento se paga em cerca de 15 meses; um cliente que enxerga esse retorno discute o valor, e não a hora. Por fim, contrato e proposta não são a mesma coisa: peça a um advogado que revise o contrato (propriedade do código e do conteúdo, prazos de pagamento, tratamento de dados pessoais conforme a LGPD).
**Contraexemplo:** Propostas vagas do tipo "faço o site por R$X" sem especificar quantas páginas, quantas revisões, ou o que está incluído tendem a gerar projetos que se arrastam indefinidamente, com o cliente pedindo mudança após mudança sem custo adicional claro, e o profissional perdendo margem real a cada rodada não prevista.

**Erro comum:** Competir por preço mais baixo contra concorrentes, sem nunca comunicar o valor de negócio real do trabalho (conversão, credibilidade, tempo economizado) — quando a conversa é só sobre preço, ela tende a ser vencida por quem cobra menos, não por quem entrega mais valor.

**Exercício de fixação:** Escreva uma proposta de projeto (mesmo hipotética) para um pequeno negócio, incluindo diagnóstico do problema, escopo explícito, quantidade de revisões incluídas, prazo e preço — revise se ela comunica valor de negócio ou apenas lista tarefas técnicas. Marco do projeto: escreva a proposta de `meu-site` como se fosse para um cliente real: problema, objetivo, etapas, o que inclui e o que não inclui, critério de aceite, tabela de horas com reserva, forma de pagamento e manutenção. Mostre a uma pessoa e anote as perguntas que sobraram.
**Para ir além:** Pesquise sobre "value-based pricing" (precificação baseada em valor) aplicado a serviços criativos e de tecnologia, e compare com o modelo tradicional de cobrança por hora.

---

## 7.5 Seu plano de portfólio de 90 dias *(aula avançada — fechamento do curso)*

**Objetivo:** Transformar todo o conteúdo do curso em um plano de ação concreto de 90 dias para construir (ou fortalecer) um portfólio real de web design.

**Conceito central:** Conhecimento técnico sem um portfólio visível para o mercado tem valor comercial limitado — para quem busca clientes, vaga ou reconhecimento como web designer, o portfólio é a prova concreta de que os princípios estudados neste curso (dos Módulos 1 a 7) foram de fato aplicados, não apenas compreendidos em teoria. Um plano estruturado em três fases de 30 dias cada, no mesmo espírito do planejamento em fases visto no curso de marketing, organiza esse trabalho: fase 1 (dias 1-30), fundação — escolher de 2 a 3 projetos de portfólio que demonstrem amplitude (um projeto mais visual/UI, um mais funcional/interativo, um de estudo de caso completo com processo documentado); fase 2 (dias 31-60), execução — construir esses projetos aplicando explicitamente os princípios de cada módulo (arquitetura de informação do Módulo 2, layout e responsividade do Módulo 3, UX do Módulo 4, interatividade do Módulo 5, performance e acessibilidade do Módulo 6); fase 3 (dias 61-90), visibilidade — publicar o portfólio (Módulo 6.5), documentar o processo de cada projeto (não só o resultado final, mas as decisões tomadas), e começar a distribuí-lo ativamente (redes profissionais, comunidades de design, candidaturas ou prospecção direta de clientes).

**Aprofundamento tático:** Para cada projeto de portfólio, documente não apenas o resultado visual final, mas o processo de decisão por trás dele — qual problema o projeto resolve, que alternativas de layout foram consideradas e por que a escolhida venceu, que testes de acessibilidade ou performance foram feitos. Estudos de caso com processo documentado comunicam muito mais competência real a um potencial cliente ou empregador do que apenas a imagem final polida, porque demonstram exatamente o tipo de raciocínio ensinado ao longo deste curso, não apenas o resultado estético.

**Exemplo prático:** O primeiro projeto do portfólio de quem terminou este curso é o próprio site construído nele, apresentado como estudo de caso, e não como uma lista de telas. Este é o esqueleto, preenchido com os números reais da Casa Brasa para você ver o nível de detalhe esperado:
```
ESTUDO DE CASO: Casa Brasa (cafeteria e torrefação artesanal)

O problema
Quem procura a cafeteria no celular não encontra cardápio, preço nem horário sem
abrir o Instagram. (Briefing de 3 perguntas, aula 1.1.)

O que decidi
- Uma ação primária por tela ("Ver cardápio") e sem carrossel.   -> hierarquia (aula 4.2)
- Mobile-first, com menu que funciona mesmo sem JavaScript.      -> melhoria progressiva (4.5)
- Tema claro e escuro com tokens de função, gerados de um JSON.  -> design system (3.5, 7.1)
- Cardápio vindo de um arquivo de dados, com 3 estados.          -> fetch (5.5)

Como medi (resultados reais)
  Lighthouse mobile        desempenho 100 · acessibilidade 100 · boas práticas 100
  axe-core                 0 violações nas 5 páginas, nos temas claro e escuro
  Peso da página inicial   cerca de 15 KB no celular (HTML, CSS, JS e imagem em AVIF)
  Imagem do topo           8,8 KB em AVIF contra 22,4 KB em JPEG (-61%)

O que deu errado e como corrigi
  O cardápio saiu com CLS 0,451 (a seção de baixo "pulava" quando os dados chegavam).
  Reservei o espaço da lista e os filtros passaram a existir no HTML: CLS 0, nota 80 -> 100.

O que faria diferente
  Concatenar os dois arquivos CSS no build; trocar o JSON por uma API (curso Full-Stack).

Links: site publicado · repositório · guia de estilo
```
Cada seção responde a uma pergunta que quem contrata faz. "O problema" prova que você começa pelo negócio; "O que decidi" liga cada escolha a um princípio (e mostra que houve critério, e não gosto); "Como medi" troca adjetivos por números que qualquer pessoa pode reproduzir com as ferramentas gratuitas das aulas 6.1 e 6.3; "O que deu errado" é a seção mais convincente do estudo de caso, porque mostra que você encontra defeitos, entende a causa e corrige; e "O que faria diferente" mostra visão de evolução. Um portfólio de três a quatro estudos assim, de tipos diferentes (um site institucional, uma loja, uma página com interação mais complexa), convence mais do que dez telas bonitas sem processo. O plano dos 90 dias fica então concreto: no primeiro mês você termina e publica `meu-site` e escreve o estudo de caso; no segundo, refaz o site de um negócio real do seu círculo (com a proposta da aula 7.4) e escreve o segundo estudo; no terceiro, constrói um projeto mais interativo (usando o que aprendeu em JavaScript e, se quiser, o curso Full-Stack) e publica o portfólio com os três. Revise o plano toda semana, com os números do que foi entregue.
**Contraexemplo:** Um portfólio composto por dez projetos idênticos em complexidade e escopo (todos landing pages simples de uma página, por exemplo) demonstra domínio de um único tipo de problema repetido, e não convence um cliente ou recrutador de que o profissional consegue lidar com complexidade maior — variedade de tipo de problema resolvido comunica mais competência do que volume de peças semelhantes.

**Erro comum:** Tratar o plano de portfólio como um documento estático, escrito uma vez e nunca revisado — assim como o plano de marketing de 90 dias visto no outro curso, este também deve ser revisado semanalmente contra o progresso real, ajustando prazos e escopo conforme a realidade do tempo disponível se revela.

**Exercício de fixação:** Escreva seu próprio plano de portfólio de 90 dias, seguindo a estrutura de três fases descrita nesta aula, definindo para cada fase: objetivo central, de 2 a 3 ações concretas (citando explicitamente qual módulo/conceito específico deste curso cada ação aplica), e como você vai medir se aquela fase funcionou antes de avançar para a próxima. Marco do projeto (final do curso): monte o estudo de caso de `meu-site` com o esqueleto acima e os seus números reais (Lighthouse, axe, peso, antes e depois de uma correção), publique-o ao lado do site e do repositório, e marque no calendário o primeiro dia do seu plano de 90 dias.
**Para ir além:** Explore portfólios de web designers reconhecidos no Awwwards e observe especificamente como eles estruturam estudos de caso — que informação de processo incluem, como equilibram texto explicativo com imagens do resultado final.

---

# Glossário

1. **DOM** — Document Object Model: representação em árvore do HTML que o navegador constrói e que o JavaScript pode ler e modificar.
2. **Box model** — Modelo de quatro camadas (content, padding, border, margin) que descreve como o navegador calcula o espaço de qualquer elemento.
3. **Box-sizing: border-box** — Regra CSS que inclui padding e border dentro da largura definida de um elemento, em vez de somá-los a ela.
4. **Flexbox** — Sistema de layout CSS unidimensional para organizar elementos em linha ou coluna.
5. **CSS Grid** — Sistema de layout CSS bidimensional, com controle simultâneo de linhas e colunas.
6. **Media query** — Bloco de CSS que se aplica condicionalmente conforme características da tela, como largura da janela.
7. **Mobile-first** — Abordagem de design e código que prioriza a experiência em tela pequena antes de expandir para telas maiores.
8. **Especificidade CSS** — Sistema de pontuação que determina qual regra CSS vence quando duas regras conflitam sobre o mesmo elemento.
9. **CSS Custom Properties (variáveis CSS)** — Valores reutilizáveis definidos uma vez e referenciados em múltiplos lugares do CSS via `var()`.
10. **Design tokens** — Valores de design (cor, espaçamento, tipografia) nomeados e compartilhados entre design e código.
11. **Heurísticas de Nielsen** — Conjunto de 10 princípios consagrados de usabilidade usados para avaliar interfaces.
12. **Wireframe** — Representação esquemática de baixa fidelidade de uma tela, usada para validar estrutura antes do design visual.
13. **Design system** — Coleção documentada de componentes reutilizáveis e regras de uso compartilhadas em um produto.
14. **WCAG** — Web Content Accessibility Guidelines: padrão internacional de acessibilidade web, com níveis A, AA e AAA.
15. **POUR** — Perceptível, Operável, Compreensível, Robusto: os quatro princípios centrais da WCAG.
16. **ARIA** — Accessible Rich Internet Applications: atributos HTML que comunicam papel e estado de elementos a tecnologias assistivas.
17. **Alt text** — Texto alternativo de uma imagem, lido por leitores de tela e exibido se a imagem falhar ao carregar.
18. **Contraste (WCAG)** — Razão mínima entre cor de texto e cor de fundo exigida para legibilidade acessível (4.5:1 para texto normal em nível AA).
19. **Core Web Vitals** — Métricas de experiência técnica do Google: LCP (carregamento), INP (responsividade) e CLS (estabilidade visual).
20. **LCP** — Largest Contentful Paint: tempo até o maior elemento visível da tela terminar de carregar.
21. **CLS** — Cumulative Layout Shift: medida de quanto os elementos da página se deslocam inesperadamente durante o carregamento.
22. **Lazy loading** — Técnica de adiar o carregamento de recursos (como imagens) até que estejam prestes a entrar na área visível da tela.
23. **Fetch API** — Interface nativa do JavaScript para fazer requisições HTTP a partir do navegador.
24. **Async/await** — Sintaxe do JavaScript para escrever código assíncrono (como requisições de rede) de forma legível e sequencial.
25. **CI/CD** — Continuous Integration/Continuous Deployment: fluxo automatizado que publica uma nova versão do site a cada alteração enviada ao repositório.
26. **Dados estruturados (Schema.org)** — Vocabulário padronizado que descreve o tipo de conteúdo de uma página para buscadores, possibilitando resultados enriquecidos.
27. **Figma-to-code** — Processo (parcialmente automatizado) de traduzir um design feito no Figma em código HTML/CSS/JS real.
