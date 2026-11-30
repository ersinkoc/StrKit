/// <reference types="vitest/globals" />
/**
 * Regression tests for the 1.1.0 hardening pass. Each block reproduces a bug
 * that shipped in 1.0.0.
 */
import {
  S,
  str,
  setLocale,
  registerPlugin,
  reverse,
  truncate,
  pad,
  padStart,
  padEnd,
  trim,
  trimStart,
  trimEnd,
  chars,
  charCount,
  entropy,
  frequency,
  byteSize,
  camelCase,
  kebabCase,
  snakeCase,
  pascalCase,
  titleCase,
  capitalize,
  toUpper,
  toLower,
  isUpperCase,
  isLowerCase,
  slugify,
  latinise,
  transliterate,
  escape,
  unescape,
  escapeHtml,
  unescapeHtml,
  stripHtml,
  stripTags,
  sanitizeFilename,
  template,
  sprintf,
  mask,
  unmask,
  ordinalize,
  pluralize,
  singularize,
  isPlural,
  isSingular,
  addIrregular,
  formatCurrency,
  levenshtein,
  levenshteinRatio,
  jaroWinkler,
  hamming,
  lcs,
  lcsLength,
  similarity,
  dice,
  createPatch,
  applyPatch,
  reversePatch,
  isEmail,
  isIpv6,
  isBase64,
  kebabCase as kebab,
} from '../../src/index.js';
import {
  splitGraphemes,
  splitGraphemesFallback,
  getNestedProperty,
  resetGraphemeSegmenter,
} from '../../src/core/utils.js';

const FAMILY = '👨\u200D👩\u200D👧';
const FLAG_TR = '🇹🇷';
const FLAG_US = '🇺🇸';
const E_ACUTE_DECOMPOSED = 'e\u0301';

const isWellFormed = (value: string): boolean => !/\p{Cs}/u.test(value);

afterEach(() => {
  setLocale('en');
});

describe('grapheme-aware manipulation', () => {
  it('reverse keeps flags, ZWJ sequences and combining marks intact', () => {
    expect(reverse(`${FLAG_TR}${FLAG_US}`)).toBe(`${FLAG_US}${FLAG_TR}`);
    expect(reverse(`caf${E_ACUTE_DECOMPOSED}`)).toBe(`${E_ACUTE_DECOMPOSED}fac`);
    expect(reverse(`${FAMILY} ok`)).toBe(`ko ${FAMILY}`);
    expect(reverse('👋🌍')).toBe('🌍👋');
  });

  it('truncate never splits a surrogate pair or an emoji sequence', () => {
    const result = truncate('😀😀😀😀😀', 4);
    expect(result).toBe('😀...');
    expect(isWellFormed(result)).toBe(true);
    expect(truncate(`${FAMILY}${FAMILY}${FAMILY}`, 3)).toBe(`${FAMILY}${FAMILY}${FAMILY}`);
    expect(truncate(`${FAMILY}${FAMILY}${FAMILY}${FAMILY}`, 2, { ellipsis: '…' })).toBe(
      `${FAMILY}…`
    );
    expect(truncate('😀😀😀😀😀', 4, { position: 'start' })).toBe('...😀');
  });

  it('truncate in the middle no longer appends the whole input when nothing fits on the right', () => {
    expect(truncate('hello world', 4, { position: 'middle' })).toBe('h...');
    expect(truncate('hello world', 8, { position: 'middle' })).toBe('hel...ld');
  });

  it('truncate with a length shorter than the ellipsis', () => {
    expect(truncate('hello world', 2)).toBe('..');
    expect(truncate('hello world', 0)).toBe('');
  });

  it('pad family measures graphemes and cuts multi-character fills to size', () => {
    expect(padStart('5', 3, 'ab')).toBe('ab5');
    expect(padEnd('5', 4, 'ab')).toBe('5aba');
    expect(pad('x', 4, 'ab')).toBe('axab');
    expect(padEnd('😀', 3, '-')).toBe('😀--');
    expect(padStart(FAMILY, 2, '😀')).toBe(`😀${FAMILY}`);
    expect(padStart('abc', 5, '')).toBe('abc');
  });

  it('trim with characters treats them literally (no regex ranges)', () => {
    expect(trim('hello', 'a-z')).toBe('hello');
    expect(trim('-a-hello-z-', 'a-z')).toBe('hello');
    expect(trim(']]x[[', '[]')).toBe('x');
    expect(trimStart('^^x^', '^')).toBe('x^');
    expect(trimEnd('x\\\\', '\\')).toBe('x');
  });

  it('trim with an astral character never leaves a lone surrogate', () => {
    expect(trim('😁x', '😀')).toBe('😁x');
    expect(trim('😀x😀', '😀')).toBe('x');
    expect(isWellFormed(trimStart('😁x', '😀'))).toBe(true);
  });

  it('chars and charCount count user-perceived characters', () => {
    expect(chars(`${FAMILY}${FLAG_TR}a`)).toEqual([FAMILY, FLAG_TR, 'a']);
    expect(charCount('👨\u200D👩\u200D👧\u200D👦')).toBe(1);
    expect(charCount(`caf${E_ACUTE_DECOMPOSED}`)).toBe(4);
    expect(S(`${FLAG_TR}x`).chars()).toEqual([FLAG_TR, 'x']);
  });

  it('the fallback segmenter (no Intl.Segmenter) groups the common cluster types', () => {
    expect(
      splitGraphemesFallback(`${FAMILY}${FLAG_TR}${FLAG_US}${E_ACUTE_DECOMPOSED}👍🏽❤️x`)
    ).toEqual([FAMILY, FLAG_TR, FLAG_US, E_ACUTE_DECOMPOSED, '👍🏽', '❤️', 'x']);
    expect(splitGraphemesFallback('\u0301a')).toEqual(['\u0301', 'a']);
    expect(splitGraphemes('')).toEqual([]);
  });
});

