# Curso de desenvolvimento web full-stack: do zero ao avançado

7 módulos · 42 aulas · glossário de ~27 termos. Cada aula: objetivo, conceito central (com framework consagrado), aprofundamento tático, exemplo prático, contraexemplo, erro comum, exercício de fixação, para ir além.

> ESQUELETO (Fase 0): só títulos. O seed falha de propósito em aulas sem os 8 campos; escreva um módulo por vez (Fases 1–7) conforme docs/plano-curso-fullstack.md.

---

# Módulo 1 — Fundamentos de programação e do ambiente

## 1.1 O que é desenvolvimento full-stack (e o que não é)

**Objetivo:** Entender full-stack como a capacidade de acompanhar uma funcionalidade por todas as camadas (tela, servidor, dados e publicação) e saber onde cada decisão custa mais caro, e não como "dominar todas as tecnologias".

**Conceito central:** Vamos começar desfazendo o mito que mais assusta quem chega: full-stack não significa ser especialista em tudo. Significa conseguir seguir o caminho completo de uma ação do usuário e entender o que acontece em cada parada. Pense num clique em "Matricular-me": o navegador monta uma requisição HTTP, o servidor recebe, valida o que chegou, consulta e grava no banco de dados, decide o que responder, e o navegador transforma a resposta em algo que a pessoa vê. Cada uma dessas paradas é uma camada, e Martin Fowler, em "Patterns of Enterprise Application Architecture", descreve a separação clássica em três responsabilidades: apresentação (o que é mostrado e capturado), lógica de domínio (as regras do negócio, como "só matricula quem tem pagamento confirmado") e acesso a dados (como a informação é guardada e recuperada). Quem trabalha full-stack não precisa ser o melhor em nenhuma das três, mas precisa entender as três bem o suficiente para não criar um problema em uma camada que só vai doer na outra. A imagem mais útil para isso é a do profissional em "T": profundidade em uma área (a barra vertical) e uma largura funcional nas vizinhas (a barra horizontal), conceito popularizado por Tim Brown, da IDEO, para descrever times de design. É exatamente essa largura que permite conversar com quem é mais fundo que você em cada camada, e tomar decisões que fazem sentido para o conjunto.

**Aprofundamento tático:** Antes de escrever qualquer código de uma funcionalidade nova, desenhe o caminho dela em cinco linhas: o que o usuário faz, que dado sai do navegador, o que o servidor precisa checar, o que precisa ser gravado ou lido, e o que volta para a tela. Esse exercício de dois minutos revela, quase sempre, a pergunta que você ainda não sabia que precisava responder (por exemplo, "o que acontece se o usuário clicar duas vezes?"). Depois classifique cada linha como apresentação, domínio ou dados, e pergunte onde a regra de negócio mora. A regra de ouro é que regra de negócio nunca deve viver só na tela: a tela pode ser contornada por qualquer pessoa com as ferramentas do navegador, então a decisão que importa precisa ser confirmada no servidor.

**Exemplo prático:** A própria Evolveacademy é um mapa didático de camadas. A página da aula (apresentação) é montada com React e Next.js; a função que busca uma aula pelo slug (acesso a dados) conversa com o Postgres do Supabase; e a regra de que uma matrícula só é válida se estiver ativa (domínio) vive em funções do servidor, não em um botão escondido. Ao longo do curso, vamos mexer em todas essas peças com o mesmo projeto como referência, para que cada módulo se conecte ao anterior.

**Contraexemplo:** Anúncios de vaga que pedem "full-stack" listando quinze tecnologias, de design a DevOps, passando por três linguagens e dois bancos, descrevem na prática um time inteiro comprimido numa pessoa. O resultado conhecido é o profissional sobrecarregado, raso em tudo, que acumula dívida técnica porque ninguém com profundidade revisa nada. Full-stack saudável é largura com critério, dentro de um contexto em que existe pelo menos uma área em que a pessoa é forte de verdade.

**Erro comum:** Tratar a quantidade de tecnologias aprendidas como medida de progresso: "já vi React, Vue, Angular, Node, Python e Go". Quem estuda assim fica sabendo o nome das ferramentas e não sabe explicar o que acontece entre o clique e o banco. Aprender uma stack coerente até conseguir seguir uma requisição de ponta a ponta vale mais do que provar seis stacks por cima.

**Exercício de fixação:** Escolha uma ação simples de um site que você usa (por exemplo, favoritar um item). Escreva as cinco linhas do caminho completo (usuário, requisição, validação no servidor, gravação, resposta) e marque, em cada linha, se ela é apresentação, domínio ou dados. Identifique uma regra que, se vivesse só na tela, poderia ser burlada.

**Para ir além:** Leia o capítulo sobre camadas em "Patterns of Enterprise Application Architecture", de Martin Fowler, e pesquise "T-shaped skills" para ver como o conceito é usado em contratação e em desenvolvimento de times.

---

## 1.2 Terminal, Git e Node: ambiente de trabalho

**Objetivo:** Montar um ambiente de desenvolvimento reproduzível (terminal, Node.js, npm e Git) e entender o que cada peça faz, para que "funciona na minha máquina" deixe de ser um problema.

**Conceito central:** Três ferramentas sustentam praticamente todo o trabalho que vem pela frente. O terminal é a interface em texto para dar ordens ao computador: em vez de clicar, você digita comandos que o shell interpreta, e a vantagem é que comandos podem ser repetidos, escritos num script e compartilhados. O Node.js é um ambiente de execução que permite rodar JavaScript fora do navegador, construído sobre o mecanismo V8 do Chrome; é ele que roda seu servidor, suas ferramentas de build e seus testes. O npm é o gerenciador de pacotes que acompanha o Node: o arquivo `package.json` descreve o projeto e suas dependências, o `package-lock.json` trava as versões exatas que foram instaladas, e a pasta `node_modules` guarda o código baixado. Por fim, o Git é o sistema de controle de versão: cada commit é um retrato do projeto num momento, com autor, data e mensagem, e o histórico de retratos permite voltar atrás, comparar e trabalhar em paralelo. O livro gratuito "Pro Git", de Scott Chacon e Ben Straub, descreve o modelo mental que importa: seus arquivos passam por três áreas, o diretório de trabalho (o que você está editando), a área de preparação (o que vai entrar no próximo commit) e o repositório (o que já foi registrado).

**Aprofundamento tático:** Instale a versão LTS (suporte de longo prazo) do Node, que é a recomendada para projetos reais, e registre a versão que o projeto usa, seja no campo `engines` do `package.json` ou num arquivo `.nvmrc`. No Windows, você tem três caminhos para o terminal: PowerShell, Git Bash ou WSL (um Linux dentro do Windows); escolha um e mantenha, porque a sintaxe de comandos muda entre eles e misturar gera erros confusos. Configure o Git uma vez com seu nome e e-mail, e crie desde o primeiro dia um arquivo `.gitignore` com `node_modules` e `.env`. Esse arquivo diz ao Git o que nunca deve ser versionado, e é a primeira linha de defesa contra publicar dependências gigantes e, pior, segredos.

**Exemplo prático:** Do zero a um projeto versionado, em seis comandos:
```bash
mkdir meu-projeto && cd meu-projeto
git init
npm init -y
printf "node_modules\n.env\n" > .gitignore
git add .
git commit -m "chore: inicia projeto"
```
Com isso você tem um repositório, um `package.json` e um `.gitignore` já protegendo o que não deve subir. Qualquer pessoa que clonar esse repositório e rodar `npm install` reconstrói o mesmo ambiente a partir do `package-lock.json`.

**Contraexemplo:** Projetos que versionam a pasta `node_modules` (centenas de megabytes, com binários específicos de cada sistema) ou que não commitam o `package-lock.json` sofrem de um sintoma clássico: a mesma base de código funciona para quem instalou hoje e quebra para quem instalou ontem, porque uma dependência atualizou uma versão e alterou um comportamento. A frase "na minha máquina funciona" é quase sempre sintoma de ambiente não reproduzível.

**Erro comum:** Usar `git add .` sem olhar o que está sendo adicionado. É assim que arquivos `.env` com chaves de API, dumps de banco e arquivos temporários entram no histórico. Rode `git status` antes de todo `git add` e `git diff --staged` antes de todo commit; o hábito leva dez segundos e evita incidentes que levam dias para corrigir, porque um segredo commitado continua no histórico mesmo depois de apagado.

**Exercício de fixação:** Crie um projeto novo seguindo os seis comandos do exemplo, adicione um script `"start": "node index.js"` ao `package.json` com um `console.log` em `index.js`, rode `npm start` e faça um segundo commit. Depois clone o repositório numa pasta diferente e confirme que `npm install` e `npm start` funcionam sem nenhum ajuste.

**Para ir além:** Leia os capítulos 1 e 2 do "Pro Git" (git-scm.com/book) e a documentação do `package.json` no site do npm, em especial os campos `engines` e `scripts`.

---

## 1.3 JavaScript moderno essencial (ES6+, módulos, escopo)

**Objetivo:** Dominar o subconjunto de JavaScript moderno que aparece em todo código de React, Next.js e Node, para ler e escrever código atual sem tropeçar na sintaxe.

**Conceito central:** Em 2015, a especificação ECMAScript 2015 (conhecida como ES6) reformulou a linguagem, e desde então ela recebe atualizações anuais. O resultado é que existem dois "JavaScripts" convivendo na internet: o antigo, com `var` e funções soltas, e o moderno, que é o que você encontra em qualquer projeto novo. Cinco ideias cobrem a maior parte do que importa. Primeiro, `const` e `let` substituem `var`: ambos têm escopo de bloco (existem só entre as chaves em que foram declarados) e `const` impede reatribuir a variável, o que elimina uma classe inteira de bugs. Segundo, arrow functions (`(a, b) => a + b`) são uma forma curta de escrever funções, com a particularidade de não criarem o próprio `this`. Terceiro, desestruturação e spread permitem extrair e copiar partes de objetos e listas sem repetição: `const { title, slug } = aula` e `const nova = { ...aula, title: 'Outro' }`. Quarto, os operadores `?.` (acesso opcional) e `??` (valor padrão só para `null` ou `undefined`) tratam dados ausentes com clareza. Quinto, módulos ES (`import` e `export`) dividem o código em arquivos com dependências explícitas, no lugar de variáveis globais soltas.

**Aprofundamento tático:** Adote uma regra simples e consistente: use `const` por padrão, `let` só quando a variável realmente muda, e nunca `var`. Para listas, aprenda os métodos que substituem `for` na maioria dos casos: `map` transforma cada item, `filter` seleciona, `find` acha o primeiro, `reduce` acumula. Eles retornam novos valores em vez de alterar os existentes, e essa preferência por não mutar dados é a base do React, que você vai ver no módulo 2. Quando precisar de um valor padrão, prefira `??` a `||`: o operador `||` trata `0`, `""` e `false` como ausentes, o que gera bugs sutis quando esses valores são legítimos.

**Exemplo prático:**
```js
const aulas = [
  { slug: 'a1', title: 'Intro', minutos: 0 },
  { slug: 'a2', title: 'HTML', minutos: 12 },
];

const titulos = aulas.map(({ title }) => title);
const longas = aulas.filter((a) => (a.minutos ?? 10) > 10);
const comAutor = aulas.map((a) => ({ ...a, autor: a.autor?.nome ?? 'Equipe' }));
```
O `map` com desestruturação extrai os títulos, o `??` respeita o `0` de `minutos` (com `||` ele viraria 10 e a aula "Intro" seria tratada como se tivesse duração padrão), e o spread cria cópias novas sem alterar a lista original.

**Contraexemplo:** Código com `var` dentro de um `for` que cria funções assíncronas é o caso clássico de bug por escopo: todas as funções enxergam a mesma variável e usam o valor final do laço, não o de cada volta. Com `let`, cada iteração tem sua própria variável e o problema desaparece. Esse tipo de bug ainda aparece em código legado e é difícil de achar porque o erro não está onde o sintoma aparece.

**Erro comum:** Alterar objetos e listas diretamente (`lista.push(x)`, `objeto.campo = y`) em partes do código que outras partes também leem. Em React, isso faz a tela não atualizar; no servidor, isso faz uma requisição interferir na outra quando o objeto é compartilhado. Prefira criar um novo valor com spread, `map` ou `filter`.

**Exercício de fixação:** Dada uma lista de dez produtos com nome, preço e categoria, escreva, sem nenhum `for` e sem alterar a lista original: (1) a lista de nomes, (2) só os produtos de uma categoria com preço acima de 50, (3) uma cópia com um campo `desconto` calculado com `??` para os que não têm. Confira que a lista original continua intacta.

**Para ir além:** Leia no MDN Web Docs os guias "JavaScript Guide" sobre módulos e sobre o operador de coalescência nula, e pesquise a diferença entre `==` e `===` e por que `===` é a escolha padrão.

---

## 1.4 Assincronismo: event loop, promises e async/await

**Objetivo:** Entender como o JavaScript executa tarefas que levam tempo (rede, banco, disco) sem travar, e escrever código assíncrono com `async/await` tratando erros corretamente.

