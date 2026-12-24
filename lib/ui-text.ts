// The site's own labels; Fumadocs' ones are in translations.ts.
type UiText = {
  documentation: string;
  releases: string;
  fullChangelog: string;
  backgroundOn: string;
  backgroundOff: string;
  // a page shown in English, since it has no version in the reader's language
  untranslated: string;
  // the English page changed after this one was translated
  outdated: string;
  readEnglish: string;
};

const en: UiText = {
  documentation: 'Documentation',
  releases: 'Releases',
  fullChangelog: 'Full changelog',
  backgroundOn: 'Turn the background on',
  backgroundOff: 'Turn the background off',
  untranslated: 'This page is available in English only.',
  outdated: 'This translation may be behind the English version.',
  readEnglish: 'Read in English',
};

const texts: Record<string, UiText> = {
  en,
  ru: {
    documentation: 'Документация',
    releases: 'Релизы',
    fullChangelog: 'Полный список изменений',
    backgroundOn: 'Включить анимацию фона',
    backgroundOff: 'Выключить анимацию фона',
    untranslated: 'Эта страница есть только на английском.',
    outdated: 'Перевод может отставать от английской версии.',
    readEnglish: 'Читать на английском',
  },
  fa: {
    documentation: 'مستندات',
    releases: 'نسخه‌ها',
    fullChangelog: 'تاریخچهٔ کامل تغییرات',
    backgroundOn: 'روشن کردن پویانمایی پس‌زمینه',
    backgroundOff: 'خاموش کردن پویانمایی پس‌زمینه',
    untranslated: 'این صفحه فقط به انگلیسی موجود است.',
    outdated: 'این ترجمه ممکن است از نسخهٔ انگلیسی عقب‌تر باشد.',
    readEnglish: 'خواندن به انگلیسی',
  },
};

export function getUiText(lang: string): UiText {
  return texts[lang] ?? en;
}
