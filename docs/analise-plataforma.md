# Análise da plataforma Evolveacademy — rumo a high ticket por assinatura

Data: 2026-11-26. Escopo: segurança, arquitetura e produto.

## 1. Corrigido nesta rodada

| # | Problema encontrado | Gravidade | Correção |
|---|---|---|---|
| 1 | Todo o conteúdo pago estava público (aulas, `meus-cursos`); não havia conta de aluno | Crítica (negócio) | Login real; aula paga exige sessão + matrícula ativa; prévia grátis só da 1ª aula; páginas pagas `noindex`, sem trecho no Open Graph, fora do sitemap |
| 2 | Painel protegido por uma senha compartilhada, sem identidade, sem papéis | Alta | E-mail + senha por usuário (scrypt), papéis `owner`/`professor`/`student` lidos do banco a cada requisição |
| 3 | Sem limite de tentativas de login | Alta | Freio por IP e por e-mail + atraso; resposta de tempo igual para e-mail inexistente (sem enumeração de contas) |
| 4 | `ensureEnrollment` matriculava qualquer logado de graça | Alta (latente) | Removido; acesso só por matrícula criada pelo professor (ou pelo futuro webhook de pagamento) |
| 5 | Next.js 16.4.3 com 8 avisos de segurança (cache cross-user, exposição de cookie HttpOnly, SVG) | Alta | `npm audit fix` → 16.4.6, 0 vulnerabilidades |
| 6 | Sessão não revogável | Média | Cookie guarda impressão da senha: trocar a senha derruba as outras sessões. Cookie `__Host-`, HttpOnly, SameSite=Lax, 12 h |
| 7 | Redirecionamento pós-login aberto (`?next=`) | Média | `safeNext` aceita só caminho interno |
| 8 | Server actions sem checagem própria de papel | Média | Cada action (`criarAluno`, `alterarAcesso`, `trocarSenha`) chama `requireStaff`/`requireUser` e valida UUIDs |
| 9 | N+1 no `/api/dashboard` (1 consulta por curso) | Baixa | Uma consulta + agregação em memória; 403 para aluno |
| 10 | Textos prometiam "sem login, sem custo, vitalício" | Negócio | FAQ/home ajustados |

Novidades: `/login`, `/conta` (trocar senha), `/alunos` (criar aluno, liberar/revogar curso), métrica de alunos no dashboard, `npm run seed:users`.

## 2. Contas criadas

- `johnn@evolvetech.com.br` — papel `owner` (professor + administrador: painel completo, alunos, cursos).
- `marcio@evolvetech.com.br` — `student`, matriculado nos 3 cursos publicados.

Senhas iniciais geradas aleatoriamente e mostradas uma vez no terminal do seed. **Troque ambas em `/conta` no primeiro acesso.** Nada de senha no código/git.

## 3. Ações suas (não dá para fazer pelo código)

1. **Vercel → Environment Variables:** criar `AUTH_SECRET` (48+ bytes aleatórios). Sem ele o login fica desativado em produção. Remover `ADMIN_PASSWORD`/`ADMIN_SESSION_SECRET` (não são mais usados).
2. Existe uma conta legada `admin@evolveacademy.com` (owner) no banco, de antes da remoção da autenticação. Apague-a ou troque a senha (`DELETE FROM users WHERE email='admin@evolveacademy.com'`).
3. Confirmar que `.env.local` nunca foi versionado (histórico git verificado: limpo). A service role key é total: rotacione se já circulou fora do seu computador.

## 4. Riscos que permanecem