**Conceito central:** JavaScript executa uma coisa de cada vez, numa única linha de execução. Isso levanta uma pergunta óbvia: como ele consegue esperar uma resposta de servidor sem congelar a página inteira? A resposta é o event loop. Quando você pede algo lento (um `fetch`, uma consulta ao banco), o JavaScript delega o trabalho ao ambiente (navegador ou Node) e continua executando o resto do código; quando o resultado chega, uma função de retorno é colocada numa fila e o event loop a executa assim que a pilha de chamadas estiver livre. A palestra "What the heck is the event loop anyway?", de Philip Roberts (JSConf EU, 2014), é a explicação visual mais citada sobre isso. Uma Promise é o objeto que representa um resultado que ainda não existe: ela está pendente, e depois vira cumprida (com um valor) ou rejeitada (com um erro). `async/await` é a sintaxe que permite escrever esse fluxo como se fosse sequencial: `await` pausa a função até a Promise resolver, sem bloquear o resto do programa. Por baixo, continua sendo a mesma Promise; o `await` é só uma forma mais legível de encadear os passos.

**Aprofundamento tático:** Três hábitos evitam a maior parte dos problemas. Primeiro, todo `await` que pode falhar (rede, banco) deve estar dentro de um `try/catch` ou ter o erro tratado por quem chama a função; Promises rejeitadas sem tratamento viram erros silenciosos ou derrubam o processo no Node. Segundo, quando duas operações não dependem uma da outra, não as espere em sequência: dispare ambas e aguarde juntas com `Promise.all`, o que reduz o tempo total ao da mais lenta, em vez de somar os dois. Terceiro, lembre que `fetch` só rejeita em falha de rede; uma resposta 404 ou 500 é uma Promise cumprida, então é preciso conferir `response.ok` antes de usar o corpo.

**Exemplo prático:**
```js
async function carregarPainel() {
  try {
    const [resCursos, resAlunos] = await Promise.all([
      fetch('/api/cursos'),
      fetch('/api/alunos'),
    ]);
    if (!resCursos.ok || !resAlunos.ok) {
      throw new Error('Falha ao carregar dados do painel');
    }
    const [cursos, alunos] = await Promise.all([resCursos.json(), resAlunos.json()]);
    return { cursos, alunos };
  } catch (erro) {
    console.error(erro);
    return null;
  }
}
```
As duas requisições partem juntas, o `response.ok` é checado explicitamente, e o erro é tratado em um único lugar, devolvendo um resultado previsível para quem chamou.

**Contraexemplo:** Um laço `for` com `await` dentro, para buscar dados de cinquenta itens um a um, transforma cinquenta requisições de 200 ms em dez segundos de espera, quando poderiam ser disparadas em paralelo e terminar em pouco mais de 200 ms. Ao contrário, usar `forEach` com função `async` dentro dá a falsa impressão de que o código espera cada item, mas o `forEach` ignora as Promises retornadas e o código seguinte roda antes de qualquer item terminar.

**Erro comum:** Esquecer o `await` diante de uma função assíncrona. O código não dá erro: ele recebe uma Promise pendente em vez do valor, e o bug aparece depois, como um `undefined` ou um objeto estranho (`Promise { <pending> }`) numa tela ou numa resposta de API. Quando um valor "deveria ser um dado mas vem como Promise", procure o `await` que faltou.

**Exercício de fixação:** Escreva uma função assíncrona que busque, com `fetch`, dois endereços públicos de sua escolha, primeiro em sequência e depois em paralelo com `Promise.all`, medindo o tempo de cada versão com `console.time`. Depois force um erro (use um endereço inexistente) e garanta que o `try/catch` e a checagem de `response.ok` tratem os dois tipos de falha: rede e status HTTP.

**Para ir além:** Assista à palestra de Philip Roberts sobre o event loop e leia no MDN o guia "Using Promises", em especial a diferença entre `Promise.all`, `Promise.allSettled` e `Promise.race`.

---

## 1.5 TypeScript: tipos como contrato

**Objetivo:** Usar TypeScript para declarar o formato dos dados que circulam no sistema, e entender o limite do que ele garante (compilação, não execução).

**Conceito central:** TypeScript é JavaScript com um sistema de tipos por cima, criado na Microsoft sob a liderança de Anders Hejlsberg. Você descreve o formato esperado dos dados (este objeto tem `title` como texto e `position` como número) e o compilador verifica, antes de o código rodar, se todo mundo respeita esse formato. A melhor forma de pensar nisso é como um contrato entre partes do código: quem chama uma função sabe exatamente o que precisa passar e o que vai receber, e o editor avisa na hora em que o contrato é quebrado, em vez de o erro aparecer em produção. O sistema é estrutural: dois tipos são compatíveis se têm os mesmos campos, independentemente do nome. Tipos de união (`'ativa' | 'cancelada'`) restringem um valor a poucas possibilidades, e o compilador faz o estreitamento (narrowing) automaticamente dentro de um `if`. Há, porém, um ponto que muita gente só descobre tarde: os tipos são apagados na compilação. O JavaScript que roda no servidor não sabe nada sobre eles, então um dado vindo de fora (uma API, um formulário, o banco) pode violar o tipo declarado sem nenhum aviso. O artigo "Parse, don't validate", de Alexis King, resume a consequência: dados externos precisam ser verificados na fronteira do sistema e só depois tratados como tipados, tema que voltamos a abordar no módulo 3.

**Aprofundamento tático:** Ligue o modo `strict` no `tsconfig.json` desde o início do projeto; ele ativa as checagens que realmente protegem, incluindo a de valores `null` e `undefined`. Evite `any`, que desliga o compilador para aquele valor e contamina quem o recebe; quando não souber o tipo de algo, use `unknown`, que obriga você a verificar antes de usar. Declare tipos para as formas centrais do seu domínio (usuário, curso, aula, pedido) num lugar único, e reutilize em vez de reescrever. Para formatos de objeto, `type` e `interface` resolvem o problema na maioria dos casos; escolha um estilo e seja consistente.

**Exemplo prático:**
```ts
type StatusMatricula = 'ativa' | 'cancelada';

interface Matricula {
  userId: string;
  courseId: string;
  status: StatusMatricula;
}

function podeAssistir(m: Matricula | null): boolean {
  if (!m) return false;
  return m.status === 'ativa';
}
```
O compilador impede que alguém escreva `status: 'pendente'` sem decidir, conscientemente, ampliar o tipo, e obriga a tratar o caso `null` antes de acessar `m.status`. O projeto Evolveacademy mantém os tipos do banco em `lib/types.ts`, exatamente para que as telas e as funções do servidor falem sobre os mesmos dados.

**Contraexemplo:** Um projeto TypeScript cheio de `any` e de asserções `as Tipo` aplicadas sobre respostas de API ganha a aparência de código tipado e perde a garantia. Quando o servidor muda um campo, o compilador continua feliz e o erro estoura na tela do usuário. Esse é o pior dos mundos: o custo de escrever tipos sem o benefício de confiar neles.

**Erro comum:** Acreditar que, porque o tipo diz que o dado é um `Matricula`, ele realmente é. O tipo descreve o que você espera, não o que chegou. Todo dado que atravessa a fronteira do sistema (corpo de requisição, resultado de `fetch`, parâmetro de URL) precisa de uma verificação em tempo de execução antes de ser tratado como o tipo prometido.

**Exercício de fixação:** Escreva os tipos de `Curso`, `Modulo` e `Aula` (com campos obrigatórios e opcionais) e uma função que receba um curso e devolva o total de aulas. Depois ligue `strict`, remova qualquer `any` e adicione um caso de teste manual em que o dado vem com um campo faltando, para sentir onde o compilador ajuda e onde ele não vê o problema.

**Para ir além:** Leia o TypeScript Handbook (typescriptlang.org/docs), em especial as seções sobre narrowing e sobre `unknown`, e o artigo "Parse, don't validate", de Alexis King.

---

## 1.6 Git em equipe: branches, PRs e commits convencionais *(aula avançada)*

**Objetivo:** Trabalhar em equipe com Git usando branches curtas, pull requests pequenos e mensagens de commit padronizadas, de forma que o histórico seja uma ferramenta de trabalho e não um arquivo morto.

**Conceito central:** Sozinho, o Git é uma máquina do tempo; em equipe, ele vira o canal de comunicação do projeto. A unidade de colaboração é a branch, uma linha paralela de trabalho que permite desenvolver algo sem afetar a versão principal. O pull request (PR) é o pedido para incorporar essa branch na principal, e é o momento em que outra pessoa revisa, comenta e aprova. Existem duas filosofias dominantes sobre como organizar isso. O Git Flow, descrito por Vincent Driessen em 2010, usa várias branches de longa duração (desenvolvimento, release, hotfix); o próprio autor acrescentou, anos depois, uma nota dizendo que ele não é a melhor escolha para software publicado continuamente. A alternativa é o desenvolvimento baseado em tronco (trunk-based): branches pequenas, de vida curta (horas ou poucos dias), integradas com frequência na principal. A pesquisa do livro "Accelerate", de Nicole Forsgren, Jez Humble e Gene Kim, associou essa prática a equipes de alto desempenho em entrega de software. O motivo é prático: quanto mais tempo uma branch vive isolada, mais ela se afasta do resto do código, e mais dolorosa e arriscada fica a integração. Complementando o fluxo, a especificação Conventional Commits (conventionalcommits.org) propõe um formato de mensagem (`tipo: descrição`, como `feat:`, `fix:`, `docs:`) que torna o histórico legível por pessoas e processável por ferramentas, por exemplo para gerar changelogs.

**Aprofundamento tático:** Uma regra simples de tamanho: um PR deve ser pequeno o bastante para ser revisado com atenção em quinze minutos. PRs gigantes recebem aprovações superficiais, porque ninguém consegue ler duas mil linhas com cuidado. Escreva a descrição do PR para quem não estava na sua cabeça: o que muda, por que muda e como testar. Para a mensagem de commit, use o tipo certo (`feat` para funcionalidade, `fix` para correção, `docs`, `chore`, `refactor`, `test`) e descreva o motivo, não só o que foi tocado. Proteja a branch principal no GitHub exigindo PR e, quando houver testes automáticos, que eles passem antes do merge. E sincronize com frequência: traga as mudanças da principal para a sua branch com regularidade, para que os conflitos apareçam pequenos e cedo.

**Exemplo prático:** O histórico deste próprio repositório segue o padrão: `feat: integra curso de Web Design como segundo curso`, `fix: esclarece numeração de aula/módulo na página da aula`, `content: aprofunda Módulo 7`. Basta ler as primeiras palavras de cada linha do `git log --oneline` para entender o que foi funcionalidade, o que foi correção e o que foi conteúdo, sem abrir um único arquivo. Uma sequência típica de trabalho é criar a branch (`git switch -c feat/checkout`), fazer commits pequenos, publicar (`git push -u origin feat/checkout`) e abrir o PR.

**Contraexemplo:** Uma branch de funcionalidade que vive por seis semanas, acumula quarenta commits chamados "ajustes" e "fix de novo", e é integrada num PR com três mil linhas alteradas. Ninguém consegue revisar de verdade, os conflitos com a principal são enormes, e o histórico resultante não explica nada. O mesmo trabalho entregue em seis PRs pequenos e bem descritos teria sido revisado, testado e integrado com muito menos risco.

**Erro comum:** Usar `git push --force` numa branch compartilhada. O comando reescreve o histórico remoto e pode apagar o trabalho de colegas sem aviso; em branches de uso individual ele é aceitável após um rebase, mas na principal ou numa branch que outras pessoas usam, evite. Outro erro frequente é commitar um segredo por engano e achar que apagar o arquivo no commit seguinte resolve: o valor continua no histórico, e a única ação segura é revogar a chave e gerar outra.

**Exercício de fixação:** No repositório do exercício da aula 1.2, crie uma branch, faça três commits pequenos com mensagens no padrão Conventional Commits, publique-a num repositório do GitHub e abra um PR com descrição (o que, por que, como testar). Peça a uma pessoa que o revise, ou revise você mesmo no dia seguinte, e registre o que você mudaria para torná-lo mais fácil de revisar.

**Para ir além:** Leia a especificação em conventionalcommits.org, o livro "Accelerate" (Forsgren, Humble e Kim) e o site trunkbaseddevelopment.com para comparar os dois modelos de ramificação.

---


# Módulo 2 — Front-end com React e Next.js

## 2.1 Componentes e props

**Objetivo:** Pensar a interface como uma árvore de componentes reutilizáveis que recebem dados por props, em vez de uma página única montada à mão.

**Conceito central:** React parte de uma ideia simples e poderosa: a interface é o resultado de uma função aplicada aos dados. Dado o mesmo conjunto de informações, o componente sempre desenha a mesma tela. Um componente é uma função JavaScript que devolve JSX (a sintaxe parecida com HTML que descreve a interface), e seu nome começa com letra maiúscula para que o React o distinga de uma tag comum. Props (de "properties") são os argumentos que o componente recebe de quem o usa, e têm uma regra que organiza todo o resto: são somente leitura. O componente nunca altera suas props; quem decide o valor é o componente pai. É isso que torna o fluxo de dados previsível, sempre de cima para baixo. A documentação oficial do React descreve o método "Thinking in React" em cinco passos: dividir a tela em componentes, construir uma versão estática, identificar o mínimo de estado necessário, decidir onde esse estado mora e, só então, ligar o fluxo de dados inverso. O ponto central está no primeiro passo, e conecta diretamente com o que você viu em Web Design: assim como o Atomic Design de Brad Frost organiza elementos pequenos em estruturas maiores, a árvore de componentes organiza botões, cartões e listas em páginas.

