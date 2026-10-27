# Auditoria do curso Full-Stack e plano de correção

Data: 2026-10-27 · Escopo: conteúdo (`docs/curso-fullstack.md`, 42 aulas, 7 módulos, glossário), integração (seed, landing, banco) e a plataforma que entrega o curso (Next.js + Supabase).

**Veredito:** a estrutura do curso está íntegra e o conteúdo tem boa densidade, mas **não está pronto para publicação pública**. Há 2 bloqueadores críticos na plataforma (dependências com vulnerabilidade crítica e painel administrativo aberto), 8 pendências altas de plataforma e 4 erros altos de conteúdo. Nenhum deles exige reescrever o curso: o plano abaixo corrige tudo em 7 fases curtas.

Legenda de severidade: **Crítico** bloqueia qualquer publicação · **Alto** corrigir antes do lançamento · **Médio** melhora qualidade percebida · **Baixo** desejável.

---

## 1. O que foi verificado (e como)

| Verificação | Método | Resultado |
|---|---|---|
| Estrutura | Script com a mesma regex do `seedCourses.ts` | 42/42 aulas com os 8 campos; 7 módulos (6/6/6/6/7/6/5); glossário com 27 termos |
| Banco = markdown | Consulta somente leitura ao Supabase | 7 módulos e 42 aulas no banco, 0 campos vazios, 0 aulas faltando, slugs `fullstack-M-A` |
| Markdown vazando na tela | Busca por `**`, listas, tabelas, links, títulos fora de código | 0 ocorrências |
| Referências entre aulas | Extração de todo "aula X.Y" | 52 referências, 0 quebradas; 2 "para frente" legítimas (4.3→4.6, 4.6→5.1) |
| Repetição / texto padronizado | Trechos de 7 palavras em ≥4 aulas; aberturas repetidas | 0 |
| Código TS/JS/JSON | `ts.transpileModule` (somente sintaxe) | 33/33 blocos sem erro de sintaxe |
| Código SQL | Executado num Postgres embutido (PGlite) | 7/7 blocos rodam; função de rate limit testada: 5 permitidas, 2 bloqueadas, liberada após a janela |
| Densidade | Palavras por aula, por campo | Full-Stack 715 · Marketing 682 · Web Design 457 |
| Plataforma no navegador | Landing e aulas, desktop e 375px, console, cabeçalhos, status de rotas | ver seção 3 |
| Dependências | `npm audit` | 6 vulnerabilidades em produção (1 crítica, 4 altas, 1 moderada); 9 no total |
| `useActionState` (aula 3.4) | `tsc` com arquivo temporário no repositório | tipa corretamente |

**Não foi verificado:** Lighthouse e Core Web Vitals; comportamento em produção (Vercel); leitura editorial linha a linha das ~30 mil palavras; fatos e fontes contra a internet (as fontes foram citadas de memória; ver CT10); tipos completos dos trechos de código (só sintaxe); execução real dos exemplos de Vitest, Playwright, k6 e GitHub Actions; políticas RLS contra Supabase Auth real; revisão jurídica.

---

## 2. Erros e pendências de conteúdo

