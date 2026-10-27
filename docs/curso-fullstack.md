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
## 2.2 Estado e hooks
## 2.3 Next.js App Router: rotas e layouts
## 2.4 Server Components vs Client Components
## 2.5 Tailwind e design tokens em código
## 2.6 Renderização e cache: SSG, SSR e ISR *(aula avançada)*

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