**Aprofundamento tático:** Para decidir onde cortar um componente, use dois critérios práticos. Primeiro, repetição: se o mesmo pedaço de interface aparece em dois lugares, ele pede um componente. Segundo, responsabilidade: se você não consegue descrever o que o componente faz numa frase curta sem usar "e", ele provavelmente faz coisa demais. Aproveite a propriedade especial `children`, que permite que um componente envolva conteúdo arbitrário (um cartão que aceita qualquer coisa dentro, por exemplo) e é a base da composição, o jeito preferido do React de reutilizar código em vez de herança. Em listas renderizadas com `map`, cada item precisa de uma `key` estável e única (o identificador do dado, não o índice quando a ordem pode mudar), porque é por ela que o React sabe qual item é qual entre uma renderização e a seguinte.

**Exemplo prático:**
```tsx
type AulaCardProps = {
  titulo: string;
  minutos: number;
  gratis?: boolean;
};

function AulaCard({ titulo, minutos, gratis = false }: AulaCardProps) {
  return (
    <li>
      <h3>{titulo}</h3>
      <p>{minutos} min {gratis && <strong>(grátis)</strong>}</p>
    </li>
  );
}

function ListaAulas({ aulas }: { aulas: { id: string; titulo: string; minutos: number }[] }) {
  return (
    <ul>
      {aulas.map((a) => (
        <AulaCard key={a.id} titulo={a.titulo} minutos={a.minutos} />
      ))}
    </ul>
  );
}
```
O `AulaCard` descreve como uma aula aparece; a `ListaAulas` decide quais aulas mostrar. Trocar o visual do cartão em um lugar muda todos os cartões do site, e o TypeScript garante que ninguém esqueça uma prop obrigatória.

**Contraexemplo:** Um componente de duzentas linhas que busca dados, formata datas, desenha a tabela, o filtro e o modal, tudo junto, recebe vinte props e é copiado e colado em três páginas com pequenas variações. Qualquer mudança vira uma caça a cópias divergentes. Esse é o equivalente em React do "div soup" que você viu no HTML: funciona na tela e é impossível de manter.

**Erro comum:** Usar o índice do array como `key` em listas que podem ser reordenadas, filtradas ou ter itens removidos. O React reaproveita o componente da posição, e o estado interno (um texto digitado, um checkbox marcado) acaba grudado no item errado. Use o identificador real do dado.

**Exercício de fixação:** Pegue uma página simples sua (uma listagem de produtos, por exemplo), desenhe no papel a árvore de componentes e implemente: um componente de cartão com props tipadas, um de lista que usa `map` com `key` correta, e um componente `Cartao` genérico que usa `children`. Depois reutilize o `Cartao` em dois lugares diferentes.

**Para ir além:** Leia na documentação oficial (react.dev) a página "Thinking in React" e "Passing Props to a Component", e pesquise "composition vs inheritance" para entender por que o React prefere composição.

---

## 2.2 Estado e hooks

**Objetivo:** Usar estado e hooks para tornar a interface interativa, e reconhecer quando um valor não deveria ser estado nem um efeito.

**Conceito central:** Props vêm de fora; estado é a memória do próprio componente. Quando o estado muda, o React executa o componente de novo e atualiza a tela para refletir o novo valor. O hook `useState` é a porta de entrada: ele devolve o valor atual e uma função para alterá-lo (`const [aberto, setAberto] = useState(false)`). Dois detalhes surpreendem quem chega: a atualização não é imediata dentro da função em que foi pedida (o novo valor só aparece na próxima renderização), e o estado deve ser tratado como imutável, ou seja, você nunca altera um objeto ou lista existente, cria um novo e o entrega ao `setState`. Hooks são funções especiais, com nome começando em `use`, que só podem ser chamadas no nível superior de um componente ou de outro hook, nunca dentro de `if`, laços ou funções aninhadas; essa regra existe porque o React identifica cada hook pela ordem em que é chamado. O segundo hook que você precisa conhecer é o `useEffect`, e aqui mora o maior mal-entendido. Segundo a documentação do React, um efeito serve para sincronizar o componente com algo de fora do React (um temporizador, uma assinatura, uma API do navegador), e não para calcular valores a partir de outros valores nem para reagir a cliques. A página "You Might Not Need an Effect", da documentação oficial, existe porque o uso excessivo de efeitos é o erro mais comum em código React.

**Aprofundamento tático:** Antes de criar um estado, pergunte se o valor pode ser calculado a partir de outro que já existe: se pode, é um valor derivado e deve ser calculado durante a renderização, não guardado. Um exemplo: se você tem a lista de aulas e quer saber quantas estão concluídas, calcule com `filter` na hora, em vez de manter um segundo estado "total concluído" que precisa ser sincronizado. Quando o novo estado depende do anterior, use a forma funcional (`setN((n) => n + 1)`), que evita ler um valor desatualizado. Para o `useEffect`, liste sempre o que o efeito usa no array de dependências e devolva uma função de limpeza quando ele cria algo que precisa ser desfeito, como um temporizador.

**Exemplo prático:**
```tsx
'use client';
import { useState } from 'react';

export function ChecklistAulas({ aulas }: { aulas: { id: string; titulo: string }[] }) {
  const [concluidas, setConcluidas] = useState<string[]>([]);

  function alternar(id: string) {
    setConcluidas((atual) =>
      atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]
    );
  }

  const progresso = Math.round((concluidas.length / aulas.length) * 100);

  return (
    <div>
      <p>{progresso}% concluído</p>
      {aulas.map((a) => (
        <label key={a.id}>
          <input type="checkbox" checked={concluidas.includes(a.id)} onChange={() => alternar(a.id)} />
          {a.titulo}
        </label>
      ))}
    </div>
  );
}
```
O estado guarda só o essencial (os ids concluídos); o progresso é derivado e calculado a cada renderização, sem estado extra e sem efeito.

**Contraexemplo:** Um componente que guarda `aulas`, `concluidas` e `totalConcluidas` em três estados, e usa um `useEffect` para recalcular `totalConcluidas` sempre que `concluidas` muda. Isso causa uma renderização extra, abre espaço para o total ficar dessincronizado por um instante, e é mais código para fazer o que uma linha de cálculo resolveria. É o padrão que a documentação do React chama de efeito desnecessário.

**Erro comum:** Alterar o estado diretamente (`concluidas.push(id)`, `usuario.nome = 'x'`) e depois chamar `setState` com o mesmo objeto. Como a referência não mudou, o React considera que nada mudou e a tela não atualiza. A regra é sempre entregar uma cópia nova, com spread, `map` ou `filter`, como você viu na aula 1.3.

**Exercício de fixação:** Construa um formulário de busca que filtra uma lista de dez itens à medida que a pessoa digita. Use um único estado (o texto digitado) e calcule a lista filtrada durante a renderização, sem `useEffect`. Depois explique, por escrito, por que um segundo estado com a lista filtrada seria um erro.

**Para ir além:** Leia na documentação do React as páginas "State: A Component's Memory", "Choosing the State Structure" e "You Might Not Need an Effect", e pesquise as "Rules of Hooks" e o plugin de lint que as verifica automaticamente.

---

## 2.3 Next.js App Router: rotas e layouts

**Objetivo:** Organizar as páginas de uma aplicação Next.js usando a estrutura de pastas do App Router, com layouts compartilhados, rotas dinâmicas e navegação sem recarregar a página.

**Conceito central:** O React sozinho só desenha componentes; ele não sabe o que é uma URL. O Next.js é o framework que resolve isso e o resto da infraestrutura (renderização no servidor, roteamento, otimização), e no App Router a regra é de uma elegância direta: a estrutura de pastas dentro de `app/` define as rotas. Uma pasta vira um segmento da URL, e um arquivo especial chamado `page.tsx` dentro dela torna aquele segmento acessível. Outros arquivos têm papéis fixos: `layout.tsx` define a moldura compartilhada por todas as páginas abaixo dele (cabeçalho, rodapé, menu lateral) e não se recarrega quando você navega entre elas, `loading.tsx` mostra um estado de carregamento enquanto a página prepara os dados, `error.tsx` captura falhas e `not-found.tsx` trata páginas inexistentes. Pastas com colchetes, como `[slug]`, criam segmentos dinâmicos: o mesmo arquivo atende `/aulas/html` e `/aulas/css`, recebendo o valor como parâmetro. Pastas entre parênteses, como `(admin)`, são grupos de rotas: organizam o código e permitem layouts diferentes sem aparecer na URL. Para navegar entre páginas sem recarregar tudo, usa-se o componente `Link`, que faz a transição no cliente e pré-carrega a página de destino.

**Aprofundamento tático:** Antes de criar uma pasta, desenhe a árvore de URLs do produto e só depois a de arquivos; a estrutura de `app/` deve espelhar a navegação que a pessoa enxerga. Coloque no `layout.tsx` raiz só o que é verdadeiramente global (fontes, metadados, cabeçalho) e use layouts aninhados para o que é específico de uma área. Em segmentos dinâmicos, trate sempre o caso em que o parâmetro não corresponde a nenhum dado, chamando `notFound()` em vez de renderizar uma página quebrada. Atenção a um detalhe de versão: nas versões recentes do Next.js, os parâmetros da rota chegam como uma Promise e precisam de `await`; confira a documentação da versão que você usa, porque esse tipo de contrato mudou entre versões.

**Exemplo prático:** A própria Evolveacademy é um exemplo real dessa estrutura:
```
app/
  layout.tsx                      -> moldura global
  page.tsx                        -> home (/)
  (admin)/dashboard/page.tsx      -> /dashboard, com layout do painel
  (student)/meus-cursos/page.tsx  -> /meus-cursos
  cursos/[course]/page.tsx        -> /cursos/marketing, /cursos/webdesign
  cursos/[course]/aulas/[slug]/page.tsx -> /cursos/marketing/aulas/marketing-1-1
```
Um único arquivo `[course]/page.tsx` atende todos os cursos, e o `(admin)` ganha um layout próprio sem que "admin" apareça na URL. Foi essa estrutura que permitiu adicionar o segundo curso sem duplicar uma página.

**Contraexemplo:** Criar uma pasta por curso (`cursos/marketing/page.tsx`, `cursos/webdesign/page.tsx`) com o mesmo código copiado, só trocando textos. Funciona com dois cursos e vira um problema com dez: cada correção precisa ser repetida em todas as cópias, e as cópias começam a divergir. A rota dinâmica resolve isso com um único arquivo e um parâmetro.

**Erro comum:** Usar uma tag `<a href>` comum para navegar dentro do próprio site. Ela funciona, mas força o recarregamento completo da página e perde o pré-carregamento e a preservação de layout que o `Link` oferece. Para links externos, a tag comum é o certo; para links internos, use `Link`.

**Exercício de fixação:** Crie um projeto Next.js com `npx create-next-app`, e implemente uma seção de blog com: uma página de listagem em `/blog`, uma rota dinâmica `/blog/[slug]` que chama `notFound()` para slugs inexistentes, e um layout aninhado só para `/blog`, com um menu lateral. Navegue entre as páginas e observe no navegador que o layout não é recarregado.

**Para ir além:** Leia na documentação do Next.js (nextjs.org/docs) as páginas "Routing Fundamentals", "Layouts and Pages" e "Dynamic Routes", e pesquise "route groups" e "parallel routes" para ver os recursos além do básico.

---

## 2.4 Server Components vs Client Components

**Objetivo:** Decidir, para cada componente, se ele roda no servidor ou no navegador, mantendo no cliente apenas o que realmente precisa de interatividade.

**Conceito central:** No App Router, todo componente é, por padrão, um Server Component: ele é executado no servidor, e o que chega ao navegador é o resultado já pronto, sem o código JavaScript do componente. Isso tem três consequências valiosas. O componente pode acessar o banco de dados e usar segredos diretamente, porque o código nunca sai do servidor; o navegador baixa menos JavaScript, o que melhora a velocidade; e o componente pode ser assíncrono, buscando seus próprios dados com `await`. O preço é que ele não pode ter estado, efeitos nem tratadores de evento, porque esses dependem do navegador. Quando um componente precisa disso (um botão que reage a um clique, um formulário com estado, o uso de `localStorage`), você o marca com a diretiva `'use client'` no topo do arquivo e ele passa a ser um Client Component, enviado ao navegador e hidratado para ganhar interatividade. A diretiva funciona como uma fronteira: tudo que ele importa também entra no pacote do cliente. A separação reflete uma ideia antiga da arquitetura web, a de manter no servidor o que é dado e segredo e levar ao cliente só o que é interação, agora expressa dentro do próprio React.

**Aprofundamento tático:** A estratégia que funciona é empurrar a fronteira `'use client'` para as folhas da árvore. A página e o layout continuam sendo Server Components que buscam os dados; só o botão de "concluir aula" ou o campo de busca viram Client Components, pequenos e isolados. Os dados passam de servidor para cliente como props, e precisam ser serializáveis (textos, números, objetos simples; nunca funções nem instâncias de classe). Para evitar vazamento acidental, o pacote `server-only` faz o build falhar se um módulo com segredos for importado por um Client Component. E um critério simples de decisão: se o componente usa `useState`, `useEffect`, um evento como `onClick` ou uma API do navegador, ele é cliente; se só lê dados e devolve markup, ele é servidor.

