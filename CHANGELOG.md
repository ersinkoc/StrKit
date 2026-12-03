# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.3.2] - 2026-12-03

### Fixed

- `singularize` turned plurals of nouns that end in `s` into non-words and cut the `s` off singular nouns: `buses` → `'buse'`, `lenses` → `'lense'`, `databases` → `'databasis'`, `class` → `'clas'`, `analysis` → `'analysi'` (so `isPlural('class')` was `true`). It now returns `bus`, `lens`, `database`, and leaves `class`, `alias`, `lens` and irregular singulars such as `analysis` unchanged. `houses`, `abuses` and `excuses` still give `house`, `abuse` and `excuse`.
- `singularize` gave non-words for several `-ves` and `-ie` plurals: `knives` → `'knif'`, `archives` → `'archif'`, `moves` → `'mof'`, `cookies` → `'cooky'`, `movies` → `'movy'`, `ties` → `'ty'`. These now give `knife`, `archive`, `move`, `cookie`, `movie` and `tie` (and `wife`, `life`, words ending in `-tive`, and other common `-ie` nouns). `wolves`, `leaves`, `cities` and `spies` are unchanged.
- Case conversions (`camelCase`, `kebabCase`, `snakeCase`, `pascalCase`, `sentenceCase`, ...) missed the word boundary after a letter written with a combining mark, so decomposed (NFD) input gave a different result from the same text in NFC: `kebabCase('cafe\u0301Bar')` returned `'cafe\u0301bar'` instead of `'cafe\u0301-bar'`.

## [1.3.1] - 2026-12-02

## [1.3.0] - 2026-12-02

### Fixed

- `insert` and `remove` indexed by UTF-16 code unit and could split an emoji into lone surrogates (`remove('😀abc', 0, 1)` left `'\ude00abc'`). Positions are now code point indexes, as in `splice`. A NaN position counts as 0, fractional positions and counts are truncated, and a NaN count removes nothing (`remove('abc', 1, NaN)` returned `'aabc'`). Negative positions still mean the start.
- `sanitizeFilename` left Windows device names as they were, so `'CON'`, `'nul.txt'` or `'COM1.tar.gz'` would open a device on Windows. Reserved names (CON, PRN, AUX, NUL, COM0–9, LPT0–9 and COM/LPT¹²³, in any case, with or without an extension) are now prefixed with `_`: `'con.txt'` → `'_con.txt'`.
- `pluralize('quiz')` returned `'quizes'`. A single `z` after a short vowel is now doubled: `quiz` → `quizzes`, `whiz` → `whizzes`, `fez` → `fezzes` (and `singularize` reverses them). `buzz`, `waltz` and `topaz` are unchanged.
- `isEmail` accepted local parts with a leading, trailing or doubled dot (`'.a@x.com'`, `'a.@x.com'`, `'a..b@x.com'`). They are now rejected.
- `sanitizeFilename` (`str.sanitize.filename`, `S().filename()`) cut names to 255 UTF-16 code units, so non-ASCII names could still be up to 1020 bytes and fail with `ENAMETOOLONG` (filesystems limit names to 255 bytes). Names are now cut to at most 255 UTF-8 bytes, on a character boundary, so accented letters, emoji and ZWJ sequences are never split.
- `sprintf` with both the `-` and `0` flags put the padding between the sign and the number (`sprintf('%-05d', -3)` returned `'-   3'`). As in C, `-` now overrides `0`: `'-3   '`.
- `replaceAll` with an empty search string inserted the replacement between the two halves of a surrogate pair (`replaceAll('a😀b', '', '-')` returned broken UTF-16). It now inserts between code points: `'a-😀-b'`.

## [1.2.0] - 2026-12-02

### Added

- `typesVersions` for TypeScript projects with `moduleResolution: "node"` (node10), which ignores `exports`: `@oxog/strkit/extend` now resolves to its type declarations there.

### Changed

- `engines.node` is `>=18` (was `>=16.0.0`); Node 18 is the oldest version tested in CI.
- Tooling: adopted oxog-standard (ESLint 10 with typescript-eslint type-checked rules, TypeScript 5.9, publint and Are The Types Wrong in `test:package`, managed CI and release workflows). Lint fixes in the sources do not change behaviour (`sprintf` no longer initialises a variable that every branch assigns).

## [1.1.1] - 2026-12-01

### Fixed

- `sentenceCase` / `str.case.sentence` / `S().sentenceCase()` did not split camelCase or separators (`'helloWorld'` became `'Helloworld'`, `'hello_world'` stayed `'Hello_world'`). camelCase/PascalCase boundaries and `_` between words now become spaces (hyphens are kept, so `'a well-known fact'` stays hyphenated): `'helloWorld'` → `'Hello world'`, `'hello_world'` → `'Hello world'`. All other characters, punctuation and spacing are kept as before (`'Hello, world.'` stays `'Hello, world.'`).
- The chain methods `lastIndexOf`, `countOccurrences` and `positions` (and the `String.prototype` extensions `countOccurrences` / `positions`) ignored the options parameter that the namespace versions take, so `S('Banana').countOccurrences('A', { caseSensitive: false })` returned `0` and was a TypeScript error. They now accept and forward the options.

