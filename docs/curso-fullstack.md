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
## 3.2 Route Handlers
## 3.3 Validação de entrada e tratamento de erros
## 3.4 Server Actions
## 3.5 Design de API: paginação, versionamento e idempotência
## 3.6 Integrações e webhooks *(aula avançada)*

# Módulo 4 — Banco de dados

## 4.1 Modelagem relacional
## 4.2 SQL essencial
## 4.3 Postgres e Supabase
## 4.4 Migrations e seed
## 4.5 Índices, N+1 e performance de consulta
## 4.6 Row Level Security e multi-tenant *(aula avançada)*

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