- **Rate limit em memória** (por instância serverless): freio básico, não é garantia. Trocar por tabela/Upstash Redis.
- **Conteúdo copiável:** texto de aula é entregável por natureza. Para high ticket, a defesa real é marca d'água com nome do aluno, termos de uso e limite de sessões simultâneas — não DRM.
- **`/exemplos/webdesign/casa-brasa/` é público** (projeto-fio do curso). Aceitável como vitrine; não colocar material exclusivo ali.
- **CSP com `'unsafe-inline'`** em script (exige proxy com nonce). Ao incluir vídeo (Vimeo/Mux/YouTube) será preciso liberar `frame-src`/`media-src`.
- **Sem MFA** para o dono. Priorize antes de ter alunos pagantes.
- **Sem recuperação de senha por e-mail** (hoje: o professor redefine). Precisa de provedor de e-mail (Resend/Postmark).
- **Sem LGPD formal:** política de privacidade, termos, exclusão de conta, base legal. Obrigatório ao cobrar.
- **Sem testes automatizados nem CI**; `lint` e `tsc` passam, mas o fluxo de auth merece testes E2E (Playwright).
- Glossário público é derivado dos `.md` do curso: revisar se expõe demais.

## 5. Roadmap para virar plataforma de mensalidade high ticket

Em ordem de impacto na receita:

1. **Cobrança recorrente** (maior lacuna). Para o Brasil: Stripe (cartão) ou Asaas/Pagar.me/Iugu (PIX + cartão + boleto). Checkout hospedado + **webhook** que cria/atualiza matrícula. Modelar `subscriptions` (plano, status, `current_period_end`, gateway_id) e checar validade no gate, com tolerância (dunning) de alguns dias. Webhook com verificação de assinatura e idempotência.
2. **Proposta de valor de high ticket.** Ticket alto não se vende só com aulas em texto: cohort/turmas com início fixo, encontros ao vivo (gravados), mentoria/Q&A, comunidade, correção de projeto, certificado, garantia clara. A mensalidade se justifica por acesso + acompanhamento.
3. **Vídeo protegido** (Mux/Bunny Stream/Vimeo com domínio restrito e URLs assinadas).
4. **Progresso do aluno:** marcar aula concluída, "continuar de onde parei", % por curso, certificado. Aumenta retenção (churn é a métrica central da mensalidade).
5. **Funil de venda:** landing com preço, ancoragem, prova social real (hoje é genérica), página de planos, e-mail de boas-vindas/onboarding, carrinho abandonado, checkout transparente.
6. **Operação do professor:** CRUD de cursos/aulas no painel (hoje só por seed de `.md`), convite de aluno por e-mail, relatórios (MRR, churn, conclusão), exportação.
7. **Confiança e compliance:** MFA, termos, privacidade, nota fiscal, log de auditoria.
8. **Qualidade:** Playwright nos fluxos login/paywall, CI no GitHub Actions, monitoramento (Sentry), backup do Supabase.
9. **Migrar para Supabase Auth** é opção se quiser login social/MFA/reset de senha prontos em vez de manter auth própria; o schema `users` atual teria de ser reconciliado com `auth.users`.

## 6. Checkout de assinaturas (Asaas) — implementado

- `/assinar/[curso]`: preço sempre lido do banco; valida CPF/CNPJ; cria cliente e assinatura mensal no Asaas (cliente escolhe Pix/boleto/cartão na fatura); só aceita link de fatura de `*.asaas.com`.
- `/api/webhooks/asaas`: autenticado por token (timing-safe), idempotente, rejeita pagamento de valor menor que a mensalidade, nunca encurta um prazo já concedido.
- `/cadastro` (conta de aluno aberta, sem acesso a nada pago), `/conta` (ver e cancelar assinaturas), `/cursos-admin` (definir mensalidade), dashboard com MRR e assinaturas ativas.

**Ainda não validado de ponta a ponta:** falta a chave do sandbox do Asaas e a migração aplicada. Teste no sandbox antes de ligar `production`.

Pendências conhecidas: evento atrasado e fora de ordem pode reativar acesso (consultar `GET /payments/{id}` antes de ativar); sem e-mail transacional (boas-vindas, cobrança em atraso); sem nota fiscal; cadastro sem verificação de e-mail; sem upgrade/troca de plano; reembolso/chargeback só pelo webhook.
