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
  zh: {
    documentation: '文档',
    releases: '版本发布',
    fullChangelog: '完整更新日志',
    backgroundOn: '开启背景动画',
    backgroundOff: '关闭背景动画',
    untranslated: '本页面仅提供英文版。',
    outdated: '此翻译可能落后于英文版。',
    readEnglish: '阅读英文版',
  },
};

export function getUiText(lang: string): UiText {
  return texts[lang] ?? en;
}