describe('code point correctness in analysis and similarity', () => {
  it('entropy uses code points for both counts and length', () => {
    expect(entropy('😀😀')).toBe(0);
    expect(entropy('😀a')).toBe(1);
  });

  it('byteSize counts lone surrogates as 3 bytes (U+FFFD), like TextEncoder', () => {
    expect(byteSize('\uD800\uD800')).toBe(6);
    expect(byteSize('\uD800')).toBe(3);
    expect(byteSize('😀')).toBe(4);
  });

  it('similarity metrics compare code points, not UTF-16 halves', () => {
    expect(levenshtein('a', '😀')).toBe(1);
    expect(levenshtein('😀😀', '😀')).toBe(1);
    expect(levenshteinRatio('😀', '😁')).toBe(0);
    expect(hamming('😀a', '😁a')).toBe(1);
    expect(() => hamming('😀', 'ab')).toThrow();
    expect(similarity('😀a', '😁a', { algorithm: 'hamming' })).toBe(0.5);
    expect(similarity('', '', { algorithm: 'hamming' })).toBe(1);
    expect(lcs('😀', '😁')).toBe('');
    expect(lcs('x😀y', 'a😀b')).toBe('😀');
    expect(lcsLength('x😀y', 'a😀b')).toBe(1);
    expect(jaroWinkler('😀😁', '😀😁x')).toBeGreaterThan(0.9);
    expect(dice('😀😁', '😀😁')).toBe(1);
    expect(dice('a😀😁', 'b😀😁')).toBe(0.5);
  });
});

describe('case conversion beyond ASCII', () => {
  it('splits camelCase boundaries in any script', () => {
    expect(kebabCase('ağaçÇiçek')).toBe('ağaç-çiçek');
    expect(snakeCase('straßeÄrger')).toBe('straße_ärger');
    expect(camelCase('İyi günler')).toBe('i̇yiGünler');
    expect(kebabCase('XMLHttpRequest')).toBe('xml-http-request');
  });

  it('drops punctuation instead of leaking it into identifiers', () => {
    expect(camelCase('hello, world!')).toBe('helloWorld');
    expect(pascalCase("don't stop")).toBe('DontStop');
    expect(kebab('foo (bar) baz?')).toBe('foo-bar-baz');
  });

  it('uses the global locale set with setLocale()', () => {
    setLocale('tr');
    expect(str.case.upper('istanbul')).toBe('İSTANBUL');
    expect(toLower('ISPARTA')).toBe('ısparta');
    expect(capitalize('izmir')).toBe('İzmir');
    expect(titleCase('istanbul ılık')).toBe('İstanbul Ilık');
    expect(S('istanbul').upper().value).toBe('İSTANBUL');
    // the per-call option still wins
    expect(str.case.upper('istanbul', { locale: 'en' })).toBe('ISTANBUL');
    setLocale('en');
    expect(str.case.upper('istanbul')).toBe('ISTANBUL');
  });

  it('handles German sharp s and Greek final sigma', () => {
    expect(toUpper('straße')).toBe('STRASSE');
    expect(titleCase('ΟΔΟΣ ΟΔΟΣ')).toBe('Οδος Οδος');
    expect(toLower('ΟΔΟΣ')).toBe('οδος'.slice(0, 3) + 'ς');
  });

  it('isUpperCase / isLowerCase recognise non-ASCII letters', () => {
    expect(isUpperCase('ÇĞÜ')).toBe(true);
    expect(isUpperCase('ÇğÜ')).toBe(false);
    expect(isLowerCase('çğü')).toBe(true);
    expect(isLowerCase('ПРИВЕТ')).toBe(false);
    expect(isUpperCase('ПРИВЕТ 123')).toBe(true);
    expect(isUpperCase('123')).toBe(false);
  });
});