## [1.1.0] - 2026-11-30

### Fixed

- **TypeScript ESM consumers had no types.** `exports["."].import.types` pointed at
  `dist/index.d.mts`, which was never built; `import ... from '@oxog/strkit'` under
  `moduleResolution: node16/nodenext/bundler` resolved to an implicit `any` (TS7016).
- `setLocale()` had no effect: case conversion ignored the global locale.
  `setLocale('tr'); str.case.upper('istanbul')` now returns `'İSTANBUL'` as documented.
  The global locale is also used by `slugify`, `transliterate` and `ordinalize` when no
  locale is passed.
- `registerPlugin()` stored plugins but their methods were unreachable; they are now
  available as `str.<pluginName>.<method>()` as documented. Plugin names that would replace
  a built-in namespace (`case`, `format`, ...) or Object internals are rejected.
- `StrKitPlugin.methods` rejected ordinary typed functions such as
  `(s: string) => string` (the README plugin example did not compile).
- `createPatch` merged consecutive added/removed lines into one line (`-c`,`-a` became
  `-ca`), so `applyPatch(a, createPatch(f, a, b))` rarely produced `b`. Patches now use
  proper hunks with 3 lines of context (accepted by GNU `patch`); `applyPatch` treats hunk
  body lines starting with `---`/`+++` as content; `reversePatch` swaps hunk ranges.
- Unicode: `reverse` no longer breaks flags, ZWJ emoji and combining marks; `truncate` never
  cuts a surrogate pair or emoji sequence; `pad*` measure grapheme clusters and cut
  multi-character fills to size (`padStart('5', 3, 'ab')` was `'abab5'`);
  `charCount('👨‍👩‍👧‍👦')` is 1 as documented; `entropy`, `levenshtein`, `hamming`,
  `jaroWinkler`, `lcs`, `dice`, `mask`/`unmask` and `sprintf('%c')` work on code points;
  `byteSize` counts lone surrogates as 3 bytes like `TextEncoder`.
- `truncate(..., { position: 'middle' })` appended the whole input when the right-hand part
  was empty (`truncate('hello world', 4, { position: 'middle' })` was `'h...hello world'`).
- `trim`/`trimStart`/`trimEnd` with characters built a regex character class, so `'a-z'`
  was treated as a range (`trim('hello', 'a-z')` returned `''`).
- Case conversion split camelCase boundaries only for ASCII letters (`ağaçÇiçek`) and kept
  punctuation in identifiers (`camelCase('hello, world!')` was `'hello,World!'`).
  `isUpperCase`/`isLowerCase` returned `false` for non-ASCII letters.
- `slugify` deleted Cyrillic and most Greek text (`slugify('Привет мир')` was `''`), and
  with `{ locale: 'tr' }` dropped a leading `I` (`'ISTANBUL'` became `'stanbul'`).
  `latinise`/`transliterate` now handle Cyrillic, Greek (ISO 843) and any accented Latin
  letter; `strict: true` no longer removes a custom separator.
- `unescapeHtml` decoded twice (`&amp;lt;` became `<`), mangled astral numeric entities and
  produced NUL for invalid code points; it now decodes in one pass.
  `unescape(escape(s))` now round-trips strings containing a backslash followed by `n`.
- `template('{{constructor}}', {})` printed `function Object() ...`; prototype members and
  functions now render as an empty string.
- `pluralize('constructor')` / `singularize('constructor')` returned the `Object` function and
  `pluralize('__proto__')` threw; `frequency()` produced `"function Object()...1"` for the
  word `constructor`.
- `pluralize('cliff')` / `pluralize('staff')` returned `clifves` / `stafves`.
- `formatCurrency` silently formatted invalid currency codes as US dollars; it now throws
  the `RangeError` from `Intl.NumberFormat`.
- Quadratic-time regexes (seconds of CPU on ~100 KB input) in `stripHtml`, `stripTags`,
  `trim*` with characters, `sanitizeFilename`, camelCase splitting, `sprintf` and
  `applyPatch`; all are linear now and covered by timed tests.
- `import '@oxog/strkit/extend'` added enumerable properties to `String.prototype`, which
  leaked into every `for...in` loop over a string.

### Changed

- `reverse`, `truncate`, `pad`, `padStart`, `padEnd`, `chars` and `charCount` count grapheme
  clusters (user-perceived characters) instead of UTF-16 code units/code points. ASCII
  results are unchanged.
