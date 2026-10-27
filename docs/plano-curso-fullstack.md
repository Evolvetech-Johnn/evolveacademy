# Plano do 3º curso: Desenvolvimento Web Full-Stack (slug `fullstack`)

Status: concluído (Fases 0 a 9 executadas; correções e plano de qualidade em docs/auditoria-curso-fullstack.md) · Autor: Claude Code · Data: 2026-10-27

## Primary goal

Quem terminou o curso de Web Design (ou já sabe HTML/CSS/JS básico) sai sabendo construir, proteger, testar e publicar uma aplicação web completa com login, banco de dados e pagamento, e tem um projeto de 90 dias pronto para executar. O curso aparece na plataforma com o mesmo padrão dos dois primeiros: 7 módulos, 42 aulas, glossário, landing e seed.

## 1. Diagnóstico: o que existe hoje

| Item | Marketing | Web Design |
|---|---|---|
| Estrutura | 7 módulos, 42 aulas (6/6/6/6/7/6/5) | 7 módulos, 42 aulas (6/6/6/6/7/6/5) |
| Glossário | 26 termos | 27 termos |
| Tamanho | ~29,5 mil palavras (~700/aula) | ~20,4 mil palavras (~485/aula) |
| Estado do conteúdo | **Aprofundado** (7 commits "split n/7") | **Rascunho**, ainda não aprofundado |
| Landing | `lib/courseContent.ts` | `lib/courseContent.ts` |
| Seed | `scripts/seedCourses.ts` (parser por regex, slug `{curso}-{módulo}-{aula}`) | idem |

**Padrão de aula (obrigatório, o parser falha se faltar um campo):** Objetivo · Conceito central (com framework e fonte original) · Aprofundamento tático · Exemplo prático · Contraexemplo · Erro comum · Exercício de fixação · Para ir além.

**Padrão de módulo:** a última aula (6ª, ou 7ª no módulo 5) é marcada `*(aula avançada)*`; o módulo 7 fecha com `*(aula avançada — fechamento do curso)*` e um plano de 90 dias. Módulo 1 parte do zero, módulo 7 cobre IA, tendências, precificação e plano final.

**Achado importante:** Web Design está ~30% mais raso que Marketing. Recomendo aprofundá-lo (mesmo processo dos splits 1–7) em paralelo ou antes do novo curso, porque o 3º curso será comparado com ele.

## 2. Escolha do curso e lógica da sequência

Sequência pedagógica já implícita na EvolveTech: **atrair (Marketing) → projetar a experiência (Web Design) → construir o produto por trás dela (Full-Stack)**.

- O módulo 5 de Web Design termina em JavaScript, Fetch API e "React vs Vue", e o 7.1 fala de Figma-to-code. O próximo degrau natural é o que fica depois do `fetch`: servidor, banco, autenticação, deploy.
- Casa com o serviço comercial da EvolveTech (sistemas sob medida) e com a própria stack da plataforma (Next.js 14, TypeScript, Tailwind, Supabase/Postgres, Vercel). Os exemplos do curso podem ser a própria Evolveacademy, o que dá exemplo real e consistente.
- Pré-requisito declarado: Web Design (módulos 1–5) ou equivalente. O módulo 1 nivela JavaScript moderno e ferramentas.

**Alternativas consideradas (não escolhidas agora):** Vendas e Negociação (complementa Marketing, baixo risco técnico) · Automação e IA para Negócios (muito alinhado à EvolveTech, mas depende do básico de full-stack) · SEO avançado (já coberto em 4.1, 4.5, 6.6 e 7.3 dos cursos atuais, ficaria redundante).

## 3. Estrutura proposta (7 módulos, 42 aulas)

Convenção: `*` = aula avançada.

**Módulo 1: Fundamentos de programação e do ambiente (6)**
1.1 O que é desenvolvimento full-stack (e o que não é) · 1.2 Terminal, Git e Node: ambiente de trabalho · 1.3 JavaScript moderno essencial (ES6+, módulos, escopo) · 1.4 Assincronismo: event loop, promises e async/await · 1.5 TypeScript: tipos como contrato · 1.6* Git em equipe: branches, PRs e commits convencionais

**Módulo 2: Front-end com React e Next.js (6)**
2.1 Componentes e props · 2.2 Estado e hooks · 2.3 Next.js App Router: rotas e layouts · 2.4 Server Components vs Client Components · 2.5 Tailwind e design tokens em código (liga com WD 3.5 e 4.4) · 2.6* Renderização e cache: SSG, SSR e ISR

**Módulo 3: Back-end e APIs (6)**
3.1 HTTP, REST e códigos de status · 3.2 Route Handlers · 3.3 Validação de entrada e tratamento de erros (Zod) · 3.4 Server Actions · 3.5 Design de API: paginação, versionamento, idempotência · 3.6* Integrações e webhooks

**Módulo 4: Banco de dados (6)**
4.1 Modelagem relacional · 4.2 SQL essencial · 4.3 Postgres e Supabase · 4.4 Migrations e seed · 4.5 Índices, N+1 e performance de consulta · 4.6* Row Level Security e multi-tenant