| ID | Sev. | Onde | Problema | Correção |
|---|---|---|---|---|
| CT1 | Alto | 3.5 | O exemplo de paginação por cursor ordena por `position`, que no schema é **por módulo** (1..6 em cada módulo). Ao paginar as aulas de um curso, o `gt('position', cursor)` repete e pula aulas. Contradiz o próprio texto da aula, que exige desempate por `id`. | Paginar por módulo (`module_id`) ou usar cursor composto `(module.position, lesson.position)`; ou trocar o exemplo por uma tabela com chave monotônica (`created_at, id`). |
| CT2 | Alto | 4.3, 6.4, 7.3 | Afirmações sobre o estado do repositório que **já ficaram falsas** depois das correções de hoje: 4.3 diz que `getCourseWithModules` ignora `error` (corrigido); 6.4 diz que `npm run lint` está quebrado (corrigido); 7.3 diz `eslint-config-next` 14 e README Next 14 (corrigidos). A causa é estrutural: texto de curso acoplado ao estado vivo do código. | Reescrever como estudo de caso datado, ancorado em commit (`57789c8` e anteriores) ou em exemplos autocontidos. Regra nova: aula não afirma "o projeto hoje tem X" sem referência a um commit. |
| CT3 | Alto | 3.6, 5.5, 5.6, 5.7 | Os exemplos criam tabelas no schema público (`consentimentos`, `rate_limits`, `consumir_limite`) **sem RLS**, o que contradiz a aula 4.6 (no Supabase, tabela pública sem RLS fica exposta pela chave anônima). 3.6 e 5.6 usam `eventos_processados` e `pedidos` sem DDL. | Acrescentar `enable row level security` e `revoke execute ... from anon, authenticated` nos exemplos; incluir o DDL de `eventos_processados` e `pedidos`. |
| CT4 | Alto | 6.3 | O teste usa `page.goto('/cursos/...')` (URL relativa), mas a aula não configura `baseURL`; quem copiar recebe erro de navegação. | Mostrar o `playwright.config.ts` mínimo com `use.baseURL` e `webServer`. |
| CT5 | Médio | 7.1 | Regra `no-restricted-imports` em `.eslintrc.json` (formato legado); o repositório migrou para `eslint.config.mjs` (flat config) e o ESLint 9 usa esse formato. | Reescrever o exemplo em flat config. |
| CT6 | Médio | 1.3 | O texto afirma que `|| 10` trataria `minutos: 0` diferente de `?? 10`, mas o exemplo (`> 10`) dá o **mesmo resultado** com os dois operadores (verificado). A lição principal da aula não é demonstrada. | Trocar por `const duracao = a.minutos ?? 10` e mostrar `0` vs `10`. |
| CT7 | Baixo | 4.2 | `having count(*) >= 1` é tautológico (o `join` já exclui cursos sem matrícula); a aula usa o exemplo para mostrar que o `HAVING` filtra "depois da agregação". | Usar `having count(*) > 1`. |
| CT8 | Médio | 1.2 | Comandos em bash (`&&`, `printf`) não rodam no PowerShell 5.1 do Windows, e a aula não dá variante. Boa parte do público brasileiro usa Windows. | Acrescentar a variante PowerShell ou recomendar Git Bash/WSL no texto. |
| CT9 | Baixo | 7.5 | "módulo 1.1" deveria ser "aula 1.1". | Corrigir o termo. |
| CT10 | Médio | várias | Fontes e fatos citados de memória, sem checagem online. Lista de risco no anexo A. Itens mais sensíveis: CVE-2025-29927 (5.1), estudo METR (7.2), edição do OWASP Top 10 (5.3), indicadores DORA (6.4), comportamento de `params` e cache do Next (2.3, 2.6), artigos 49 do CDC e da LGPD (5.5, 5.6). | Fase F. |
| CT11 | Baixo | Glossário | Distribuição desigual (módulo 6 tem 2 verbetes, módulo 7 tem 1) e faltam termos usados nas aulas (observabilidade, ADR, CSRF, XSS, pooling de conexões, Zod). | Subir para ~32 termos e atualizar a contagem em `seedCourses.ts`. |
| CT12 | Baixo | 1.6 | Aula de Git sem nenhum bloco de comandos (os comandos aparecem só em texto corrido). Também sem bloco: 1.1, 7.3 e 7.5, que são conceituais e aceitáveis. | Acrescentar um bloco `bash` de fluxo de branch, commit e PR. |
| CT13 | Baixo | Todas | "Para ir além" cita fontes sem URL; os exercícios não têm gabarito; os exemplos usam pacotes que não estão no repositório (`zod`, `vitest`, `@playwright/test`, `k6`) e não há repositório-modelo para executá-los. | Fase F/G. |
| DC1 | Baixo | `docs/plano-curso-fullstack.md` | Status ainda "rascunho para aprovação". | Marcar como concluído e apontar para esta auditoria. |

