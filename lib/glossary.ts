import * as fs from 'node:fs';
import * as path from 'node:path';
import { COURSE_CONTENT } from './courseContent';

export interface GlossaryEntry {
  term: string;
  definition: string;
}

// O glossário vive no fim de docs/curso-<slug>.md, em linhas "N. **Termo** — definição".
// Só aceita slugs conhecidos (nunca monta caminho a partir de entrada livre).
export function getGlossary(courseSlug: string): GlossaryEntry[] {
  if (!(courseSlug in COURSE_CONTENT)) return [];
  const file = path.join(process.cwd(), 'docs', `curso-${courseSlug}.md`);
  const raw = fs.readFileSync(file, 'utf-8');
  const section = raw.split(/\n# Glossário\s*\n/)[1] ?? '';
  return [...section.matchAll(/^\d+\.\s+\*\*(.+?)\*\*\s+—\s+(.+)$/gm)].map((m) => ({
    term: m[1].trim(),
    definition: m[2].trim(),
  }));
}
