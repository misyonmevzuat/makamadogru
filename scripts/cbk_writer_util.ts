import * as fs from 'fs';
import * as path from 'path';

interface QuestionDef {
  num: number;
  difficulty: 'Temel' | 'Orta' | 'İleri';
  stem: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: string;
  legalBasis: string;
}

interface TestPackDef {
  id: string;
  testNumber: number;
  title: string;
  articleRange: string;
  focusSummary: string;
  durationMinutes: number;
  questions: QuestionDef[];
}

function renderPack(pack: TestPackDef, lawCode: string): string {
  const qCalls = pack.questions.map((q) => {
    const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/'/g, '’');
    const opts = q.options.map((o) => `      '${esc(o)}',`).join('\n');
    return `    q(${pack.testNumber}, ${q.num}, '${q.difficulty}',
      '${esc(q.stem)}',
      [
${opts}
      ],
      ${q.correctIndex},
      '${esc(q.explanation)}',
      '${esc(q.legalBasis)}'
    ),`;
  }).join('\n');

  return `  {
    id: '${pack.id}',
    testNumber: ${pack.testNumber},
    title: '${pack.title.replace(/'/g, '’')}',
    articleRange: '${pack.articleRange.replace(/'/g, '’')}',
    focusSummary: '${pack.focusSummary.replace(/'/g, '’')}',
    durationMinutes: ${pack.durationMinutes},
    questions: [
${qCalls}
    ],
  },`;
}

function writeCbkFile(cbkNum: string, varName: string, packs: TestPackDef[]) {
  const targetPath = path.join(process.cwd(), 'src/data/questions/idariyapi', `cbk${cbkNum}.ts`);
  const content = `import { AnayasaTestPack } from '../../../types/exam';
import { qIdariYapi } from './helpers';

const q = (
  testNo: number,
  num: number,
  difficulty: 'Temel' | 'Orta' | 'İleri',
  stem: string,
  options: [string, string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3 | 4,
  explanation: string,
  legalBasis: string
) => qIdariYapi('${cbkNum} CBK', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const ${varName}: AnayasaTestPack[] = [
${packs.map((p) => renderPack(p, `${cbkNum} CBK`)).join('\n')}
];
`;
  fs.writeFileSync(targetPath, content, 'utf-8');
  console.log(`Wrote ${packs.length} packs to ${targetPath}`);
}

export type { QuestionDef, TestPackDef };
export { writeCbkFile };
