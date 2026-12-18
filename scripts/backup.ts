// Exporta as tabelas do banco para JSON, FORA do repositório: os arquivos têm dados pessoais e
// hashes de senha. Uso: npm run backup   (outra pasta: BACKUP_DIR=caminho)
// Tokens temporários e limite de tentativas ficam de fora: não precisam ser restaurados.
import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import * as path from 'node:path';
import * as dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: '.env.local' });

// na ordem em que precisam ser restauradas (pais antes dos filhos)
const TABLES = ['users', 'courses', 'modules', 'lessons', 'enrollments', 'subscriptions'];
const PAGE = 1000; // limite padrão de linhas por consulta no Supabase

async function main() {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new Error('Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.');
  const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

  const base = path.resolve(process.env.BACKUP_DIR ?? path.join(homedir(), 'Backups', 'evolveacademy'));
  const inside = path.relative(process.cwd(), base);
  if (!inside.startsWith('..') && !path.isAbsolute(inside)) throw new Error('BACKUP_DIR precisa ficar fora do repositório.');

  // lê tudo antes de gravar: se uma tabela falhar, não sobra backup pela metade
  const dump: Record<string, unknown[]> = {};
  for (const table of TABLES) {
    const rows: unknown[] = [];
    for (;;) {
      const { data, error } = await db.from(table).select('*').order('id').range(rows.length, rows.length + PAGE - 1);
      if (error) throw new Error(`${table}: ${error.message}`);
      if (!data.length) break;
      rows.push(...data);
    }
    dump[table] = rows;
  }

  const dir = path.join(base, new Date().toISOString().replace(/[:.]/g, '-'));
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  for (const [table, rows] of Object.entries(dump)) {
    writeFileSync(path.join(dir, `${table}.json`), JSON.stringify(rows, null, 2), { mode: 0o600 });
    console.log(`${table}: ${rows.length}`);
  }
  console.log(`Backup salvo em ${dir}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
