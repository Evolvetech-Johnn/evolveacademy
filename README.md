# Evolveacademy

Plataforma de cursos online da **EvolveTech Solutions**. O primeiro curso publicado é o **Curso de Marketing: do Zero ao Avançado** (7 módulos, 42 aulas), com conteúdo em [docs/curso-marketing.md](docs/curso-marketing.md).

## Tech Stack

- **Frontend**: Next.js 16 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (Postgres)
- **Hosting**: Vercel

## Primeiros Passos

### 1. Configurar variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Supabase (Project Settings → API — use a service role key, nunca a anon key, em variável server-only)
SUPABASE_URL=https://<seu-projeto>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key

# Login de alunos e professor (cookie de sessão assinado): 32+ caracteres. Sem ele ninguém entra.
AUTH_SECRET=segredo-aleatorio-com-32-ou-mais-caracteres

# Opcionais
SITE_URL=https://seu-dominio.com.br            # canonical/sitemap/Open Graph; lido NO BUILD (na Vercel, cai no domínio de produção)
REVALIDATE_TOKEN=token-com-24-ou-mais-caracteres   # libera POST /api/revalidate (o seed chama depois de popular)
REVALIDATE_URL=https://seu-dominio.com.br          # só para quem roda o seed
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Criar as tabelas no Supabase

Rode o conteúdo de [supabase/schema.sql](supabase/schema.sql) no SQL editor do seu projeto Supabase (cria `users`, `courses`, `modules`, `lessons`, `enrollments` com RLS habilitado — todo acesso passa pela service role key no servidor).

### 4. Popular o curso

```bash
npm run seed:course
```

Popula todos os cursos a partir de `docs/curso-*.md`. Para um só: `npm run seed:course -- marketing|webdesign|fullstack`; `DRY_RUN=1` só valida o parse. O curso `fullstack` (conteúdo em `docs/curso-fullstack.md`, plano em [docs/plano-curso-fullstack.md](docs/plano-curso-fullstack.md)) é o terceiro curso publicado.

### 5. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## Funcionalidades

### Cursos
- `/` — home institucional com cursos em destaque
- `/cursos/marketing` — landing de vendas do curso
- `/cursos/marketing/aulas/[slug]` — aula, com prévia aberta; demais aulas só para alunos matriculados
- `/meus-cursos` — lista todos os módulos/aulas do curso
- `/cursos/[course]/glossario` — glossário do curso (lido de `docs/curso-<slug>.md`)
- `/exemplos/webdesign/casa-brasa/index.html` — site de referência do curso de Web Design (arquivos em `public/exemplos/webdesign/casa-brasa/`, instruções no `LEIAME.md` dele). Os trechos de código das aulas vêm desse site; `npm run check:webdesign` confere se ainda batem, linha a linha.
- `/login`, `/conta`, `/meus-cursos` — área do aluno
- `/dashboard`, `/cursos-admin`, `/alunos`, `/settings` — painel do professor
- `/sitemap.xml`, `/robots.txt`, `/api/revalidate` (POST, com token)

As páginas públicas (home, cursos, aulas) são estáticas e regeneradas a cada 1 hora (ISR). Depois de `npm run seed:course`, o seed chama `/api/revalidate` se `REVALIDATE_URL` e `REVALIDATE_TOKEN` estiverem no ambiente; sem eles a mudança aparece em até 1 hora. Um build sem as credenciais do banco (ex.: CI) funciona, mas gera a home e `meus-cursos` vazias: não publique esse build.

Conteúdo de curso é modelado em `courses` → `modules` → `lessons` (ver `supabase/schema.sql` e `lib/types.ts`). Cada aula segue uma estrutura fixa: objetivo, conceito central, aprofundamento tático, exemplo prático, contraexemplo, erro comum, exercício de fixação e "para ir além" — populada pelo parser em `scripts/seedCourseMarketing.ts`.