**Exemplo prático:**
```tsx
// app/cursos/[course]/aulas/[slug]/page.tsx  (Server Component)
import { getLessonBySlug } from '@/lib/courses';
import { BotaoConcluir } from './BotaoConcluir';

export default async function Aula({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const aula = await getLessonBySlug(slug);
  if (!aula) return <p>Aula não encontrada</p>;
  return (
    <article>
      <h1>{aula.title}</h1>
      <p>{aula.objetivo}</p>
      <BotaoConcluir aulaId={aula.id} />
    </article>
  );
}
```
```tsx
// BotaoConcluir.tsx  (Client Component)
'use client';
import { useState } from 'react';

export function BotaoConcluir({ aulaId }: { aulaId: string }) {
  const [feito, setFeito] = useState(false);
  return <button onClick={() => setFeito(true)}>{feito ? 'Concluída' : 'Marcar como concluída'}</button>;
}
```
A busca no banco e o texto da aula ficam no servidor; só o pequeno botão, que precisa reagir ao clique, vai para o navegador. A chave do banco, que no projeto é a service role do Supabase, nunca é exposta.

**Contraexemplo:** Colocar `'use client'` no topo da página inteira "só para funcionar" e buscar os dados dentro de um `useEffect`. A página inteira vira JavaScript no cliente, o conteúdo só aparece depois do carregamento e da requisição extra, e a lógica de acesso ao banco precisa de uma API intermediária só para existir. É escrever o mesmo código de antes do App Router, perdendo todas as vantagens dele.

**Erro comum:** Importar um módulo que usa segredos (como o cliente do banco com chave de serviço) dentro de um Client Component. O código é empacotado e enviado ao navegador, e a chave pode acabar visível para qualquer visitante. A proteção é manter esses módulos usados apenas em arquivos de servidor e marcá-los com `server-only`.

**Exercício de fixação:** Pegue uma página com uma lista de itens e um campo de busca. Faça a página buscar os dados como Server Component e isole o campo de busca num Client Component que filtra a lista recebida por props. Abra a aba Network do navegador e compare o tamanho do JavaScript carregado com uma versão em que a página inteira é `'use client'`.

**Para ir além:** Leia na documentação do Next.js as páginas "Server and Client Components" e "Composition Patterns", e na do React a seção sobre Server Components, para entender a serialização de props e o padrão de passar Server Components como `children` de um Client Component.

---

## 2.5 Tailwind e design tokens em código

**Objetivo:** Estilizar com Tailwind CSS de forma sistemática, ancorando as classes em design tokens definidos num único lugar, em vez de valores soltos espalhados pelo código.

**Conceito central:** Tailwind é um framework de CSS utilitário: em vez de escrever regras em um arquivo separado, você aplica classes pequenas, cada uma com uma única função (`p-4` para padding, `text-lg` para tamanho de fonte, `flex` para layout), direto no JSX. Isso incomoda no início, e Adam Wathan, criador do Tailwind, defendeu a abordagem no artigo "CSS Utility Classes and Separation of Concerns" (2017): o acoplamento entre HTML e CSS existe de qualquer jeito, e as classes utilitárias o tornam explícito, eliminam a dificuldade de nomear coisas e impedem que o CSS cresça sem controle, já que nenhuma mudança num lugar afeta outro. A segunda metade da ideia é o que faz o Tailwind funcionar em equipe: o arquivo `tailwind.config.ts` é onde você define os design tokens do projeto, aqueles valores nomeados que você viu em Web Design na aula de variáveis CSS e design tokens: a paleta de cores, a escala de espaçamento, os tamanhos de fonte. Cada classe utilitária é uma leitura desse sistema, então `bg-primary` sempre usa a cor que você definiu, e mudar a cor da marca é editar uma linha. O Tailwind também é mobile-first por padrão, o mesmo princípio da aula de responsividade: classes sem prefixo valem para tela pequena, e prefixos como `md:` e `lg:` acrescentam regras conforme a tela cresce.

**Aprofundamento tático:** Defina os tokens da marca no `theme.extend` do config (cores semânticas como `primary` e `surface`, não nomes soltos como `azul2`), e evite valores arbitrários como `w-[437px]` ou `text-[13px]`, que contornam o sistema; se um valor se repete, ele merece virar token. Quando um conjunto de classes se repete, o remédio é extrair um componente React (`<Botao>`), não criar uma classe CSS com `@apply`: o componente reutiliza estrutura e estilo juntos, que é a forma de reuso natural do React. Nunca monte nomes de classe dinamicamente (`` `bg-${cor}-500` ``): o Tailwind lê o código procurando strings de classe completas e, se a string nunca aparece inteira, a classe não é gerada. Mapeie as variações em um objeto com os nomes completos. E mantenha estados de foco visíveis (`focus-visible:ring-2`), porque tirar o contorno de foco sem substituto quebra a navegação por teclado.

**Exemplo prático:**
```tsx
const variantes = {
  primario: 'bg-primary text-white hover:bg-primary/90',
  secundario: 'border border-gray-300 text-gray-900 hover:bg-gray-50',
} as const;

export function Botao({
  variante = 'primario',
  ...props
}: { variante?: keyof typeof variantes } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`rounded-lg px-4 py-2 font-medium focus-visible:ring-2 focus-visible:ring-primary ${variantes[variante]}`}
      {...props}
    />
  );
}
```
O componente concentra o estilo uma única vez, as variações usam nomes de classe completos (que o Tailwind consegue ler), `primary` vem do token definido no config, e o foco de teclado continua visível.

**Contraexemplo:** Um projeto em que cada tela usa cores em hexadecimal escritas à mão (`text-[#3b82f6]` aqui, `text-[#3a80f4]` ali), espaçamentos arbitrários e botões copiados com pequenas diferenças. É exatamente o problema de "sopa de valores" que o design system procura evitar: a marca muda de tom e ninguém sabe em quantos lugares mexer, e os botões nunca ficam iguais.

**Erro comum:** Concatenar classes dinamicamente (`` `text-${erro ? 'red' : 'green'}-600` ``) e descobrir em produção que o estilo sumiu. O Tailwind gera só as classes que encontra escritas por inteiro no código; para estados variáveis, escreva as duas strings completas e escolha entre elas.

**Exercício de fixação:** Defina no `tailwind.config.ts` três cores semânticas (`primary`, `surface`, `danger`) e use-as para construir um componente `Botao` com duas variações e um `Cartao`. Depois troque o valor de `primary` e confirme que todos os usos mudam sem tocar nos componentes. Por fim, ative a simulação de daltonismo do DevTools e verifique o contraste do botão.

**Para ir além:** Leia a documentação do Tailwind sobre "Theme configuration" e "Reusing Styles", o artigo de Adam Wathan sobre classes utilitárias e o livro "Atomic Design", de Brad Frost, para conectar tokens e componentes.

---

## 2.6 Renderização e cache: SSG, SSR e ISR *(aula avançada)*

**Objetivo:** Escolher, para cada página, quando o HTML é gerado (no build, a cada requisição ou de tempos em tempos), e controlar o cache para equilibrar velocidade e atualidade dos dados.

**Conceito central:** Toda página precisa, em algum momento, virar HTML. A pergunta é quando. No SSG (Static Site Generation), o HTML é gerado uma vez, no build, e servido pronto a todos; é o mais rápido e barato, e ideal para conteúdo que muda pouco. No SSR (Server-Side Rendering), o HTML é gerado no servidor a cada requisição; é o certo quando a página depende de quem pede (um painel pessoal) ou de dados que precisam estar sempre frescos, ao custo de mais trabalho por visita. No ISR (Incremental Static Regeneration), a página é estática, mas regenerada em segundo plano depois de um intervalo ou sob demanda, combinando a velocidade do estático com a atualização do dinâmico. O CSR (Client-Side Rendering) é o caso em que o navegador monta a tela com JavaScript depois de carregar. O artigo "Rendering on the Web", de Jason Miller e Addy Osmani, no web.dev, mapeia esses modelos e seus compromissos, e a lição é que não existe um vencedor universal: cada página tem a sua melhor escolha. No App Router, o Next.js trata uma rota como estática por padrão e a torna dinâmica quando ela usa algo que só existe por requisição, como `cookies()`, `headers()` ou `searchParams`. O desempenho dessa escolha aparece diretamente nas métricas de velocidade que você viu em Web Design, especialmente no tempo até o maior elemento visível.

**Aprofundamento tático:** Classifique cada página com duas perguntas: o conteúdo é igual para todo mundo? E com que frequência muda? Conteúdo igual para todos que muda raramente (landing, página de curso, artigo) pede estático ou ISR; conteúdo pessoal (painel, carrinho) pede dinâmico. Para ISR, defina o intervalo com `revalidate` e, quando uma ação do sistema altera os dados (publicar uma aula, atualizar um preço), invalide o cache imediatamente com `revalidatePath` ou `revalidateTag`, em vez de esperar o intervalo. Um cuidado importante: os padrões de cache do Next.js mudaram entre versões, e o comportamento padrão de `fetch` e de rotas não é o mesmo em todas, então confirme na documentação da versão que o projeto usa em vez de assumir.

**Exemplo prático:**
```tsx
// app/cursos/[course]/page.tsx -> página pública, igual para todos, muda pouco
export const revalidate = 3600; // regenera no máximo a cada hora

// app/(admin)/dashboard/page.tsx -> dados em tempo real do painel
export const dynamic = 'force-dynamic';
```
```ts
// após publicar ou editar uma aula, em uma Server Action ou rota de API:
import { revalidatePath } from 'next/cache';
revalidatePath('/cursos/marketing');
```
A página de curso é servida como arquivo estático rápido e se atualiza sozinha a cada hora, ou na hora, quando a edição chama `revalidatePath`. O painel administrativo, que mostra números do momento, é sempre gerado a cada requisição.

**Contraexemplo:** Forçar todas as páginas como dinâmicas "para garantir que os dados estejam sempre frescos", inclusive uma landing que muda duas vezes por mês. O servidor refaz o mesmo trabalho milhares de vezes, o tempo de resposta sobe e a conta de infraestrutura também, sem nenhum ganho visível. O erro oposto é mais grave: colocar em cache uma resposta que contém dados pessoais, o que pode servir os dados de uma pessoa a outra.

**Erro comum:** Salvar um dado e continuar vendo a versão antiga na página, porque ela estava em cache e ninguém a invalidou. Toda escrita que afeta uma página estática precisa vir acompanhada da invalidação correspondente, com `revalidatePath` ou `revalidateTag`; é um dos passos que mais se esquece quando a função de gravação é escrita antes de se pensar no cache.

**Exercício de fixação:** Liste todas as páginas de um projeto seu (real ou fictício) e classifique cada uma como estática, ISR ou dinâmica, justificando com as duas perguntas da aula. Em seguida, implemente a página de listagem como ISR com `revalidate`, altere um dado e meça quanto tempo a atualização leva a aparecer, e depois adicione `revalidatePath` e meça de novo.

**Para ir além:** Leia no web.dev o artigo "Rendering on the Web" e, na documentação do Next.js, as páginas sobre "Caching" e "Revalidating", prestando atenção às notas de versão sobre mudanças de comportamento padrão.

---


# Módulo 3 — Back-end e APIs

## 3.1 HTTP, REST e códigos de status

**Objetivo:** Ler e desenhar conversas HTTP com precisão: escolher o método certo, devolver o código de status que descreve o que realmente aconteceu e entender o que REST significa de verdade.

**Conceito central:** Toda comunicação entre navegador e servidor é uma troca de mensagens HTTP: um pedido (request), com método, URL, cabeçalhos e, às vezes, corpo, e uma resposta (response), com código de status, cabeçalhos e corpo. O protocolo é sem estado: cada pedido chega ao servidor sem memória do anterior, e é por isso que existem cookies e tokens para carregar identidade de um pedido ao outro. O método diz a intenção: GET lê, POST cria ou executa uma ação, PUT substitui, PATCH altera parcialmente, DELETE remove. A especificação RFC 9110 (HTTP Semantics) define duas propriedades que importam muito no dia a dia: um método é seguro se não altera nada no servidor (GET), e é idempotente se repetir o mesmo pedido produz o mesmo efeito de executá-lo uma vez (GET, PUT e DELETE são; POST não é). O código de status é um contrato com quem consome: a família 2xx indica sucesso, 3xx redirecionamento, 4xx erro de quem pediu e 5xx erro do servidor. REST, por sua vez, vem da tese de doutorado de Roy Fielding (2000) e descreve um estilo arquitetural, com restrições como cliente-servidor, ausência de estado, cache e interface uniforme, em que tudo é um recurso identificado por uma URL. O Richardson Maturity Model, comentado por Martin Fowler, é útil porque mostra que a maioria das "APIs REST" do mercado é, na prática, uma API de recursos sobre HTTP, e isso é suficiente para quase todo produto.

