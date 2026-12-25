// Marks translated pages as up to date with the English ones: writes the English file's hash
// into `translatedFrom`. Run it after bringing the translation in line, never instead of it:
//   npm run translations:stamp -- fa            every page of the language
//   npm run translations:stamp -- fa updating   only the pages whose path contains the text
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [lang, filter = ''] = process.argv.slice(2);
if (!lang) {
  console.error('usage: npm run translations:stamp -- <language> [path part]');
  process.exit(1);
}

const root = join(process.cwd(), 'content/docs');
const suffix = `.${lang}.mdx`;

for (const path of await readdir(root, { recursive: true })) {
  if (!path.endsWith(suffix) || !path.includes(filter)) continue;
  const english = await readFile(join(root, path.replace(suffix, '.mdx')));
  const hash = createHash('sha256').update(english).digest('hex').slice(0, 12);
  const text = await readFile(join(root, path), 'utf8');
  const unstamped = text.replace(/^translatedFrom: .*\n/m, '');
  // quoted: an all-digit hash would read as a number
  await writeFile(join(root, path), unstamped.replace(/^---\n/, `---\ntranslatedFrom: '${hash}'\n`));
  console.log(`${path} ${hash}`);
}