describe('slugify and transliteration', () => {
  it('transliterates Cyrillic and Greek instead of deleting them', () => {
    expect(slugify('Привет мир')).toBe('privet-mir');
    expect(slugify('Ελλάδα Αθήνα')).toBe('ellada-athina');
    expect(slugify('Київ Ґанок')).toBe('kiyiv-ganok');
    expect(transliterate('Привет')).toBe('Privet');
    expect(latinise('Crème Brûlée ŵ ǹ')).toBe('Creme Brulee w n');
    expect(latinise(`caf${E_ACUTE_DECOMPOSED}`)).toBe('cafe');
  });

  it('leaves other scripts and their marks alone', () => {
    expect(latinise('がぎ 한국어 中文')).toBe('がぎ 한국어 中文');
    expect(latinise('\u0301a')).toBe('\u0301a');
  });

  it('handles Turkish letters with and without the tr locale', () => {
    expect(slugify('İstanbul Şehri Ğ')).toBe('istanbul-sehri-g');
    expect(slugify('ISTANBUL Rehberi', { locale: 'tr' })).toBe('istanbul-rehberi');
    expect(slugify('İstanbul', { locale: 'tr' })).toBe('istanbul');
    setLocale('tr');
    expect(slugify('IĞDIR')).toBe('igdir');
  });

  it('uses locale transliteration tables when a locale is given', () => {
    expect(slugify('Grüße aus Köln', { locale: 'de' })).toBe('gruesse-aus-koeln');
  });

  it('strict mode keeps a custom separator', () => {
    expect(slugify('Hello World', { separator: '_', strict: true })).toBe('hello_world');
    expect(slugify('Hello  World', { separator: '', strict: true })).toBe('helloworld');
    expect(slugify('--Hello--', { strict: true })).toBe('hello');
    expect(slugify('a b', { separator: '$&' })).toBe('a$&b');
  });
});