**Aprofundamento tático:** Decore um conjunto pequeno de códigos e use-os com disciplina: 200 (deu certo), 201 (criado), 204 (deu certo, sem corpo), 400 (pedido malformado), 401 (não autenticado: não sei quem você é), 403 (autenticado, mas sem permissão), 404 (não existe), 409 (conflito, como um e-mail já cadastrado), 422 (entendi o formato, mas os dados são inválidos), 429 (muitos pedidos) e 500 (erro inesperado do servidor). A confusão mais frequente é entre 401 e 403, e a distinção ajuda o cliente a decidir o que fazer: no primeiro caso, pedir login; no segundo, avisar que não há acesso. Modele as URLs como substantivos no plural (`/cursos`, `/cursos/42/aulas`) e deixe o verbo para o método HTTP, em vez de `/criarCurso` e `/deletarAula`.

**Exemplo prático:** Qualquer pedido pode ser inspecionado no terminal com `curl -i`, que mostra cabeçalhos e status:
```bash
curl -i -X POST https://exemplo.com/api/matriculas \
  -H "Content-Type: application/json" \
  -d '{"cursoId":"marketing"}'
```
A resposta de uma criação bem-sucedida deveria começar com `HTTP/1.1 201 Created`, enquanto um e-mail duplicado devolveria `409 Conflict` com uma mensagem explicando o motivo. O cliente decide o que fazer olhando apenas o número, sem precisar interpretar o texto da mensagem.

**Contraexemplo:** APIs que respondem sempre `200 OK` e colocam no corpo `{"erro": true, "mensagem": "..."}`. Para o cliente, para os logs e para as ferramentas de monitoramento, tudo parece sucesso; os alertas de taxa de erro nunca disparam e cada consumidor precisa inventar sua própria forma de detectar falhas. O status existe exatamente para evitar isso.

**Erro comum:** Usar GET para ações que alteram dados (`GET /api/deletar?id=7`). Como GET é considerado seguro, navegadores, extensões de pré-carregamento e robôs de busca podem disparar o pedido sem ninguém clicar, e um simples rastreamento da página pode apagar registros. Tudo que altera estado deve usar POST, PUT, PATCH ou DELETE.

**Exercício de fixação:** Escolha um site que use API aberta (a de CEP ViaCEP, por exemplo) e, com `curl -i`, faça um pedido válido e um inválido. Anote o código de status e os cabeçalhos de cada resposta, e escreva, para o caso inválido, qual código você escolheria para cada erro possível (formato errado, não encontrado, limite excedido) e por quê.

**Para ir além:** Leia a RFC 9110 (seção sobre métodos e semântica de status), o capítulo 5 da tese de Roy Fielding e o artigo "Richardson Maturity Model" no site de Martin Fowler.

---

## 3.2 Route Handlers

**Objetivo:** Criar endpoints HTTP no Next.js com Route Handlers, mantendo o arquivo da rota fino e a lógica de negócio em funções separadas.

**Conceito central:** O Next.js permite que o mesmo projeto que renderiza páginas também responda a pedidos de API, sem um servidor separado. Isso é feito com os Route Handlers: um arquivo chamado `route.ts` dentro de uma pasta de `app/` que exporta funções com o nome do método HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`). Cada função recebe um objeto `Request` e devolve um `Response`, e aqui há uma boa notícia: esses dois objetos seguem os padrões web (os mesmos do `fetch`), então o que você aprende serve também em outros ambientes e não é uma API exclusiva do framework. Para ler o corpo de um pedido, usa-se `await request.json()`; para responder, `Response.json(dados, { status: 201 })`. A URL do endpoint segue a mesma regra de pastas das páginas, então `app/api/dashboard/route.ts`, que já existe neste projeto, responde em `/api/dashboard`. A recomendação que organiza tudo isso vem da separação em camadas que você viu na aula 1.1: o Route Handler pertence à camada de apresentação da API, o seu trabalho é traduzir HTTP em chamadas de função e de volta, e a regra de negócio vive em funções comuns, testáveis sem precisar de um servidor HTTP.

**Aprofundamento tático:** Um handler saudável faz quatro coisas, nessa ordem: lê e valida a entrada, verifica quem está pedindo e se tem permissão, chama uma função de negócio e traduz o resultado em um status e um corpo. Tudo que for mais que isso (consulta ao banco, cálculo, envio de e-mail) deve morar em módulos como `lib/courses.ts`, que o projeto já usa para buscar cursos. Isso permite reaproveitar a mesma função numa página, numa Server Action e num teste. Use sempre o código de status certo, conforme a aula anterior, e devolva erros num formato consistente. Atenção também ao comportamento de cache: dependendo da versão do Next.js, handlers `GET` podem ser tratados como estáticos quando não leem nada da requisição, então confira a documentação para o seu caso.

**Exemplo prático:**
```ts
// app/api/matriculas/route.ts
import { matricular } from '@/lib/courses';

export async function POST(request: Request) {
  let corpo: unknown;
  try {
    corpo = await request.json();
  } catch {
    return Response.json({ erro: 'JSON inválido' }, { status: 400 });
  }

  const cursoId = (corpo as { cursoId?: unknown })?.cursoId;
  if (typeof cursoId !== 'string') {
    return Response.json({ erro: 'cursoId é obrigatório' }, { status: 422 });
  }

  const matricula = await matricular(cursoId);
  return Response.json(matricula, { status: 201 });
}
```
O handler só traduz: trata JSON quebrado, confere o campo, chama `matricular` (que vive em `lib/` e pode ser testada sozinha) e devolve 201. Na próxima aula, a verificação manual de `cursoId` será substituída por um esquema de validação.

**Contraexemplo:** Um handler de 150 linhas com a consulta SQL escrita no meio, a validação feita em `if` encadeados, o cálculo de preço e o disparo de e-mail, tudo junto. Para testar uma única regra é preciso simular um pedido HTTP completo, e a mesma lógica acaba copiada na Server Action e no painel administrativo, com pequenas diferenças que viram bugs.

**Erro comum:** Chamar `request.json()` sem proteção. Se alguém enviar um corpo vazio ou malformado, a função lança uma exceção e o usuário recebe um 500 genérico, que parece falha do servidor quando foi erro de quem chamou. Outro erro frequente é devolver ao cliente a mensagem interna de uma exceção (`erro.message`), que pode revelar nomes de tabelas, caminhos e detalhes da infraestrutura.

**Exercício de fixação:** Crie um endpoint `POST /api/contato` que receba nome e mensagem, valide que ambos são textos não vazios, grave numa lista em memória e responda 201. Teste com `curl` quatro cenários: pedido válido, JSON quebrado, campo faltando e método errado (`GET`). Em cada caso, confirme que o status devolvido é o mais adequado.

**Para ir além:** Leia na documentação do Next.js a página "Route Handlers" e, no MDN, as referências das interfaces `Request` e `Response`, para ver tudo que elas oferecem além do que usamos aqui.

---

## 3.3 Validação de entrada e tratamento de erros

**Objetivo:** Validar todo dado que entra no sistema na fronteira, com esquemas declarativos, e separar erros esperados (devolvidos com clareza) de erros inesperados (registrados e escondidos do usuário).

**Conceito central:** Na aula 1.5, vimos que os tipos do TypeScript são apagados na compilação e não protegem contra dados que chegam de fora. Corpo de requisição, parâmetros de URL, campos de formulário e respostas de serviços externos são todos "não confiáveis" até serem verificados. Esse ponto onde o dado de fora cruza para dentro do sistema é a fronteira de confiança, e é ali, e em nenhum outro lugar, que a validação deve acontecer. A biblioteca Zod é a ferramenta mais comum para isso no ecossistema TypeScript: você descreve o formato esperado como um esquema, e o Zod ao mesmo tempo verifica o dado em tempo de execução e gera o tipo estático correspondente. O método `safeParse` não lança exceção: devolve um objeto dizendo se deu certo, com os dados limpos, ou se falhou, com a lista de problemas por campo. A validação feita só no navegador, como as de `required` e `pattern` que você viu em Web Design, é uma conveniência de usabilidade e nada mais: qualquer pessoa pode chamar a API diretamente, sem passar pela sua tela. A segurança exige que o servidor valide de novo. O OWASP, que mantém a lista dos principais riscos de segurança web, coloca a falta de validação de entrada na raiz de várias categorias, incluindo injeção.

**Aprofundamento tático:** Prefira validar por lista de permissão: definir exatamente o que é aceito, em vez de tentar listar o que é proibido. Comece o esquema pelo mais restritivo (tipo, tamanho máximo, formato) e afrouxe só com motivo. Separe os erros em duas classes. Os esperados são consequência do uso normal (dados inválidos, recurso inexistente, conflito) e devem voltar ao cliente com status 4xx e uma mensagem útil, de preferência num formato consistente; a RFC 9457 (Problem Details for HTTP APIs) propõe um desenho padrão para isso. Os inesperados são bugs ou falhas de infraestrutura e devem voltar como 500 com mensagem genérica, enquanto o detalhe técnico (com um identificador de correlação) é registrado no log do servidor para você investigar. Assim o usuário não vê informação sensível, e você não perde a pista.

**Exemplo prático:**
```ts
import { z } from 'zod';

const NovaMatricula = z.object({
  cursoId: z.string().min(1).max(64),
  email: z.string().email(),
});

