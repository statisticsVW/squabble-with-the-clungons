// Inlines src/*.js into one file you can open or send. Run: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const read = f => readFileSync(new URL(`src/${f}`, import.meta.url), 'utf8');
let page = read('page.html');
for (const n of ['engine', 'cast', 'art']) page = page.replace(`/*${n.toUpperCase()}*/`, () => read(`${n}.js`));
writeFileSync(new URL('squabble.html', import.meta.url), page);
console.log('squabble.html', (page.length / 1024).toFixed(0) + ' KB');