describe('HTML and string escapes', () => {
  it('unescapeHtml decodes exactly once (no double decoding)', () => {
    expect(unescapeHtml(escapeHtml('&lt;script&gt;'))).toBe('&lt;script&gt;');
    expect(unescapeHtml('&amp;lt;img&amp;gt;')).toBe('&lt;img&gt;');
    expect(unescapeHtml('&#38;lt;')).toBe('&lt;');
  });

  it('escapeHtml / unescapeHtml round-trip arbitrary text', () => {
    const samples = ['<a href="x" onclick=\'y\'>`=/&</a>', '&amp;&#x27;', '&lt;&gt;', '😀 &'];
    for (const sample of samples) {
      expect(unescapeHtml(escapeHtml(sample))).toBe(sample);
    }
    expect(escapeHtml('<img src=x onerror=alert(1)>')).not.toMatch(/[<>"'`=]/);
  });

  it('unescapeHtml decodes astral and invalid numeric entities correctly', () => {
    expect(unescapeHtml('&#128512;')).toBe('😀');
    expect(unescapeHtml('&#x1F600;')).toBe('😀');
    expect(unescapeHtml('&#x110000;')).toBe('\uFFFD');
    expect(unescapeHtml('&#0;')).toBe('\uFFFD');
    expect(unescapeHtml('&#xD800;')).toBe('\uFFFD');
    expect(unescapeHtml('&unknown; &apos;')).toBe("&unknown; '");
  });

  it('unescape reverses escape exactly', () => {
    const samples = ['a\\nb', 'tab\\t', 'quote"\'', 'line\nbreak', '\\\\', 'mixed \\n\n\t"'];
    for (const sample of samples) {
      expect(unescape(escape(sample))).toBe(sample);
    }
  });

  it('stripHtml removes script/style content case-insensitively and tolerates junk', () => {
    expect(stripHtml('<p>a</p><SCRIPT type="x">alert(1)</script ><style>p{}</style>b')).toBe('ab');
    expect(stripHtml('a <script>never closed')).toBe('a never closed');
    expect(stripHtml('1 <> 2')).toBe('1 <> 2');
    expect(stripHtml('x <b')).toBe('x <b');
  });

  it('stripTags keeps allowed tags and plain "<" text', () => {
    expect(stripTags('<p>Hello <b>World</b> <i>!</i></p>', ['p', 'B'])).toBe(
      '<p>Hello <b>World</b> !</p>'
    );
    expect(stripTags('a < b > c <x_y>', ['p'])).toBe('a < b > c <x_y>');
  });

  it('sanitizeFilename trims dots and spaces and never cuts a surrogate pair', () => {
    expect(sanitizeFilename('  ..my file..  ')).toBe('my file');
    const name = sanitizeFilename('a'.repeat(254) + '😀');
    expect(isWellFormed(name)).toBe(true);
    expect(name.length).toBe(254);
  });
});

describe('prototype access is blocked', () => {
  it('template does not expose prototype members', () => {
    expect(template('{{constructor}}', {})).toBe('');
    expect(template('{{__proto__}}', {})).toBe('');
    expect(template('{{toString}}', {})).toBe('');
    expect(template('{{a.constructor.name}}', { a: {} })).toBe('');
    expect(template('{{fn}}', { fn: (): string => 'secret' })).toBe('');
    expect(
      template('{{items.length}} {{user.name}}', { items: [1, 2], user: { name: 'Ada' } })
    ).toBe('2 Ada');
  });

  it('getNestedProperty still resolves own data and class getters', () => {
    class User {
      constructor(private readonly first: string) {}
      get name(): string {
        return this.first;
      }
    }
    expect(getNestedProperty({ u: new User('Ada') }, 'u.name')).toBe('Ada');
    expect(getNestedProperty({ toString: 'own' }, 'toString')).toBe('own');
    expect(getNestedProperty({ a: { b: 1 } }, 'a.b.c')).toBeUndefined();
  });

  it('pluralization never resolves words through Object.prototype', () => {
    expect(pluralize('constructor')).toBe('constructors');
    expect(singularize('constructors')).toBe('constructor');
    expect(singularize('constructor')).toBe('constructor');
    expect(pluralize('__proto__')).toBe('__proto__s');
    expect(isPlural('constructor')).toBe(false);
    expect(isSingular('valueOf')).toBe(true);
    addIrregular('__proto__', 'protos');
    expect(pluralize('__proto__')).toBe('protos');
    expect(({} as Record<string, unknown>).protos).toBeUndefined();
  });

  it('frequency keeps "__proto__" and "constructor" as plain counts', () => {
    expect(frequency('constructor x', { type: 'word' })).toEqual({ constructor: 1, x: 1 });
    const result = frequency('__proto__ __proto__', { type: 'word' });
    expect(Object.keys(result)).toEqual(['__proto__']);
    expect(Object.getOwnPropertyDescriptor(result, '__proto__')?.value).toBe(2);
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
  });
});

describe('pluralization rules', () => {
  it('words ending in -ff take -s', () => {
    expect(pluralize('cliff')).toBe('cliffs');
    expect(pluralize('staff')).toBe('staffs');
    expect(pluralize('wolf')).toBe('wolves');
    expect(pluralize('knife')).toBe('knives');
  });
});

describe('formatting', () => {
  it('sprintf %c supports the full code point range', () => {
    expect(sprintf('%c', 128512)).toBe('😀');
    expect(sprintf('%c', '😀x')).toBe('😀');
    expect(sprintf('%c', -1)).toBe('\uFFFD');
  });

  it('sprintf zero padding still works with the stricter width syntax', () => {
    expect(sprintf('%05d', 42)).toBe('00042');
    expect(sprintf('%010.2f', 3.14159)).toBe('0000003.14');
    expect(sprintf('%-5s|', 'ab')).toBe('ab   |');
  });

  it('mask and unmask work on code points', () => {
    expect(mask('😀12', '# ##')).toBe('😀 12');
    expect(unmask('😀 12', '# ##')).toBe('😀12');
  });

  it('formatCurrency rejects invalid currency codes instead of printing dollars', () => {
    expect(() => formatCurrency(5, { currency: 'EURO' })).toThrow(RangeError);
    expect(formatCurrency(5, { currency: 'EUR', locale: 'de-DE' })).toContain('€');
  });

  it('formatCurrency falls back to plain formatting without Intl', () => {
    vi.stubGlobal('Intl', undefined);
    resetGraphemeSegmenter();
    try {
      expect(formatCurrency(1234.5, { locale: 'de-DE', currency: 'EUR' })).toBe('EUR 1.234,50');
      expect(formatCurrency(2)).toBe('$2.00');
      expect(formatCurrency(2, { currency: 'GBP', symbol: '£' })).toBe('£2.00');
      // grapheme splitting degrades to the built-in approximation
      expect(chars(`${FLAG_TR}${E_ACUTE_DECOMPOSED}`)).toEqual([FLAG_TR, E_ACUTE_DECOMPOSED]);
    } finally {
      vi.unstubAllGlobals();
      resetGraphemeSegmenter();
    }
    expect(chars(FAMILY)).toEqual([FAMILY]);
  });

  it('ordinalize follows the global locale', () => {
    setLocale('tr');
    expect(ordinalize(3)).toBe('3.');
    expect(ordinalize(3, 'en')).toBe('3rd');
  });
});

describe('unified diff patches', () => {
  const roundTrip = (a: string, b: string): void => {
    const patch = createPatch('f.txt', a, b);
    expect(patch === '' ? a : applyPatch(a, patch)).toBe(b);
    expect(patch === '' ? b : applyPatch(b, reversePatch(patch))).toBe(a);
  };

  it('keeps consecutive changed lines separate', () => {
    const patch = createPatch('f.txt', 'c\na\nb\nb', 'b\nb\nd');
    expect(patch).toContain('\n-c\n-a\n');
    roundTrip('c\na\nb\nb', 'b\nb\nd');
  });

  it('treats body lines starting with "--" or "++" as content', () => {
    roundTrip('-- comment\nx', '++ plus\nx');
    roundTrip('a\n--- b\nc', 'a\n+++ b\nc');
  });

  it('splits distant changes into separate hunks with 3 lines of context', () => {
    const lines = Array.from({ length: 30 }, (_, i) => `line${i}`);
    const changed = [...lines];
    changed[2] = 'changed';
    changed[25] = 'also changed';
    const patch = createPatch('f.txt', lines.join('\n'), changed.join('\n'));
    expect(patch.match(/^@@ /gm)).toHaveLength(2);
    expect(patch).toContain('@@ -1,6 +1,6 @@');
    expect(patch).toContain('@@ -23,7 +23,7 @@');
    roundTrip(lines.join('\n'), changed.join('\n'));
  });

  it('reversePatch swaps hunk ranges', () => {
    const patch = createPatch('f.txt', 'a', 'a\nb\nc');
    expect(patch).toContain('@@ -1,1 +1,3 @@');
    expect(reversePatch(patch)).toContain('@@ -1,3 +1,1 @@');
  });

  it('round-trips random edits', () => {
    let seed = 7;
    const rand = (): number => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    const tokens = ['a', 'b', 'c', '-- x', '++ y', ''];
    const sample = (): string =>
      Array.from(
        { length: 1 + Math.floor(rand() * 12) },
        () => tokens[Math.floor(rand() * tokens.length)]
      ).join('\n');
    for (let i = 0; i < 300; i++) {
      roundTrip(sample(), sample());
    }
  });

  it('applies hand-written hunks without counts and empty old ranges', () => {
    expect(applyPatch('a\nb', '@@ -2 +2 @@\n-b\n+B')).toBe('a\nB');
    expect(applyPatch('a\nb', '@@ -1,0 +2,1 @@\n+x')).toBe('a\nx\nb');
    expect(applyPatch('a', '@@ -1,1 +1,1 @@\n-a\n\\ No newline at end of file\n+b')).toBe('b');
    // context line that is empty (some tools strip the leading space)
    expect(applyPatch('a\n\nb', '@@ -1,3 +1,3 @@\n a\n\n-b\n+c')).toBe('a\n\nc');
  });

  it('applies header-less patches and stops a hunk at a malformed line', () => {
    expect(applyPatch('a\nb\nc', ' a\n-b\n+B')).toBe('a\nB\nc');
    expect(applyPatch('a\nb', '@@ -1,2 +1,2 @@\n a\n?junk\n-b')).toBe('a');
    expect(reversePatch('@@ -1,2 +1,2 @@\n a\n?junk\n-b')).toBe('@@ -1,2 +1,2 @@\n a\n?junk\n+b');
    expect(reversePatch('@@ -1,1 +1,1 @@\n-a\n\\ No newline at end of file\n+b\n\n')).toBe(
      '@@ -1,1 +1,1 @@\n+a\n\\ No newline at end of file\n-b\n\n'
    );
    expect(reversePatch('@@ -1,2 +1,2 @@\n\n a')).toBe('@@ -1,2 +1,2 @@\n\n a');
  });
});

describe('plugins and the namespace API', () => {
  it('registered plugin methods are reachable as str.<plugin>.<method>', () => {
    registerPlugin({
      name: 'hardeningReverseWords',
      version: '1.0.0',
      methods: { reverseWords: (input: string): string => input.split(' ').reverse().join(' ') },
    });
    const ns = (str as unknown as Record<string, Record<string, (input: string) => string>>)
      .hardeningReverseWords;
    expect(ns?.reverseWords?.('hello world')).toBe('world hello');
  });

  it('refuses plugin names that would replace built-in namespaces or Object internals', () => {
    for (const name of ['case', 'format', '__proto__', 'constructor']) {
      expect(() => registerPlugin({ name, version: '1.0.0', methods: {} })).toThrow(/reserved/);
    }
    expect(typeof str.case.camel).toBe('function');
  });
});

describe('ReDoS / quadratic-time regressions', () => {
  // Inputs sized so the 1.0.0 implementation took seconds; the fixed code is linear.
  const LIMIT_MS = 1000;
  const time = (fn: () => unknown): number => {
    const start = performance.now();
    fn();
    return performance.now() - start;
  };

  it.each([
    ['stripHtml with unclosed <script', (): unknown => stripHtml('<script'.repeat(20000))],
    ['stripHtml with unclosed <style', (): unknown => stripHtml('<style'.repeat(20000))],
    [
      'stripHtml with <script</script pairs',
      (): unknown => stripHtml('<script</script'.repeat(20000)),
    ],
    ['stripHtml with many "<"', (): unknown => stripHtml('<'.repeat(100000))],
    ['stripTags with unclosed tags', (): unknown => stripTags('<a'.repeat(50000), ['b'])],
    ['trim with characters', (): unknown => trim('x' + ' '.repeat(100000) + 'x', ' ')],
    ['trimEnd with characters', (): unknown => trimEnd('x' + ' '.repeat(100000) + 'y', ' ')],
    ['kebabCase on a long upper-case run', (): unknown => kebabCase('A'.repeat(100000) + '!')],
    [
      'sanitizeFilename with inner spaces',
      (): unknown => sanitizeFilename('a' + ' '.repeat(100000) + 'x'),
    ],
    ['sprintf with a run of zeros', (): unknown => sprintf('%' + '0'.repeat(50000) + '!')],
    [
      'applyPatch with a long digit run',
      (): unknown => applyPatch('a', '@@ -' + '1'.repeat(100000)),
    ],
    ['unescapeHtml with numeric fragments', (): unknown => unescapeHtml('&#1'.repeat(100000))],
    ['isEmail with a long local part', (): unknown => isEmail('a'.repeat(100000) + '@')],
    ['isIpv6 with repeated groups', (): unknown => isIpv6('1:'.repeat(50000) + 'x')],
    ['isBase64 with a bad tail', (): unknown => isBase64('A'.repeat(100001) + '!')],
    ['template with unterminated tags', (): unknown => template('{{ '.repeat(50000) + 'a', {})],
  ])('%s runs in linear time', (_label, fn) => {
    expect(time(fn)).toBeLessThan(LIMIT_MS);
  });
});