**Acesso e login.** Autenticação própria por e-mail e senha (scrypt, `lib/auth.ts` e `lib/password.ts`) com cookie de sessão assinado. Papéis: `owner`/`professor` (painel, alunos, cursos) e `student` (área do aluno). Só a primeira aula de cada curso é prévia aberta; as demais exigem login e matrícula ativa (`enrollments`). O professor cria alunos e libera/revoga cursos em `/alunos`; todos trocam a senha em `/conta`. Contas iniciais: `npm run seed:users` (senhas aleatórias mostradas uma vez, ou `SEED_*_PASSWORD`). Análise de segurança e roadmap: [docs/analise-plataforma.md](docs/analise-plataforma.md).

## Assinaturas (Asaas)

Mensalidade por curso. Fluxo: `/cursos/<curso>` → **Assinar** → `/assinar/<curso>` (login/cadastro, CPF/CNPJ) → fatura hospedada no Asaas (Pix, boleto ou cartão) → **webhook** `POST /api/webhooks/asaas` libera o acesso. Só o webhook libera ou fecha acesso pago.

1. Rode `supabase/migrations/002_assinaturas.sql` no SQL editor do Supabase **antes** de publicar (cria `subscriptions` e `enrollments.access_until`).
2. Variáveis: `ASAAS_API_KEY`, `ASAAS_ENV` (`sandbox` até validar; `production` para cobrar), `ASAAS_WEBHOOK_TOKEN`.
3. No Asaas, Integrações > Webhooks: URL `https://SEU-DOMINIO/api/webhooks/asaas`, o mesmo token, eventos de cobrança e de assinatura.
4. No painel (`/cursos-admin`), defina a mensalidade de cada curso. Sem preço, o curso não mostra o botão de assinatura.

Regras: acesso = pagamento confirmado + 1 mês + 3 dias de tolerância; atraso mantém o acesso até o fim da tolerância; estorno/chargeback fecha na hora; cancelar (em `/conta`) mantém o período já pago. Liberação manual pelo professor (`/alunos`) não expira. `npm run test:billing` testa as regras puras.

**Backup.** O plano gratuito do Supabase não tem backup automático. `npm run backup` exporta usuários, cursos, módulos, aulas, matrículas e assinaturas em JSON para `~/Backups/evolveacademy/<data>` (ou `BACKUP_DIR`), sempre fora do repositório. Os arquivos têm dados pessoais e hashes de senha: guarde com cuidado. Rode antes de mudanças e uma vez por semana.

## Estrutura do Projeto

```
evolveacademy/
├── app/
│   ├── (admin)/          # Painel administrativo
│   │   ├── dashboard/
│   │   ├── cursos-admin/
│   │   └── settings/
│   ├── (student)/
│   │   └── meus-cursos/
│   ├── cursos/
│   │   └── marketing/    # Landing + aulas do curso
│   ├── api/
│   │   └── dashboard/    # Estatísticas do painel admin
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx           # Home institucional
├── lib/
│   ├── courses.ts         # Leitura de curso/aula (+ matrícula, hoje desligada)
│   ├── supabase.ts        # Cliente Supabase (service role, server-only)
│   └── types.ts           # Tipos das tabelas (User, Course, CourseModule, Lesson, Enrollment)
├── docs/
│   └── curso-marketing.md # Conteúdo-fonte do primeiro curso
├── supabase/
│   └── schema.sql         # DDL das tabelas + RLS
├── scripts/
│   └── seedCourseMarketing.ts  # Parseia o .md e popula o curso
├── types/
└── package.json
```

## Deploy na Vercel

Configurar no dashboard da Vercel as mesmas env vars do `.env.local`: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`. Rodar `npm run build` localmente antes do deploy para garantir que compila sem erros.

## Roadmap

- [x] Split 1 — Motor de cursos + Curso de Marketing publicado
- [x] Split "pivot" — remoção do sistema de gestão de academia, rebrand completo para plataforma de cursos
- [x] Split "infra" — migração de MongoDB/Mongoose para Supabase (Postgres)
- [x] Split "acesso aberto" — remoção do login/auth para fase de testes
- [ ] Split 2 — Login + checkout/pagamento (Mercado Pago ou Stripe, Pix)
- [ ] Split 3 — Multi-curso, progresso do aluno, certificado
- [ ] Split 4 — SEO, analytics e growth sobre o catálogo de cursos