export async function POST(request: Request) {
  const resultado = NovaMatricula.safeParse(await request.json().catch(() => null));
  if (!resultado.success) {
    return Response.json(
      { erro: 'Dados inválidos', campos: resultado.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const { cursoId, email } = resultado.data; // já tipado: { cursoId: string; email: string }
  // ...chama a lógica de negócio
  return Response.json({ ok: true }, { status: 201 });
}
```
Se o e-mail estiver malformado, o cliente recebe um 422 com `campos: { email: [...] }`, pronto para exibir junto ao campo certo. Depois do `safeParse`, `resultado.data` tem o tipo correto sem nenhuma asserção manual.

**Contraexemplo:** Escrever `const body = await request.json() as Matricula` e usar `body.cursoId` direto numa consulta. O `as` só silencia o compilador, e o servidor passa a confiar no que o cliente mandar. Se o campo vier como objeto, array ou com dez megabytes de texto, o comportamento vai de erros incompreensíveis a brechas reais de segurança.

**Erro comum:** Gravar no banco um objeto montado a partir do corpo inteiro da requisição (`insert({ ...body })`). Quem chama pode incluir campos que você nunca previu, como `role: 'admin'` ou `status: 'pago'`, e o sistema os grava. É a vulnerabilidade chamada mass assignment. O Zod ajuda porque, por padrão, um `z.object` descarta as chaves que não estão no esquema, e você deve sempre construir o que é gravado a partir dos dados validados, nunca do corpo bruto.

**Exercício de fixação:** Escreva um esquema Zod para um cadastro com nome (2 a 80 caracteres), e-mail, idade (inteiro entre 13 e 120) e um campo opcional de telefone. Aplique-o a um endpoint e teste com cinco entradas diferentes, incluindo uma com um campo extra `role: 'admin'`. Confirme que o campo extra não chega à função de gravação.

**Para ir além:** Leia a documentação do Zod sobre `safeParse`, `refine` e `coerce`, a RFC 9457 e a página do OWASP sobre validação de entrada (Input Validation Cheat Sheet).

---

## 3.4 Server Actions

**Objetivo:** Usar Server Actions para mutações disparadas pela própria interface, entendendo que cada uma é, por baixo, um endpoint público que exige validação e autorização.

**Conceito central:** Até aqui, para que um botão gravasse algo, você precisaria criar um Route Handler, escrever um `fetch` no cliente, tratar o estado de carregamento e atualizar a tela. As Server Actions simplificam esse caminho: uma função assíncrona marcada com `'use server'` roda no servidor e pode ser usada diretamente como `action` de um `<form>` ou chamada a partir de um Client Component. O formulário funciona mesmo antes de o JavaScript carregar, o que é conhecido como melhoria progressiva, e depois da gravação você pode invalidar o cache com `revalidatePath`, que vimos na aula 2.6, para a página refletir o novo dado. O hook `useActionState`, nas versões atuais do React, devolve o resultado da última execução e um indicador de envio, e é o que permite mostrar erros de validação ao lado dos campos. Essa conveniência esconde, porém, um ponto que precisa estar claro desde o início: uma Server Action é, por baixo, um endpoint HTTP que o framework cria e expõe, e qualquer pessoa pode chamá-lo com dados que não vieram do seu formulário. A documentação do Next.js sobre segurança de dados diz exatamente isso: trate cada Server Action como uma rota de API pública, com validação, autenticação e autorização próprias.

**Aprofundamento tático:** A regra de escolha entre as duas ferramentas é simples. Use Server Action quando a mutação nasce da sua própria interface (enviar formulário, marcar aula como concluída). Use Route Handler quando o consumidor é externo ou não é React: um aplicativo móvel, um parceiro, um webhook, que veremos adiante. Dentro da action, siga sempre a mesma ordem: validar a entrada com Zod, descobrir quem está executando a partir da sessão (nunca a partir de um campo enviado pelo cliente), checar a permissão, executar a regra de negócio e só então invalidar o cache. Devolva um resultado simples e serializável (`{ ok: true }` ou `{ ok: false, erros }`), que o formulário usa para se atualizar; não lance exceções para erros que fazem parte do uso normal.

**Exemplo prático:**
```tsx
// app/contato/actions.ts
'use server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const Mensagem = z.object({
  nome: z.string().min(2).max(80),
  texto: z.string().min(10).max(1000),
});

export async function enviarMensagem(_anterior: unknown, formData: FormData) {
  const r = Mensagem.safeParse(Object.fromEntries(formData));
  if (!r.success) return { ok: false, erros: r.error.flatten().fieldErrors };

  // ...grava a mensagem usando r.data
  revalidatePath('/contato');
  return { ok: true, erros: {} };
}
```
```tsx
// app/contato/Formulario.tsx
'use client';
import { useActionState } from 'react';
import { enviarMensagem } from './actions';

export function Formulario() {
  const [estado, acao, enviando] = useActionState(enviarMensagem, { ok: false, erros: {} });
  return (
    <form action={acao}>
      <input name="nome" />
      <textarea name="texto" />
      <button disabled={enviando}>Enviar</button>
      {estado.ok && <p>Mensagem enviada.</p>}
    </form>
  );
}
```
A validação roda no servidor, o resultado volta para o formulário e a página é atualizada, sem escrever uma rota nem um `fetch`.

**Contraexemplo:** Uma action que recebe `userId` como argumento e confia nele: `async function excluirConta(userId: string)`. Como a action é um endpoint, qualquer pessoa pode chamar essa função com o `userId` de outra, e o sistema apaga a conta errada. A identidade deve vir da sessão no servidor, nunca de um parâmetro enviado pelo cliente.

**Erro comum:** Achar que, porque a action só aparece no seu formulário, só o seu formulário pode chamá-la. Esconder o botão de quem não tem permissão melhora a interface, mas não protege nada. A verificação precisa estar dentro da própria action, executada toda vez, no servidor.

**Exercício de fixação:** Implemente o formulário de contato do exemplo com uma Server Action e `useActionState`, mostrando as mensagens de erro junto a cada campo. Em seguida, com `curl` ou o DevTools, tente enviar à action dados inválidos e dados com campos extras sem passar pelo formulário, e confirme que a validação do servidor os rejeita.

**Para ir além:** Leia na documentação do Next.js as páginas "Forms and Mutations" e o guia de segurança de dados, e na do React as páginas sobre `useActionState` e `useFormStatus`.

---

## 3.5 Design de API: paginação, versionamento e idempotência

**Objetivo:** Desenhar APIs que continuam funcionando quando os dados crescem, o contrato evolui e o cliente repete um pedido por falha de rede.

**Conceito central:** Uma API é uma interface com o mesmo peso que uma tela: depois que alguém a usa, mudá-la custa caro. Três decisões de desenho aparecem em quase todo projeto e são difíceis de corrigir depois. A primeira é paginação. Devolver uma lista inteira funciona com cem registros e derruba o servidor com cem mil. Existem duas abordagens principais. Na paginação por deslocamento (`?page=3&limit=20`), o banco precisa percorrer e descartar as linhas anteriores, o que fica lento nas páginas profundas, e resultados podem repetir ou pular itens se algo for inserido entre duas requisições. Na paginação por cursor, o cliente envia um ponteiro para o último item visto (`?depois=<id>`) e o servidor continua dali, o que é estável e eficiente. A segunda decisão é versionamento: a regra de ouro é que mudanças aditivas (campos novos) não quebram quem já consome, enquanto remover ou renomear um campo quebra. Quando a quebra é inevitável, publica-se uma nova versão (`/v2/cursos`) e mantém-se a antiga por um prazo combinado. A terceira é idempotência: se um pedido falha por timeout, o cliente não sabe se foi processado, e repeti-lo não pode cobrar duas vezes. A solução, popularizada pela API do Stripe, é um cabeçalho `Idempotency-Key`: o servidor guarda a chave e, se receber o mesmo pedido de novo, devolve o resultado da primeira execução. Guias como o Google API Design Guide reúnem essas e outras convenções de forma sistemática.

**Aprofundamento tático:** Defina, desde o primeiro endpoint de listagem, um limite máximo de itens por página (mesmo que o cliente peça mais) e uma ordenação determinística, com um critério de desempate como o `id`, porque cursor e ordenação instável não combinam. Devolva a lista dentro de um objeto (`{ itens, proximoCursor }`), e não como um array solto: isso permite acrescentar metadados depois sem quebrar o contrato. Trate o formato de resposta como contrato público: nomes consistentes, datas em ISO 8601, erros sempre no mesmo desenho. Para operações que não podem se repetir (pagamento, criação de pedido), exija a chave de idempotência e guarde-a numa tabela com restrição de unicidade, de modo que a segunda tentativa simplesmente falhe na inserção e o servidor devolva o resultado salvo.

**Exemplo prático:**
```ts
// paginação por cursor com supabase-js: ordem estável por "position"
const LIMITE = 20;

export async function listarAulas(cursoId: string, depois?: number) {
  let q = supabase
    .from('lessons')
    .select('id, title, position')
    .eq('course_id', cursoId)
    .order('position')
    .limit(LIMITE + 1); // busca um a mais para saber se há próxima página

  if (depois !== undefined) q = q.gt('position', depois);

  const { data } = await q;
  const itens = (data ?? []).slice(0, LIMITE);
  const temMais = (data ?? []).length > LIMITE;
  return { itens, proximoCursor: temMais ? itens[itens.length - 1].position : null };
}
```
O cliente pede a próxima página enviando `proximoCursor` de volta. Buscar um item a mais evita uma consulta extra só para descobrir se existe continuação, e o resultado é estável mesmo que novas aulas sejam inseridas.

**Contraexemplo:** Uma API móvel que devolve `"preco"` como número e, na versão seguinte, passa a devolver `"preco"` como objeto com moeda e valor, sem avisar e sem versionar. Todos os aplicativos já instalados nos celulares começam a falhar, e como o usuário demora semanas para atualizar, a empresa precisa manter um remendo no servidor por meses. Uma mudança aditiva (um novo campo `precoDetalhado`) teria evitado o problema.

**Erro comum:** Criar endpoints de pagamento ou de criação de pedido sem proteção contra repetição. Em redes móveis, timeouts e reenvios são rotina; sem idempotência, o cliente que clicou uma vez e viu a tela travar acaba cobrado duas vezes depois de um retry automático. Isso não é caso raro, é comportamento esperado de qualquer sistema distribuído.

**Exercício de fixação:** Implemente um endpoint de listagem com paginação por cursor, limite máximo de 50 itens e ordenação com desempate por `id`. Teste inserindo itens entre duas requisições e confirme que nenhum se repete nem é pulado. Depois escreva, em prosa, como você versionaria uma mudança que remove um campo.

**Para ir além:** Leia o Google API Design Guide (cloud.google.com/apis/design), a documentação do Stripe sobre requisições idempotentes e o guia de diretrizes de API REST da Microsoft, e pesquise a especificação OpenAPI para descrever contratos de forma legível por máquinas.

---

## 3.6 Integrações e webhooks *(aula avançada)*

**Objetivo:** Integrar serviços externos com segurança e resiliência, recebendo webhooks com assinatura verificada e tratando entregas repetidas, atrasadas e fora de ordem.

**Conceito central:** Quando seu sistema precisa saber que algo aconteceu em outro (um pagamento aprovado, um e-mail devolvido, um commit publicado), há duas formas de descobrir. Você pode perguntar de tempos em tempos (polling), o que é simples e desperdiça requisições, ou o outro serviço pode avisar você, chamando uma URL sua assim que o evento ocorre: isso é um webhook, um callback HTTP. O modelo é eficiente, mas inverte a relação de confiança, porque agora qualquer pessoa na internet pode, em tese, enviar um POST para essa URL fingindo ser o provedor. A defesa padrão é a assinatura: o provedor calcula um HMAC (um código de autenticação baseado em uma chave secreta compartilhada) sobre o corpo exato da mensagem e envia no cabeçalho, e o seu servidor recalcula e compara. Só uma mensagem assinada com o segredo é aceita. Há mais dois fatos de engenharia que as pessoas descobrem do jeito difícil. Provedores garantem entrega pelo menos uma vez, não exatamente uma vez: o mesmo evento pode chegar duplicado, porque se a sua resposta demorar ou falhar eles tentam de novo. E a ordem não é garantida: um evento "pagamento cancelado" pode chegar antes de "pagamento criado". O livro "Designing Data-Intensive Applications", de Martin Kleppmann, trata dessas garantias de entrega e de por que a idempotência é a resposta.

**Aprofundamento tático:** Um receptor de webhook confiável segue quatro regras. Primeiro, leia o corpo bruto (`await request.text()`) e calcule a assinatura sobre ele antes de interpretar o JSON, porque reserializar o objeto pode alterar a ordem das chaves e invalidar o cálculo. Segundo, compare as assinaturas com uma função de tempo constante (`timingSafeEqual`), que não vaza informação pela diferença de tempo de resposta. Terceiro, guarde o identificador de cada evento numa tabela com restrição de unicidade: se o evento já foi processado, responda 200 e não faça nada. Quarto, responda rápido com um 2xx e deixe o trabalho pesado para um processamento em segundo plano, para não estourar o tempo limite do provedor. Para chamadas de saída, defina sempre um timeout e, em caso de falha, repita com espera exponencial e variação aleatória (jitter), técnica descrita por Marc Brooker no blog de arquitetura da AWS, para que várias instâncias não retentem todas ao mesmo tempo.

**Exemplo prático:**
```ts
// app/api/webhooks/pagamento/route.ts  (cada provedor usa seu próprio cabeçalho e formato)
import { createHmac, timingSafeEqual } from 'node:crypto';

export async function POST(request: Request) {
  const bruto = await request.text();
  const recebida = Buffer.from(request.headers.get('x-assinatura') ?? '');
  const esperada = Buffer.from(
    createHmac('sha256', process.env.WEBHOOK_SECRET!).update(bruto).digest('hex')
  );

  if (recebida.length !== esperada.length || !timingSafeEqual(recebida, esperada)) {
    return new Response('assinatura inválida', { status: 401 });
  }

  const evento = JSON.parse(bruto) as { id: string; tipo: string };
  const { error } = await supabase.from('eventos_processados').insert({ id: evento.id });
  if (error) return new Response(null, { status: 200 }); // já processado: ignora duplicata

  // ...processa o evento (ou enfileira)
  return new Response(null, { status: 200 });
}
```
Uma mensagem sem assinatura válida é rejeitada, e uma entrega repetida do mesmo evento esbarra na restrição de unicidade da tabela e é ignorada com segurança.

**Contraexemplo:** Um endpoint de webhook sem verificação de assinatura que, ao receber `{ "tipo": "pagamento_aprovado", "pedidoId": 42 }`, libera o acesso ao curso. Qualquer pessoa que descubra a URL pode enviar essa mensagem e receber o produto de graça, sem pagar. É um dos erros de segurança mais comuns e mais caros em integrações de pagamento.

**Erro comum:** Processar o evento por inteiro antes de responder. Se o processamento leva mais do que o limite do provedor, ele considera a entrega falha e tenta de novo, e o mesmo evento é processado duas vezes, o que, sem idempotência, significa liberar duas vezes, enviar dois e-mails ou registrar dois lançamentos.

**Exercício de fixação:** Implemente um endpoint de webhook com verificação de assinatura HMAC e uma tabela de eventos processados. Envie com `curl` cinco mensagens: uma válida, a mesma válida de novo, uma com assinatura errada, uma com corpo alterado e uma sem cabeçalho. Confirme que só a primeira altera o estado e que as outras são rejeitadas ou ignoradas.

**Para ir além:** Leia a documentação de webhooks de um provedor de pagamentos (o Stripe tem um guia de referência bem completo), o artigo "Exponential Backoff And Jitter", de Marc Brooker, e o capítulo sobre garantias de entrega em "Designing Data-Intensive Applications".

---


# Módulo 4 — Banco de dados

## 4.1 Modelagem relacional

**Objetivo:** Modelar dados em tabelas relacionadas, com chaves e restrições que garantam a integridade no próprio banco, em vez de depender de que todo o código se comporte bem.

**Conceito central:** O modelo relacional foi proposto por Edgar Codd em 1970, no artigo "A Relational Model of Data for Large Shared Data Banks", e continua sendo a base dos bancos mais usados do mundo. A ideia é guardar os dados em tabelas (relações), onde cada linha é um fato e cada coluna é um atributo com tipo definido. Duas peças dão estrutura a tudo. A chave primária identifica cada linha de forma única (no Evolveacademy, um `uuid` gerado pelo banco). A chave estrangeira aponta para a chave primária de outra tabela e cria o vínculo: `modules.course_id` referencia `courses.id`, o que diz ao banco que todo módulo pertence a um curso que existe. Os vínculos têm três formatos. Um para muitos (um curso tem muitos módulos) é o mais comum, e a chave estrangeira fica no lado "muitos". Muitos para muitos (um aluno faz vários cursos, um curso tem vários alunos) exige uma tabela intermediária; `enrollments` cumpre esse papel e ainda carrega atributos próprios do vínculo, como `status` e `enrolled_at`. Um para um é raro e geralmente indica que duas tabelas poderiam ser uma só. A segunda grande ideia é a normalização: cada fato deve ser guardado uma única vez. A formulação mais citada para o terceiro nível é que cada coluna deve depender "da chave, de toda a chave e de nada além da chave", e o benefício prático é que corrigir um dado exige alterar um único lugar.

**Aprofundamento tático:** Modele em três passos. Primeiro, liste os substantivos do negócio (curso, módulo, aula, aluno, matrícula); cada um tende a virar uma tabela. Segundo, para cada par, pergunte a cardinalidade: um aluno tem quantas matrículas? uma matrícula pertence a quantos cursos? Terceiro, escreva as regras que o banco deve impor: o que é obrigatório (`not null`), o que não pode repetir (`unique`, como `unique (user_id, course_id)` para impedir matrícula duplicada), que valores são válidos (`check (status in ('active', 'cancelled'))`) e o que acontece com os filhos quando o pai é apagado (`on delete cascade`). Restrições no banco funcionam como a última linha de defesa: o código pode ter um bug, a restrição não tem. Desnormalizar (repetir um dado de propósito para ganhar velocidade) é uma decisão legítima, mas deve vir depois de medir um problema real, nunca por hábito.

**Exemplo prático:** O esquema real deste projeto, resumido:
```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null
);