**Pontos fortes confirmados:** exemplos ancorados no schema e nas rotas reais do projeto; contraexemplos honestos (incluindo falhas do próprio repositório); sem repetição de texto padrão entre aulas; SQL e rate limit funcionando; referências cruzadas consistentes.

---

## 3. Erros e pendências da plataforma

| ID | Sev. | Problema | Evidência |
|---|---|---|---|
| PL1 | **Crítico** | **Dependências vulneráveis.** `npm audit --omit=dev`: `next` com vulnerabilidade crítica (bypass de middleware/proxy no App Router), `nanoid`, `postcss`, `sharp` e `source-map-js` altas, `baseline-browser-mapping` moderada. Todas com correção disponível. O repositório não tem `middleware.ts` nem `proxy.ts`, o que reduz o risco prático, mas não elimina o bloqueio de deploy. | `npm audit` |
| PL2 | **Crítico** (se público) | **Painel administrativo e `/api/dashboard` abertos.** É intencional na fase de testes e está documentado no README, mas qualquer deploy público expõe `/dashboard`, `/cursos-admin`, `/settings` e a API. | rotas respondem 200 sem autenticação |
| PL3 | Alto | **Sem cabeçalhos de segurança** (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Content-Security-Policy`, `Strict-Transport-Security`, `Permissions-Policy`) e `X-Powered-By: Next.js` exposto. `next.config.js` está vazio. Contradiz a aula 5.3. | resposta HTTP |
| PL4 | Alto | **Todas as páginas públicas são `force-dynamic`.** Cada visualização de aula faz 4 consultas ao Supabase em 3 idas ao banco (`getLessonBySlug` + 3 em `getCourseWithModules`); `Cache-Control: no-cache`. Em desenvolvimento, 0,9 a 1,5 s por página. O conteúdo é estático. Contradiz a aula 2.6. | `app/**/page.tsx`, medição |
| PL5 | Alto | **SEO ausente.** Aula usa o título genérico "Evolveacademy - Plataforma de Cursos…" nas 126 aulas dos 3 cursos; `meta description` do layout cita só Marketing e Web Design; sem canonical, Open Graph, JSON-LD `Course`, `sitemap.xml` e `robots.txt` (404). Só a página do curso tem `generateMetadata`. | navegador |
| PL6 | Alto | **Acessibilidade.** (a) O laranja `#f59e0b` sobre branco tem contraste 2,15:1 (títulos de seção e link "Voltar"); WCAG AA pede 4,5:1. (b) `<pre>` com rolagem horizontal sem `tabindex="0"` (introduzido por mim na correção de código). (c) Sem landmark `<nav>` nem link "pular para o conteúdo". (d) Texto justificado em coluna estreita no celular. A plataforma viola o que as aulas de Web Design ensinam. | medição no navegador |
| PL7 | Alto | **Sem tratamento de erro nem observabilidade.** Não existem `error.tsx`, `loading.tsx`, nem `not-found.tsx` próprio. Depois da correção de `lib/courses.ts`, uma falha do banco mostra a tela de erro padrão do Next. Sem logs estruturados nem rastreamento de erros. | `git ls-files app` |
| PL8 | Alto | **Glossário prometido e não entregue.** A descrição de cada curso (exibida na home e em "Meus cursos") anuncia "glossário de N termos", mas o seed descarta a seção e não existe rota (`/glossario` e `/cursos/fullstack/glossario` respondem 404). Vale para os 3 cursos. | rotas, `seedCourses.ts` |
| PL9 | Alto | **Sem páginas legais.** `/privacidade`, `/politica-de-privacidade` e `/termos` respondem 404, e o site expõe e-mail de contato. Obrigatório antes de analytics, formulários ou pagamento (aula 5.5). Texto deve vir do jurídico. | rotas |
| PL10 | Alto | **Nenhum teste e nenhuma CI.** Não há testes (nem do parser do seed, que é a peça mais frágil) nem pasta `.github`. O curso ensina o oposto no módulo 6. | `git ls-files` |
| PL11 | Médio | **Seed.** Não remove aulas órfãs (renomear ou apagar uma aula no `.md` deixa o registro antigo); não é transacional; `is_free_preview` marca só a 1.1, mas o app ignora o campo (tudo aberto). | `seedCourses.ts` |
| PL12 | Médio | **Schema.** Sem índices em `lessons.course_id`, `lessons.module_id` e `modules.course_id`; sem `unique (course_id, position)` em módulos nem `unique (module_id, position)` em aulas; `users.password` sem sistema de autenticação (renomear para `password_hash` ou remover); sem `updated_at`. | `supabase/schema.sql` |
| PL13 | Médio | **React 18 com Next 16.** Os `peerDependencies` do Next aceitam React 18, mas o App Router é desenhado para React 19, e a aula 3.4 usa `useActionState`. Tipa corretamente no repositório; o comportamento em execução não foi verificado. | `package.json` |
| PL14 | Médio | **Experiência de curso básica.** Sem marcar aula como concluída (progresso persistido), busca, índice da aula, tempo estimado de leitura ou link para o glossário. Depende de autenticação para persistir progresso. | navegador |
| PL15 | Baixo | Sem analytics de uso (conclusão por aula, abandono) e sem medição de Core Web Vitals reais. | — |

**Já estão bons na plataforma:** `tsc` e `build` passam, `lint` voltou a funcionar, sem erro de console, sem rolagem horizontal nas páginas amostradas em 375px, 404 correto para curso e aula inexistentes, blocos de código legíveis.

---

## 4. Plano de correção

Ordem pensada para reduzir risco primeiro, depois qualidade percebida, depois automação. As fases A, B e C são independentes entre si (arquivos diferentes) e podem rodar em paralelo; a D depende de A e C; a E altera o banco e deve ser feita com cuidado; a F depende de pessoas.

### Fase A: Bloqueadores de release (PL1, PL2, PL3) · estimativa: 0,5 a 1 dia

> **Status: concluída em 2026-10-27.** PL1: `npm audit` zerado (Next 16.2.9 → 16.4.3, piso do `package.json` em `^16.4.3`). PL2: painel e `/api/dashboard` exigem sessão (`lib/adminAuth.ts`, `/admin-login`), fechados por padrão sem `ADMIN_*`. PL3: cabeçalhos de segurança, CSP em produção e `X-Powered-By` removido. Testado em build de produção: sem credencial 307/401, cookie adulterado/expirado/forjado 307/401, login e logout no navegador, hidratação sob CSP sem violações. O teste achou um bug de logout (cookie `__Host-` não era apagado pelo `delete()`), já corrigido. Limite conhecido: sem limite de tentativas no login (só atraso de 600 ms); ver aula 5.7.
- **A1.** Atualizar `next` e dependências afetadas (`npm audit fix`, revisando o diff do lockfile). Testar `build`, `lint`, `tsc` e navegação nos 3 cursos.
- **A2.** Proteger o painel: autenticação mínima (senha única via variável de ambiente + cookie `HttpOnly`, ou proteção da plataforma de hospedagem) em `/dashboard`, `/cursos-admin`, `/settings` e `/api/dashboard`; ou excluí-los do build de produção. Aplicar a verificação no servidor, não só na interface (aula 5.1).
- **A3.** Cabeçalhos de segurança em `next.config.js` (`headers()`), `poweredByHeader: false` e, depois de testar, uma Content-Security-Policy.
- **Saída:** `npm audit --omit=dev` sem alto ou crítico; rotas admin retornam 401/redirect sem credencial; cabeçalhos presentes na resposta.

### Fase B: Correção do conteúdo (CT1 a CT9, DC1) · estimativa: 1 dia

> **Status: concluída em 2026-10-27.** Corrigidos CT1, CT2, CT3, CT4, CT5, CT6, CT7, CT8, CT9, CT12 e DC1; re-semeado (42 aulas idênticas ao markdown). Além da lista: a aula 5.1 também ficou defasada com a Fase A (painel já não está aberto) e foi reescrita; as aulas 4.4, 4.5 e 6.1 e a 1.1 ganharam âncora temporal ("quando este curso foi escrito"). Verificações: SQL 9/9 no PGlite com privilégios no estilo Supabase (RLS ligado nas 4 tabelas dos exemplos; `anon` não executa `consumir_limite`; rate limit 5 permitidas, 2 bloqueadas, liberado depois da janela); paginação da 3.5 provada (cursor só por `position` no curso inteiro devolve 63 de 75 aulas, por módulo devolve 25 de 25); `HAVING count(*) > 1` devolve só o curso com 3 alunos; regra `no-restricted-imports` da 7.1 testada na flat config do ESLint 9 (importa de `@/lib/pagamentos/stripe` falha, de `@/lib/pagamentos` passa); bloco PowerShell da 1.2 executado no PowerShell 5.1; 34/34 blocos TS/JS/JSON sem erro de sintaxe. Pendente do plano original: CT10, CT11 e CT13 (Fases F e G). Ao executar a Fase E (índices e migrations), as aulas 4.4 e 4.5 já estão em tempo passado e não precisam de nova edição.
- **B1.** Corrigir exemplos: CT1 (3.5), CT3 (5.5, 5.7, 3.6, 5.6), CT4 (6.3), CT5 (7.1), CT6 (1.3), CT7 (4.2), CT8 (1.2), CT9 (7.5), CT12 (1.6).
- **B2.** Reescrever as afirmações datadas (CT2) em 4.3, 6.4 e 7.3 como estudo de caso ancorado em commit.
- **B3.** Re-testar os blocos SQL no PGlite e a sintaxe TS/JS; rodar `DRY_RUN` do seed; semear de novo (`npm run seed:course -- fullstack`).
- **B4.** Atualizar o status de `docs/plano-curso-fullstack.md`.
- **Saída:** as verificações da seção 1 repetidas, sem regressão; nenhuma afirmação "o projeto hoje tem X" sem commit de referência.

### Fase C: Plataforma de produção (PL4 a PL8) · estimativa: 2 a 3 dias

> **Status: concluída em 2026-10-27** (PL4, PL5, PL6, PL7 e PL8 resolvidos). **Cache:** home, cursos, aulas e `meus-cursos` viraram ISR de 1 hora com `generateStaticParams` (144 páginas estáticas no build); a resposta de uma aula caiu de ~1 s (dev, 4 consultas) para ~3 ms; páginas já geradas continuam servindo com o banco fora do ar. A lista de módulos deixou de ler o texto das 126 aulas (`select` só das colunas usadas). `POST /api/revalidate` (token, fechado por padrão) é chamado pelo seed. **SEO:** título e descrição únicos por aula, canonical, Open Graph, JSON-LD `Course`, `sitemap.xml` (133 URLs) e `robots.txt`. **Acessibilidade:** novos tokens `accent-*-strong` (contraste de 2,15 e 2,54 para 5,02 a 5,48), skip link, `<nav>`, `main#conteudo`, `<pre>` focável, texto alinhado à esquerda no celular; **axe-core: 0 violações** (WCAG 2.0/2.1 A/AA e boas práticas) na home, curso, aula com código, glossário, login e 404, em desktop e a 375 px (antes: 4 violações numa aula, incluindo contraste sério). **Erros:** `error.tsx` (com código do erro, sem mensagem técnica), `not-found.tsx` em português e log estruturado `db.falha` com a operação. **Glossário:** `/cursos/[course]/glossario` para os 3 cursos (27, 27 e 26 termos), linkado na landing e na aula. Desvios do plano: **`loading.tsx` não foi adotado**: a versão na raiz fazia as rotas protegidas responderem 200 com redirecionamento no cliente, e a versão em `/cursos` deixou a página presa no fallback no servidor de desenvolvimento; como as páginas são estáticas, o benefício era nenhum. Limites conhecidos: `SITE_URL` é lido no build (canonical e sitemap); um build sem credenciais do banco funciona (CI), mas gera home e `meus-cursos` vazias e não deve ser publicado; sem imagem Open Graph; Lighthouse não foi rodado (axe sim). O Next 16 avisa que React 18 está obsoleto (entra na Fase E).
- **C1. Cache:** trocar `force-dynamic` por ISR (`revalidate` de 1 hora) com `generateStaticParams` nas aulas; chamar `revalidatePath` depois do seed; reduzir as consultas por aula a 1 ou 2 (uma só busca com o curso, módulos e aulas).
- **C2. SEO:** `generateMetadata` por aula (título "Aula · Curso | Evolveacademy", descrição a partir do objetivo), canonical, Open Graph, JSON-LD `Course`, `app/sitemap.ts`, `app/robots.ts`, descrição do layout com os 3 cursos.
- **C3. Acessibilidade:** token de cor com contraste ≥ 4,5:1 para títulos e links (substituir o laranja no texto, mantê-lo em elementos decorativos); `tabindex="0"` e `role="region"` com `aria-label` nos `<pre>`; `<nav>` e link "pular para o conteúdo"; texto alinhado à esquerda no celular.
- **C4. Erros:** `app/error.tsx`, `app/not-found.tsx` e `loading.tsx` em português, com o mesmo layout; log estruturado (aula 6.5) nos pontos de acesso ao banco.
- **C5. Glossário:** página `/cursos/[course]/glossario` alimentada pela seção do `.md` (o seed passa a gravar numa tabela `glossary_terms`, ou a página lê o arquivo), com link na landing e na aula; ou remover a promessa da descrição.
- **Saída:** Lighthouse mobile ≥ 90 em desempenho, acessibilidade, SEO e boas práticas na landing e numa aula; `cache-control` com cache; títulos únicos em 100% das aulas; `/sitemap.xml` e `/robots.txt` respondendo 200.

### Fase D: Qualidade automatizada (PL10) · estimativa: 1 a 2 dias · depende de A e C
- **D1.** Extrair `parseMarkdown` do seed para um módulo importável e cobri-lo com Vitest (campos faltando, módulo malformado, título com marca de aula avançada, glossário ignorado). Extrair a regra pura de navegação (aula 6.2) e testá-la.
- **D2.** `scripts/auditContent.ts` (`npm run audit:content`): transforma as verificações deste relatório em checagem repetível (8 campos, contagem do glossário igual à da descrição, referências cruzadas, blocos de código balanceados, SQL no PGlite, densidade mínima de palavras).
- **D3.** Playwright com 3 testes de fumaça (landing e aula de cada curso, título único, sem rolagem horizontal a 375px) e, se possível, uma verificação de acessibilidade com axe.
- **D4.** GitHub Actions: `npm ci`, `lint`, `tsc`, `test`, `audit:content`, `build`; proteção da branch `main` exigindo o resultado.
- **Saída:** CI verde em PR; um erro de parse do seed ou uma aula com campo vazio quebra a esteira antes de chegar ao banco.

### Fase E: Dados e seed (PL11, PL12, PL13) · estimativa: 1 dia
- **E1.** Introduzir `supabase/migrations/` (aula 4.4): índices em `lessons.course_id`, `lessons.module_id`, `modules.course_id`; `unique (course_id, position)` e `unique (module_id, position)`; `updated_at`; `users.password` → `password_hash` (ou remover a coluna). Testar em um banco local ou de teste antes do real.
- **E2.** Seed com poda: remover do banco as aulas e módulos que saíram do `.md` (com `--prune` explícito e `DRY_RUN` mostrando o que seria apagado).
- **E3.** Alinhar para React 19 (e `@types/react` 19) e validar `useActionState` em execução.
- **Saída:** `EXPLAIN` das consultas das páginas usa índice; seed idempotente e sem órfãos; build e testes passam em React 19.

### Fase F: Verificação factual e jurídica (CT10, CT13, PL9) · depende de pessoas
- **F1.** Checar cada afirmação do anexo A na fonte oficial e registrar a data da checagem; incluir URLs em "Para ir além".
- **F2.** Revisão jurídica dos trechos de LGPD e CDC (aulas 5.5, 5.6, 7.4) e redação das páginas de privacidade e termos de uso.
- **F3.** Revisão editorial humana por um segundo leitor técnico (uma amostra de 10 aulas, com ênfase nos módulos 3, 5 e 6).
- **Saída:** anexo A com todos os itens marcados como confirmados ou corrigidos; páginas legais publicadas e linkadas no rodapé.

### Fase G (opcional, pós-lançamento): experiência de curso (PL14, PL15, CT11, CT13)
Autenticação real e progresso persistido (marcar concluída, "continuar de onde parou"); busca; índice da aula e tempo de leitura; analytics respeitando a LGPD; repositório-modelo com os exemplos executáveis e gabaritos dos exercícios; expansão do glossário para ~32 termos.

### Ordem sugerida
1. A (obrigatória, primeiro) em paralelo com B.
2. C.
3. D e E.
4. F em paralelo desde o início, porque depende de terceiros e tem prazo longo.
5. G depois do lançamento.

---

## Anexo A: afirmações a confirmar na fonte (feitas de memória)

| Aula | Afirmação | Risco |
|---|---|---|
| 1.1 | Conceito "T-shaped" popularizado por Tim Brown (IDEO) | baixo |
| 1.4 | Palestra de Philip Roberts, JSConf EU 2014 | baixo |
| 1.6 | Nota posterior de Vincent Driessen sobre o Git Flow; *Accelerate* e desenvolvimento baseado em tronco | baixo |
| 2.3 | `params` é Promise nas versões recentes do Next | médio |
| 2.6 | Padrões de cache do Next mudaram entre versões | médio |
| 3.1, 3.3 | RFC 9110; RFC 9457 (Problem Details) | baixo |
| 3.5, 3.6 | Idempotency-Key (Stripe); artigo de Marc Brooker sobre backoff e jitter | baixo |
| 4.4 | Autoria de *Refactoring Databases* (Ambler e Sadalage) | baixo |
| 4.6 | Recomendação do Supabase de usar `(select auth.uid())` nas políticas | médio |
| 5.1 | CVE-2025-29927 (bypass de middleware do Next.js); BOLA como API1 no OWASP API Top 10 | médio |
| 5.3 | Lista OWASP Top 10 de 2021 e se há edição mais recente | médio |
| 5.5 | Vigência da LGPD (2020) e das sanções (2021); artigos 5º, 6º, 7º, 18 | médio (jurídico) |
| 5.6 | Artigo 49 do CDC (direito de arrependimento); escopo de PCI DSS com checkout hospedado | médio (jurídico) |
| 6.4 | Quatro indicadores DORA (relatórios recentes podem usar outro conjunto) | médio |
| 6.5 | Quatro sinais de ouro (SRE); método RED (Tom Wilkie) | baixo |
| 7.1 | Fowler (*MonolithFirst*, *Microservice Premium*); Conway 1968; ADRs (Nygard) | baixo |
| 7.2 | Estudo randomizado da METR (2025) sobre produtividade com assistentes; OWASP Top 10 para LLMs | médio |
| 7.3 | "Choose Boring Technology" (McKinley); anéis do Technology Radar | baixo |
| 7.4 | Cone da incerteza (Boehm, McConnell); fórmula PERT | baixo |
| 7.5 | Conceito de "apetite" do *Shape Up* | baixo |
