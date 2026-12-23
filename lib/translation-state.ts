import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { i18n } from './i18n';

const root = join(process.cwd(), 'content/docs');

/** The same as scripts/stamp-translations.mjs writes into a translation's `translatedFrom`. */
async function contentHash(path: string) {
  return createHash('sha256').update(await readFile(join(root, path))).digest('hex').slice(0, 12);
}

/**
 * 'untranslated': Fumadocs fell back to the English file; 'outdated': the English page changed
 * since the translation was stamped. A page without a stamp is maintained by hand.
 */
export async function getTranslationState(lang: string, path: string, translatedFrom?: string) {
  if (lang === i18n.defaultLanguage) return 'current';
  if (!path.endsWith(`.${lang}.mdx`)) return 'untranslated';
  if (!translatedFrom) return 'current';
  return (await contentHash(path.replace(`.${lang}.mdx`, '.mdx'))) === translatedFrom ? 'current' : 'outdated';
}