create table modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses(id) on delete cascade,
  position int not null,
  title text not null
);

create table enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  course_id uuid not null references courses(id) on delete cascade,
  status text not null default 'active' check (status in ('active', 'cancelled')),
  unique (user_id, course_id)
);
```
O banco sozinho impede um módulo sem curso, uma matrícula duplicada e um status inventado, independentemente de qual parte do código tente gravar.

**Contraexemplo:** Uma única tabela `aulas` em que cada linha repete o título e a descrição do curso, e uma coluna `tags` com valores separados por vírgula (`"html,css,layout"`). Renomear o curso exige atualizar centenas de linhas, e uma linha esquecida deixa o sistema com dois nomes para o mesmo curso. Buscar todas as aulas com a tag "css" exige varrer texto, e não há como garantir que as tags sigam um padrão. Uma tabela de tags e uma tabela de ligação resolveriam os dois problemas.

**Erro comum:** Criar tabelas sem restrições, "porque o código valida". O código muda, é reescrito, ganha uma segunda porta de entrada (um script de importação, um painel administrativo) e, em algum momento, grava um dado inválido. Dados inconsistentes no banco são os erros mais caros, porque são descobertos meses depois, quando já alimentaram relatórios e decisões.

**Exercício de fixação:** Modele o banco de uma livraria online com livros, autores, clientes e pedidos. Identifique as cardinalidades (um livro pode ter vários autores? um pedido tem vários livros?), crie as tabelas intermediárias necessárias e escreva pelo menos uma restrição `unique`, uma `check` e uma `on delete` justificada. Desenhe o diagrama antes de escrever o SQL.

**Para ir além:** Leia o artigo original de Edgar Codd (1970), o livro "Database Design for Mere Mortals", de Michael Hernandez, e a documentação do PostgreSQL sobre restrições (constraints).

---

## 4.2 SQL essencial

**Objetivo:** Escrever as consultas SQL que cobrem a maior parte do trabalho real (filtrar, juntar, agrupar e alterar dados) e evitar as armadilhas de `NULL`, de alterações sem filtro e de injeção.

**Conceito central:** SQL é uma linguagem declarativa: você descreve o resultado que quer e o banco decide como obtê-lo. Isso é diferente de tudo que você escreveu em JavaScript, onde você descreve os passos. O núcleo cabe numa mão. `SELECT` escolhe colunas, `FROM` diz a tabela, `WHERE` filtra linhas, `ORDER BY` ordena e `LIMIT` restringe a quantidade. `JOIN` combina tabelas pelas chaves estrangeiras: o `INNER JOIN` devolve só as linhas com correspondência nos dois lados, e o `LEFT JOIN` mantém todas as linhas da esquerda, mesmo sem correspondente. `GROUP BY` agrupa linhas e funções de agregação (`count`, `sum`, `avg`) resumem cada grupo. `INSERT`, `UPDATE` e `DELETE` alteram dados. Um conceito que surpreende quem vem de programação é o `NULL`: ele representa "valor desconhecido", e por isso `coluna = NULL` nunca é verdadeiro (nem `coluna <> NULL`); a comparação correta é `IS NULL`. Por fim, as transações (`BEGIN` ... `COMMIT`) agrupam várias operações em uma só unidade que acontece por inteiro ou não acontece, a propriedade de atomicidade que compõe o conhecido ACID e que protege operações como "criar pedido e baixar estoque".

**Aprofundamento tático:** Escreva consultas em camadas: comece pelo `FROM` e pelos `JOIN` que trazem os dados, adicione o `WHERE`, só depois o `GROUP BY`. Selecione apenas as colunas de que precisa, em vez de `select *`, principalmente em tabelas com colunas grandes (no nosso projeto, os campos de texto das aulas). Antes de rodar qualquer `UPDATE` ou `DELETE` em dados reais, escreva primeiro um `SELECT` com o mesmo `WHERE` e confira quantas linhas voltam; esquecer o `WHERE` altera a tabela inteira. E nunca monte SQL concatenando texto vindo do usuário: use consultas parametrizadas, em que o valor viaja separado da instrução e o banco nunca o interpreta como código. A biblioteca `supabase-js`, que o projeto usa, já monta consultas parametrizadas por baixo; o risco reaparece quando alguém escreve SQL à mão.

**Exemplo prático:**
```sql
-- quantas aulas cada módulo do curso de marketing tem
select m.position, m.title, count(l.id) as total_aulas
from modules m
join courses c on c.id = m.course_id
left join lessons l on l.module_id = m.id
where c.slug = 'marketing'
group by m.id, m.position, m.title
order by m.position;

-- matrículas ativas por curso, só cursos com ao menos uma
select c.title, count(*) as alunos
from enrollments e
join courses c on c.id = e.course_id
where e.status = 'active'
group by c.title
having count(*) >= 1;
```
O primeiro usa `LEFT JOIN` para listar também módulos que ainda não têm aulas, que sumiriam com um `INNER JOIN`. O segundo usa `HAVING` para filtrar depois da agregação, algo que o `WHERE` não consegue fazer.

**Contraexemplo:** Montar a consulta como `"select * from users where email = '" + email + "'"`. Se alguém digitar `' or '1'='1` no campo de e-mail, a condição passa a ser sempre verdadeira e a consulta devolve todos os usuários; com variações mais elaboradas, é possível ler outras tabelas ou apagar dados. É a injeção de SQL, uma das vulnerabilidades mais antigas e mais exploradas da web, e é totalmente evitável com parâmetros.

**Erro comum:** Filtrar `NULL` com igualdade (`where deleted_at = null`), que nunca devolve linha alguma e faz parecer que não há dados. O correto é `where deleted_at is null`. O mesmo vale para contagens: `count(coluna)` ignora os `NULL`, enquanto `count(*)` conta todas as linhas, e confundir os dois produz números que parecem plausíveis e estão errados.

**Exercício de fixação:** No esquema do projeto, escreva três consultas: (1) as cinco aulas de menor `position` de um curso, (2) quantas aulas cada curso tem, incluindo cursos sem nenhuma, (3) os alunos com mais de uma matrícula ativa. Para cada uma, escreva antes, em português, o resultado que você espera, e compare com o que o banco devolve.

**Para ir além:** Leia o tutorial de SQL da documentação do PostgreSQL, o livro "SQL Antipatterns", de Bill Karwin, e pesquise o conceito de "lógica de três valores" para entender o comportamento do `NULL` a fundo.

---

## 4.3 Postgres e Supabase

**Objetivo:** Entender o que o Supabase oferece sobre o PostgreSQL, usar o cliente `supabase-js` corretamente (incluindo o tratamento de erro) e distinguir a chave pública da chave de serviço.

**Conceito central:** O PostgreSQL é um banco relacional de código aberto, com décadas de desenvolvimento, conhecido pela robustez, pela aderência ao padrão SQL e pelas extensões. O Supabase é uma plataforma que entrega um Postgres gerenciado e, em volta dele, serviços prontos: uma API REST gerada automaticamente a partir das tabelas, autenticação, armazenamento de arquivos e comunicação em tempo real. O ponto mais importante para decidir se vale a pena é que, por baixo, é Postgres de verdade: o SQL que você escreve, as extensões (este projeto usa a `pgcrypto`, para gerar UUIDs) e os dados são portáveis, e você pode migrar para outro Postgres se precisar. O que é específico da plataforma são as peças de integração, como a autenticação e as políticas de segurança por linha, que veremos na aula 4.6. O acesso se faz por chaves. A chave anônima (anon) é pensada para ir ao navegador e está sujeita às regras de segurança por linha; a chave de serviço (service role) ignora essas regras, tem poder total sobre o banco e jamais pode sair do servidor. É exatamente por isso que o arquivo `lib/supabase.ts` do projeto avisa que não deve ser importado em Client Components, e que as tabelas do esquema ativam o RLS sem criar políticas: com isso, a chave pública não consegue ler nada, e todo acesso passa pelo servidor.

**Aprofundamento tático:** O `supabase-js` oferece um construtor de consultas encadeadas que se traduz em SQL parametrizado: `.from('lessons').select('id, title').eq('course_id', id).order('position')`. Para trazer dados relacionados em uma única ida ao banco, o select aceita relações aninhadas, como `select('*, modules(*)')`, aproveitando as chaves estrangeiras. Entre os finais de consulta, `.single()` espera exatamente uma linha e devolve erro se houver zero ou mais de uma, enquanto `.maybeSingle()` aceita zero ou uma, e a escolha entre os dois deve refletir se a ausência é um erro ou um caso normal. A regra mais importante, porém, é esta: o `supabase-js` não lança exceção quando a consulta falha; ele devolve um objeto `{ data, error }`. Ignorar `error` é o jeito mais comum de transformar uma falha de infraestrutura em um comportamento enganoso.

**Exemplo prático:**
```ts
const { data: aula, error } = await supabase
  .from('lessons')
  .select('id, title, slug')
  .eq('slug', slug)
  .maybeSingle();

if (error) throw error;          // falha de banco: erro inesperado, vira 500 e entra no log
if (!aula) return notFound();    // sem erro e sem dado: a aula realmente não existe
```
A diferença entre as duas saídas é o que separa "o banco está fora do ar" de "essa URL não existe". Tratá-las igual faria a pessoa ver uma página de "não encontrado" durante uma instabilidade, e a equipe nunca saberia que houve falha.

**Contraexemplo:** Uma consulta que só desestrutura o dado, no padrão `const { data: course } = await supabase...single()` seguido de `if (!course) return null`. É o padrão que a função `getCourseWithModules` do próprio projeto usa hoje: se o banco cair ou a chave estiver errada, o resultado vira "curso não encontrado" (um 404), e quem investigar vai procurar o curso que, na verdade, existe. É um bom exemplo de dívida pequena e real, e corrigi-la é checar o `error` antes de decidir.

**Erro comum:** Usar a chave de serviço em código que roda no navegador, ou prefixá-la com `NEXT_PUBLIC_` para "fazer funcionar". Variáveis com esse prefixo são embutidas no JavaScript enviado ao cliente, e a chave que ignora toda a segurança do banco fica legível por qualquer visitante, que pode então ler e apagar tudo. Chaves de serviço só vivem em variáveis de ambiente do servidor.

**Exercício de fixação:** Crie um projeto gratuito no Supabase, rode o `schema.sql` do repositório e escreva uma função de servidor que busca uma aula pelo slug, tratando separadamente `error` e ausência de dado. Depois derrube de propósito a conexão (use uma URL errada) e confirme que a função lança um erro em vez de devolver "não encontrado".

**Para ir além:** Leia a documentação do Supabase sobre o cliente JavaScript, chaves de API e a visão geral da arquitetura, e a documentação do PostgreSQL para ver o que a plataforma herda dele.

---

## 4.4 Migrations e seed

**Objetivo:** Evoluir o esquema do banco por meio de migrations versionadas e popular dados iniciais com seeds idempotentes, de modo que qualquer ambiente possa ser reconstruído do zero e levado ao estado atual.

**Conceito central:** O código da aplicação vive no Git, com histórico, revisão e possibilidade de voltar atrás. O esquema do banco merece o mesmo tratamento, e é isso que as migrations fazem: cada mudança estrutural (criar uma tabela, adicionar uma coluna, criar um índice) é um arquivo numerado, versionado junto com o código e aplicado em ordem. O banco guarda quais migrations já rodou, de forma que cada ambiente (seu computador, o de teste, o de produção) chega ao mesmo estado aplicando só as que faltam. O livro "Refactoring Databases", de Scott Ambler e Pramod Sadalage, e o artigo "Evolutionary Database Design", de Martin Fowler e Pramod Sadalage, defendem essa prática como a base para mudar um banco sem medo. Hoje, o Evolveacademy usa um único arquivo `supabase/schema.sql` com `create table if not exists`. Isso funciona para a primeira instalação, mas tem um limite claro: se você alterar uma coluna nesse arquivo, ele não faz nada em um banco que já tem a tabela, porque o `if not exists` pula a criação. Para evoluir, é preciso migrations, e o Supabase oferece a CLI para isso (`supabase migration new` cria o arquivo, `supabase db push` aplica). O seed é o outro lado: dados que precisam existir para o sistema funcionar, como os cursos e as aulas, e deve ser idempotente, ou seja, rodar duas vezes deixa o banco no mesmo estado de rodar uma.

**Aprofundamento tático:** Mudanças perigosas devem ser feitas em passos pequenos que nunca deixam o sistema quebrado, padrão conhecido como expand and contract. Para renomear uma coluna sem derrubar a aplicação, em vez de renomear de uma vez: (1) adicione a coluna nova, aceitando nulos; (2) faça o código gravar nas duas; (3) copie os dados antigos para a nova (backfill); (4) mude o código para ler só da nova; (5) por fim, remova a antiga numa migration posterior. Cada passo é um deploy seguro e reversível. Nunca edite uma migration já aplicada em outro ambiente: crie uma nova que corrija. Para o seed, use `upsert` com uma coluna única como chave de conflito, como faz o `seedCourses.ts` do projeto (`onConflict: 'slug'`), e separe dados de referência (cursos, papéis) de dados fictícios de desenvolvimento, que nunca devem ir à produção.

**Exemplo prático:**
```sql
-- supabase/migrations/20261101120000_add_lesson_duration.sql
alter table lessons add column duration_minutes int;