**Módulo 5: Autenticação, segurança e pagamentos (7)**
5.1 Autenticação vs autorização · 5.2 Sessões, cookies e JWT · 5.3 OWASP Top 10 aplicado · 5.4 Segredos e variáveis de ambiente · 5.5 LGPD no código: dados pessoais · 5.6* Pagamentos: checkout, webhooks e liberação de acesso · 5.7* Rate limiting, abuso e logs de auditoria

**Módulo 6: Qualidade, testes e deploy (6)**
6.1 Pirâmide de testes · 6.2 Testes unitários e de integração · 6.3 E2E com Playwright · 6.4 CI/CD com GitHub Actions e Vercel · 6.5 Observabilidade: logs, erros e métricas · 6.6* Performance e escalabilidade da aplicação

**Módulo 7: Arquitetura, IA e carreira (5)**
7.1 Arquitetura: monólito modular vs microsserviços · 7.2 IA no desenvolvimento: código assistido e LLMs em produto · 7.3 Tendências e o que não muda · 7.4 Escopo e precificação de software sob medida (liga com WD 7.4) · 7.5* Seu projeto full-stack de 90 dias (fechamento)

**Autoridades para a landing (`authorities`):** Roy Fielding (REST) · Martin Fowler (arquitetura e pirâmide de testes) · Kent Beck (TDD) · Martin Kleppmann (dados) · OWASP (segurança) · documentação oficial de React/Next.js/Postgres. Cada fonte citada em aula precisa ser conferida antes de entrar no texto.

## 4. Fases de execução (cada uma cabe numa sessão nova)

### Fase 0: Integração técnica (sem conteúdo)
*Serve ao objetivo:* sem isso o curso não aparece nem popula.
1. Criar `docs/curso-fullstack.md` só com o cabeçalho e as 7 linhas `# Módulo N — ...` mais os títulos das 42 aulas (esqueleto).
2. Adicionar `fullstack` em `COURSES` (`scripts/seedCourses.ts:7`) com `md`, `title`, `description`.
3. Adicionar a entrada `fullstack` em `COURSE_CONTENT` (`lib/courseContent.ts`), copiando o formato de `webdesign` (moduleHooks 1–7, benefits, authorities, trustText, faq).
4. Atualizar README (lista de cursos e comandos).
5. Verificar se há lista fixa de cursos (grep por `webdesign` em `app/` e `components/`; o grep inicial não achou, mas confirmar).
*Guarda:* o parser exige todos os 8 campos por aula; no esqueleto, rodar apenas após a fase 1.

### Fases 1–7: um módulo por fase, no ritmo dos splits do Marketing
Commit por módulo: `content: escreve Módulo N (<título>) - split N/7`.
Para cada aula: copiar a estrutura de uma aula de referência (Marketing 1.1 para tom e profundidade, Web Design 1.3 para aulas com código) e escrever ~650–750 palavras. Aulas técnicas devem ter bloco de código curto e funcional no exemplo prático.
Verificação por fase: `DRY_RUN=1 npm run seed:course -- fullstack` (parse sem tocar no banco) e contagem de palavras do módulo.
Skills de apoio: `engineering-advanced-skills:api-design-reviewer` (módulo 3), `database-designer` (módulo 4), `ci-cd-pipeline-builder` (módulo 6), `marketing-skills:copywriting` (hooks da landing), `design:ux-copy` (microcopy).

### Fase 8: Glossário e landing
Glossário de ~27 termos (numerado, formato `**Termo** — definição`). Revisar `courseContent.ts` com os nomes finais dos módulos. Skill de apoio: `anthropic-skills:copy-lp-vendas` modo INFOPRODUTO para revisar hero e FAQ.

### Fase 9: Verificação final
- `npm run seed:course -- fullstack` completo (42 aulas, 7 módulos) e `npm run build` sem erro.
- Abrir `/cursos/fullstack` e uma aula no mobile (padrão mobile-first do projeto).
- Checklist de padrão: todas as aulas com os 8 campos; 6.ª/7.ª aula de cada módulo marcada como avançada; módulo 7 fecha com plano de 90 dias; total ≥ 27 mil palavras; todo exemplo de código roda; toda fonte citada existe.
- Conferir que nenhum exemplo pede secret real (usar `.env.example`).

## 5. Riscos e decisões em aberto

- **Dados factuais:** o curso cita ferramentas e versões que mudam (Next, Supabase, Stripe). Revisar versões na hora de escrever e evitar números de versão no texto quando possível.
- **Pagamento (5.6):** manter provedor-agnóstico, com Stripe e Mercado Pago como exemplos, já que o checkout da plataforma ainda não existe (`ensureEnrollment` em `lib/courses.ts` é provisório).
- **Aprofundar Web Design antes?** Decisão do Johnathan: paralelo, antes, ou depois.
- **Slug e título finais:** `fullstack` / "Curso de Desenvolvimento Web Full-Stack: do Zero ao Avançado" (confirmar).

## 6. Fora de escopo agora

Vídeos e materiais extras · certificado · login e pagamento da plataforma · quarto curso · reescrita do parser do seed.
