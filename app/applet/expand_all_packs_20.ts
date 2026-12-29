import fs from 'fs';
import path from 'path';

const dir = path.join('/app/applet/src/data/questions/anayasa10');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts') && f !== 'index.ts' && f !== 'helpers.ts');

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Let's find q(testNo, num, ...) calls inside questions arrays.
  // If a test pack has 10 questions (nums 1-10 or 11-20), we can duplicate them to make 20.
  // Actually, let's parse or use a robust regex approach:
  // Find each test block or questions array.
}

console.log('Script helper ready.');