update lessons set duration_minutes = 10 where duration_minutes is null;

alter table lessons alter column duration_minutes set not null;
alter table lessons add constraint lessons_duration_positive check (duration_minutes > 0);
```
A migration adiciona a coluna, preenche as linhas existentes e só então impõe `not null` e a regra de valor positivo. Se a ordem fosse inversa, o `not null` falharia por causa das linhas antigas. Em uma tabela grande, o preenchimento também deveria ser feito em lotes, para não bloquear o uso.

**Contraexemplo:** Alterar a tabela direto no painel do banco de produção, "só dessa vez", para resolver uma urgência. A mudança não fica registrada em nenhum arquivo, o ambiente de desenvolvimento passa a ter um esquema diferente do de produção, e a próxima pessoa que subir o projeto do zero recebe um banco sem a coluna que o código espera. Esse descompasso, conhecido como drift de esquema, costuma ser descoberto no pior momento, durante um deploy.

**Erro comum:** Escrever um seed que apenas insere, sem conflito tratado. Na primeira execução funciona; na segunda, duplica todos os registros ou falha por violação de unicidade, e quem precisar repopular um ambiente fica com dados duplicados. Um seed deve ser seguro para rodar quantas vezes for preciso.

**Exercício de fixação:** Instale a CLI do Supabase, inicialize um projeto local e escreva duas migrations: uma que cria uma tabela `avaliacoes` ligada a `lessons`, e outra que adiciona uma coluna `nota` com `check (nota between 1 and 5)`. Aplique-as, escreva um seed com `upsert` que insira três avaliações, rode-o duas vezes e confirme que o número de linhas não muda.

**Para ir além:** Leia o artigo "Evolutionary Database Design", de Martin Fowler e Pramod Sadalage, e a documentação do Supabase sobre migrations e gestão de múltiplos ambientes. Compare também com a abordagem de ferramentas como Prisma Migrate e Drizzle Kit.

---

## 4.5 Índices, N+1 e performance de consulta

**Objetivo:** Diagnosticar por que uma consulta está lenta usando o plano de execução, criar índices com critério e eliminar o padrão N+1 que multiplica idas ao banco.

**Conceito central:** Sem ajuda, para achar as linhas de uma tabela que satisfazem um filtro, o banco precisa ler a tabela inteira, o chamado sequential scan. Com cem linhas isso é imperceptível; com dez milhões, é o que derruba o sistema. Um índice é uma estrutura auxiliar, por padrão uma árvore B-tree no Postgres, que permite localizar linhas rapidamente por uma coluna, como o índice remissivo de um livro. O custo é real: cada índice ocupa espaço e torna escritas mais lentas, porque precisa ser atualizado a cada inserção ou alteração. O Postgres cria índices sozinho para chaves primárias e restrições `unique` (por isso buscar aula por `slug`, que é único, já é rápido), mas há um detalhe que pega muita gente: ele não cria índice automaticamente nas colunas de chave estrangeira. No esquema do projeto, `lessons.course_id` e `lessons.module_id` não têm índice, o que significa que buscar as aulas de um curso faz varredura da tabela inteira e, conforme o catálogo cresce, isso piora. Para ver o que o banco faz, existe o `EXPLAIN ANALYZE`, que mostra o plano e o tempo reais: `Seq Scan` indica varredura completa, `Index Scan` indica uso de índice. O livro de referência gratuito sobre o assunto é "Use The Index, Luke", de Markus Winand.

**Aprofundamento tático:** O processo é sempre o mesmo: medir, mudar, medir de novo. Pegue a consulta lenta, rode-a com `EXPLAIN ANALYZE`, crie o índice candidato e compare. Em índices de várias colunas, a ordem importa: um índice em `(user_id, course_id)` serve consultas filtradas por `user_id` sozinho ou pelos dois, mas não ajuda uma consulta que filtra só por `course_id`. Aplicar uma função à coluna na consulta (`where lower(email) = 'x'`) impede o uso de um índice comum sobre `email`, e a solução é um índice sobre a própria expressão. O segundo grande vilão de desempenho está no código, não no banco: o padrão N+1. Ele acontece quando você faz uma consulta para listar N itens e depois uma consulta adicional para cada item, totalizando N+1 idas ao banco. Cada ida custa latência de rede, e cem itens viram cento e uma requisições. A correção é buscar tudo de uma vez, com um `JOIN`, uma relação aninhada ou um filtro `in`, e agrupar o resultado em memória.

**Exemplo prático:**
```sql
-- diagnóstico
explain analyze select id, title from lessons where course_id = '...';
-- antes: Seq Scan on lessons ...

create index lessons_course_id_idx on lessons (course_id);
create index lessons_module_id_idx on lessons (module_id);
-- depois: Index Scan using lessons_course_id_idx ...
```
```ts
// N+1: uma consulta por módulo
for (const m of modulos) {
  m.aulas = (await supabase.from('lessons').select('*').eq('module_id', m.id)).data;
}

// sem N+1: uma consulta para todas, agrupadas em memória (como getCourseWithModules faz)
const { data: aulas } = await supabase.from('lessons').select('*').eq('course_id', cursoId);
for (const m of modulos) {
  m.aulas = (aulas ?? []).filter((a) => a.module_id === m.id);
}
```
A função `getCourseWithModules`, que alimenta a página do curso, já evita o N+1: faz três consultas fixas (curso, módulos e todas as aulas) e monta a estrutura em memória, independente de quantos módulos existam.

**Contraexemplo:** Criar um índice em cada coluna de cada tabela "por precaução". Cada escrita passa a atualizar uma dezena de estruturas, o armazenamento cresce, e a maior parte desses índices nunca é usada por nenhuma consulta real. Índices devem nascer de uma consulta lenta medida, não de ansiedade.

**Erro comum:** Otimizar sem medir. É comum reescrever uma consulta ou adicionar um índice por intuição e nunca conferir se o plano mudou: às vezes o índice nem é usado, porque a tabela é pequena e o banco corretamente prefere a varredura. Donald Knuth escreveu que a otimização prematura é a raiz de muito mal em programação, e a defesa é o `EXPLAIN` antes de qualquer mudança.

**Exercício de fixação:** Em uma tabela com 100 mil linhas geradas por `generate_series`, escolha uma consulta filtrada por uma coluna sem índice e registre o tempo do `EXPLAIN ANALYZE`. Crie o índice, repita a medição e compare. Depois escreva um trecho de código com N+1 sobre essa tabela e reescreva-o com uma única consulta, medindo o número de idas ao banco em cada versão.

**Para ir além:** Leia "Use The Index, Luke" (use-the-index-luke.com), a documentação do PostgreSQL sobre índices e sobre `EXPLAIN`, e pesquise "índice parcial" e "índice de cobertura" para os recursos além do básico.

---

## 4.6 Row Level Security e multi-tenant *(aula avançada)*

**Objetivo:** Usar o Row Level Security do Postgres para impor, dentro do banco, quais linhas cada pessoa pode ver e alterar, e escolher uma estratégia de multi-tenant adequada ao produto.

**Conceito central:** Até aqui, a segurança do projeto está inteira no servidor: o código decide quem pode ver o quê, e o banco confia nele porque o acesso usa a chave de serviço. O Row Level Security (RLS) acrescenta uma segunda camada, dentro do próprio banco: você ativa o RLS numa tabela (`alter table enrollments enable row level security`) e passa a escrever políticas, regras que o Postgres avalia linha a linha em toda consulta. Quando o RLS está ativo e não há nenhuma política, o padrão é negar tudo, que é exatamente o que o `schema.sql` do projeto faz de propósito. Uma política tem duas cláusulas centrais: `using` define quais linhas existentes a pessoa enxerga ou pode alterar, e `with check` valida as linhas que ela tenta inserir ou modificar. No Supabase, a função `auth.uid()` devolve o identificador de quem está autenticado, extraído do token da requisição, o que permite escrever regras do tipo "só vejo as minhas matrículas". As funções do banco para quem acessa são `anon` (visitante), `authenticated` (logado) e `service_role`, esta última com a capacidade de ignorar todas as políticas. Esse último ponto tem uma consequência importante e honesta: como o Evolveacademy acessa tudo com a service role no servidor, o RLS hoje não protege nada além de bloquear a chave pública; a autorização real vive no código, assunto da aula 5.1.

**Aprofundamento tático:** O RLS brilha quando o navegador fala direto com o banco, usando a chave pública e o token do usuário, sem um servidor no meio. Nesse desenho, as políticas são a única barreira, e precisam ser tratadas com o rigor de código de segurança: cada tabela exposta tem o RLS ativo e cada operação (`select`, `insert`, `update`, `delete`) tem uma política explícita. Em produtos para várias empresas ou organizações, o multi-tenant pode ser feito de três formas: um banco por cliente (isolamento máximo, custo e operação altos), um esquema por cliente (meio-termo) ou tabelas compartilhadas com uma coluna `tenant_id` filtrada por política (mais barato e simples de operar, com o isolamento garantido pelas regras). A terceira é a mais comum em produtos SaaS e depende de índices na coluna de tenant. Por desempenho, a documentação do Supabase recomenda escrever `(select auth.uid())` em vez de `auth.uid()` direto na política, o que faz o Postgres calcular o valor uma vez por consulta, e não uma vez por linha.

**Exemplo prático:**
```sql
alter table enrollments enable row level security;

create policy "aluno lê as próprias matrículas"
on enrollments for select
to authenticated
using (user_id = (select auth.uid()));

create policy "aluno só cria matrícula para si"
on enrollments for insert
to authenticated
with check (user_id = (select auth.uid()));
```
Com essas duas políticas, um aluno autenticado só enxerga as próprias matrículas e não consegue inserir uma em nome de outra pessoa, mesmo que envie um `user_id` diferente. Para o RLS funcionar assim, o `user_id` precisa corresponder ao usuário do sistema de autenticação, o que exigiria ligar a tabela `users` ao Supabase Auth.

**Contraexemplo:** Tabelas do esquema público do Supabase sem RLS ativo. A API REST gerada automaticamente expõe essas tabelas, e a chave pública, que fica à vista no código do navegador, passa a bastar para ler, e até alterar, todos os dados. Esse é um dos incidentes mais comuns com a plataforma, e a causa não é um ataque sofisticado, é um `enable row level security` esquecido.

**Erro comum:** Escrever políticas permissivas demais para "fazer funcionar", como `using (true)`, ou esquecer o `with check` numa política de escrita. Sem o `with check`, a pessoa pode inserir ou atualizar linhas que ela própria não poderia ver, incluindo ligá-las a outro usuário ou a outro tenant. Teste cada política com um usuário comum, não com o administrador, porque o administrador sempre passa.

**Exercício de fixação:** Em um projeto Supabase de teste, crie uma tabela `notas` com `user_id`, ative o RLS, escreva as quatro políticas (`select`, `insert`, `update`, `delete`) restritas ao dono e teste com dois usuários diferentes. Tente, com o segundo, ler e alterar as notas do primeiro, e depois inserir uma nota com o `user_id` do primeiro. Registre quais tentativas falharam e por quê.

**Para ir além:** Leia a documentação do Supabase sobre Row Level Security e a do PostgreSQL sobre `CREATE POLICY`, e pesquise as estratégias de multi-tenancy em bancos relacionais para comparar o custo e o isolamento de cada uma.

---


# Módulo 5 — Autenticação, segurança e pagamentos

## 5.1 Autenticação vs autorização
## 5.2 Sessões, cookies e JWT
## 5.3 OWASP Top 10 aplicado
## 5.4 Segredos e variáveis de ambiente
## 5.5 LGPD no código: dados pessoais
## 5.6 Pagamentos: checkout, webhooks e liberação de acesso *(aula avançada)*
## 5.7 Rate limiting, abuso e logs de auditoria *(aula avançada)*

# Módulo 6 — Qualidade, testes e deploy

## 6.1 Pirâmide de testes
## 6.2 Testes unitários e de integração
## 6.3 E2E com Playwright
## 6.4 CI/CD com GitHub Actions e Vercel
## 6.5 Observabilidade: logs, erros e métricas
## 6.6 Performance e escalabilidade da aplicação *(aula avançada)*

# Módulo 7 — Arquitetura, IA e carreira

## 7.1 Arquitetura: monólito modular vs microsserviços
## 7.2 IA no desenvolvimento: código assistido e LLMs em produto
## 7.3 Tendências e o que não muda
## 7.4 Escopo e precificação de software sob medida
## 7.5 Seu projeto full-stack de 90 dias *(aula avançada — fechamento do curso)*

---

# Glossário

(a escrever na Fase 8)
