# remnashop docs

Landing page and documentation for [Remnashop](https://github.com/remnashop/remnashop), built with
[Fumadocs](https://fumadocs.dev).

Site: <https://remnashop.dev>

## Quick start

Fork the repository on GitHub, then:

```bash
git clone https://github.com/<your-user>/docs.git remnashop-docs
cd remnashop-docs
npm install
npm run dev
```

The dev server runs on <http://localhost:3000>. Edits to files under `content/docs` show up
without a restart.

To publish the site on your own domain, point `siteUrl`, `gitConfig` and `telegramUrl` in
`lib/shared.ts` at your project and put your domain in `public/CNAME`.

## Editing the documentation

Every page is an MDX file in `content/docs`, and its URL mirrors the path on disk:
`content/docs/getting-started/installation.mdx` becomes `/docs/getting-started/installation`.

To add a page, create the file with a `title` and `description` in the frontmatter:

```mdx
---
title: My page
description: What this page covers
---

The content goes here.
```

Then list its filename (without the extension) in the `pages` array of the `meta.json` next to
it — that array is what builds the sidebar. A page left out of `pages` is still reachable by URL,
but it never shows up in the navigation.

Adding a whole section means creating a directory with its own `meta.json` and naming that
directory in `content/docs/meta.json`.

## Translations

The English version of a page is the file without a suffix (`installation.mdx`), the Russian one
carries a locale suffix (`installation.ru.mdx`). Section order and titles come from `meta.json`
and `meta.ru.json`.

Interface translations (not content) live in `lib/translations.ts` (Fumadocs' labels),
`lib/ui-text.ts` (the site's own ones) and `lib/landing-content.ts` (the landing page).

A page without a file in some language is shown in English with a note.

A translation can carry `translatedFrom` in its frontmatter: the hash of the English file it was
made from. Once the English page changes, the translated one shows that it may be behind. After
bringing a translation in line, stamp it again:

```bash
npm run translations:stamp -- fa            # every page of the language
npm run translations:stamp -- fa updating   # only the pages whose path contains "updating"
```

To add a language, add it to `languages` and `localeInfo` in `lib/i18n.ts` and to the files above.

## Build

```bash
npm run build
npm start
```

`npm run build` exports the static site into `out/` and then lifts the contents of `out/en` up to
the root. This is needed because Next.js middleware never runs with `output: 'export'`, so Fumadocs
cannot strip the default locale prefix at request time. The result:

| URL | Content |
| --- | --- |
| `/` | landing page, English |
| `/docs/...` | documentation, English |
| `/ru/` | landing page, Russian |
| `/ru/docs/...` | documentation, Russian |
| `/zh/`, `/zh/docs/...` | the same in Chinese |