- Greek transliteration follows ISO 843: `β` → `v`, `η` → `i` (previously `b`, `h`).
- Word splitting for case conversion drops punctuation and apostrophes.
- `stripHtml` also removes `<script>`/`<style>` elements whose closing tag has attributes or
  spaces (`</script >`).
- Packaging: `exports` gained `./package.json`; `repository`/`bugs` URLs point to
  `github.com/ersinkoc/StrKit`.

### Deprecated

- `StrKitPlugin.chainMethods`: it was never used by the `S()` chain.

## [1.0.0] - 2024-12-27

### Added

#### Core Features
- Zero-dependency implementation - all algorithms built from scratch
- Micro-kernel plugin architecture with 10 core plugins
- 4 API styles: Namespace, Direct Import, Chainable (S()), Prototype Extension
- Full TypeScript support with strict mode
- Tree-shakeable ESM and CJS builds

#### Case Conversion (14 methods)
- `camelCase`, `kebabCase`, `snakeCase`, `pascalCase`
- `titleCase`, `sentenceCase`, `constantCase`
- `dotCase`, `pathCase`, `headerCase`
- `swapCase`, `upper`, `lower`, `capitalize`, `decapitalize`
- Locale-aware case conversion (Turkish i/I handling)

#### Manipulation (20+ methods)
- `trim`, `trimStart`, `trimEnd`
- `pad`, `padStart`, `padEnd`
- `repeat`, `reverse`, `truncate`
- `wrap`, `unwrap`, `surround`
- `splice`, `insert`, `remove`
- `replace`, `replaceAll`
- `between`, `before`, `after`, `beforeLast`, `afterLast`
- `append`, `prepend`, `collapseWhitespace`
- `lines`, `words`, `chars`

#### Validation (18 methods)
- `isEmail`, `isUrl`, `isUuid`
- `isIp`, `isIpv4`, `isIpv6`
- `isPhone`, `isCreditCard`
- `isEmpty`, `isBlank`
- `isAlpha`, `isNumeric`, `isAlphanumeric`
- `isHex`, `isBase64`, `isJson`
- `isUpperCase`, `isLowerCase`

#### Sanitization (13 methods)
- `escape`, `unescape`
- `escapeHtml`, `unescapeHtml`
- `escapeRegex`
- `slugify` (with locale support)
- `sanitizeFilename`
- `stripHtml`, `stripTags`
- `clean`, `normalize`
- `latinise`, `transliterate`

#### Formatting (8 methods)
- `template` - Mustache-style interpolation with nested property support
- `sprintf` - Printf-style formatting (%s, %d, %f, %x, %o, %b, %c)
- `mask`, `unmask` - Pattern-based masking
- `ordinalize` - Number to ordinal (1st, 2nd, 3rd)
- `formatCurrency` - Locale-aware currency formatting
- `formatNumber` - Number formatting with thousands separator

#### Similarity (10 methods)
- `levenshtein`, `levenshteinRatio` - Edit distance
- `dice` - Dice coefficient
- `jaroWinkler` - Jaro-Winkler similarity
- `hamming` - Hamming distance
- `cosine` - Cosine similarity
- `lcs`, `lcsLength` - Longest Common Subsequence
- `similarity` - Generic similarity with algorithm option
- `bestMatch`, `findSimilar` - Find similar strings

#### Analysis (10 methods)
- `wordCount`, `charCount`, `lineCount`
- `sentenceCount`, `paragraphCount`
- `byteSize` - UTF-8 byte size
- `entropy` - Shannon entropy
- `frequency` - Character/word frequency
- `readingTime`, `speakingTime`

#### Pluralization (7 methods)
- `pluralize`, `singularize`
- `isPlural`, `isSingular`
- `addPluralRule`, `addIrregular`, `addUncountable`
- 200+ built-in irregular plurals

#### Diff (7 methods)
- `diffChars`, `diffWords`, `diffLines`
- `diff` - Generic diff with granularity option
- `createPatch` - Unified diff format
- `applyPatch`, `reversePatch`

#### Search (11 methods)
- `contains`, `startsWith`, `endsWith`
- `indexOf`, `lastIndexOf`
- `countOccurrences`, `positions`
- `match`, `matchAll`
- `extract`, `extractAll`

#### i18n Support
- 14 locales: en, tr, de, fr, es, pt, it, nl, pl, ru, ar, zh, ja, ko
- Per-operation locale override
- Locale-aware case conversion
- Locale-aware slugify
- Transliteration support

#### Documentation
- VitePress documentation site
- Complete API reference
- Getting started guide
- API styles guide
- i18n guide

### Technical Details
- Bundle size: ~37KB minified (ESM)
- 656 unit tests
- 96%+ code coverage
- Node.js >= 16.0.0
- TypeScript >= 5.3.0

[1.0.0]: https://github.com/ersinkoc/strkit/releases/tag/v1.0.0
