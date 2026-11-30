/// <reference types="vitest/globals" />
/**
 * Every example from README.md, asserted against the documented result.
 */
import '../../src/extend.js';
import {
  S,
  str,
  camelCase,
  isEmail,
  levenshtein,
  setLocale,
  getLocale,
  registerPlugin,
  type StrKitChain,
  type DiffResult,
  type StrKitPlugin,
} from '../../src/index.js';

afterEach(() => {
  setLocale('en');
});

describe('README examples', () => {
  it('Style 1: namespace API', () => {
    expect(str.case.camel('hello world')).toBe('helloWorld');
    expect(str.validate.email('test@test.com')).toBe(true);
    expect(str.similarity.levenshtein('cat', 'bat')).toBe(1);
  });

  it('Style 2: direct imports', () => {
    expect(camelCase('hello world')).toBe('helloWorld');
    expect(isEmail('test@test.com')).toBe(true);
    expect(levenshtein('cat', 'bat')).toBe(1);
  });

  it('Style 3: chainable API', () => {
    expect(S('  Hello World  ').trim().camelCase().truncate(8).value).toBe('hello...');
    const a = S('hello');
    const b = a.upper();
    expect(a.value).toBe('hello');
    expect(b.value).toBe('HELLO');
  });

  it('Style 4: prototype extension, without leaking into for...in', () => {
    expect('hello world'.camelCase()).toBe('helloWorld');
    expect('test@test.com'.isEmail()).toBe(true);
    const keys: string[] = [];
    const boxed: object = Object('ab') as object;
    for (const key in boxed) keys.push(key);
    expect(keys).toEqual(['0', '1']);
    expect(Object.getOwnPropertyDescriptor(String.prototype, 'camelCase')?.enumerable).toBe(false);
  });

  it('Case conversion', () => {
    expect(str.case.camel('hello world')).toBe('helloWorld');
    expect(str.case.kebab('helloWorld')).toBe('hello-world');
    expect(str.case.snake('helloWorld')).toBe('hello_world');
    expect(str.case.pascal('hello world')).toBe('HelloWorld');
    expect(str.case.title('hello world')).toBe('Hello World');
    expect(str.case.constant('hello world')).toBe('HELLO_WORLD');
    expect(str.case.upper('hello')).toBe('HELLO');
    expect(str.case.lower('HELLO')).toBe('hello');
    expect(str.case.upper('istanbul', { locale: 'tr' })).toBe('İSTANBUL');
  });

  it('Manipulation', () => {
    expect(str.manipulation.trim('  hello  ')).toBe('hello');
    expect(str.manipulation.truncate('hello world', 8)).toBe('hello...');
    expect(str.manipulation.reverse('hello')).toBe('olleh');
    expect(str.manipulation.wrap('hello', '"')).toBe('"hello"');
    expect(str.manipulation.between('<tag>', '<', '>')).toBe('tag');
    expect(str.manipulation.before('hello@world', '@')).toBe('hello');
    expect(str.manipulation.after('hello@world', '@')).toBe('world');
  });

  it('Validation', () => {
    expect(str.validate.email('test@example.com')).toBe(true);
    expect(str.validate.url('https://example.com')).toBe(true);
    expect(str.validate.uuid('550e8400-e29b-41d4-a716-446655440000')).toBe(true);
    expect(str.validate.ip('192.168.1.1')).toBe(true);
    expect(str.validate.creditCard('4111111111111111')).toBe(true);
    expect(str.validate.json('{"key":"value"}')).toBe(true);
  });

  it('Sanitization', () => {
    expect(str.sanitize.slugify('Hello World!')).toBe('hello-world');
    expect(str.sanitize.slugify('Привет мир')).toBe('privet-mir');
    expect(str.sanitize.escapeHtml('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;'
    );
    expect(str.sanitize.stripHtml('<p>Hello <b>World</b></p>')).toBe('Hello World');
    expect(str.sanitize.latinise('Héllo Wörld')).toBe('Hello World');
  });

  it('Formatting', () => {
    expect(str.format.template('Hello, {{name}}!', { name: 'World' })).toBe('Hello, World!');
    expect(str.format.sprintf('%s has %d apples', 'John', 5)).toBe('John has 5 apples');
    expect(str.format.mask('1234567890', '(###) ###-####')).toBe('(123) 456-7890');
    expect(str.format.ordinalize(1)).toBe('1st');
    expect(str.format.ordinalize(2)).toBe('2nd');
    expect(str.format.ordinalize(3)).toBe('3rd');
  });

  it('Similarity', () => {
    expect(str.similarity.levenshtein('kitten', 'sitting')).toBe(3);
    expect(str.similarity.dice('night', 'nacht')).toBe(0.25);
    expect(str.similarity.jaroWinkler('DWAYNE', 'DUANE')).toBeCloseTo(0.84, 2);
    expect(str.similarity.lcs('ABCDGH', 'AEDFHR')).toBe('ADH');
    expect(str.similarity.bestMatch('hello', ['hallo', 'hullo', 'hey'])).toEqual({
      match: 'hallo',
      score: 0.8,
      index: 0,
    });
  });

  it('Analysis', () => {
    expect(str.analysis.wordCount('Hello world')).toBe(2);
    expect(str.analysis.charCount('Hello')).toBe(5);
    expect(str.analysis.lineCount('a\nb\nc')).toBe(3);
    expect(str.analysis.entropy('password')).toBeCloseTo(2.75, 2);
    expect(str.analysis.frequency('hello')).toEqual({ h: 1, e: 1, l: 2, o: 1 });
  });

  it('Pluralization', () => {
    expect(str.plural.plural('apple')).toBe('apples');
    expect(str.plural.plural('child')).toBe('children');
    expect(str.plural.plural('apple', 5, true)).toBe('5 apples');
    expect(str.plural.singular('apples')).toBe('apple');
    expect(str.plural.isPlural('apples')).toBe(true);
  });

  it('Diff', () => {
    expect(str.diff.diffChars('hello', 'hallo')).toEqual([
      { type: 'equal', value: 'h' },
      { type: 'remove', value: 'e' },
      { type: 'add', value: 'a' },
      { type: 'equal', value: 'llo' },
    ]);
    expect(str.diff.createPatch('file.txt', 'old', 'new')).toBe(
      '--- a/file.txt\n+++ b/file.txt\n@@ -1,1 +1,1 @@\n-old\n+new'
    );
  });

  it('Search', () => {
    expect(str.search.contains('hello world', 'world')).toBe(true);
    expect(str.search.indexOf('hello', 'l')).toBe(2);
    expect(str.search.countOccurrences('abracadabra', 'a')).toBe(5);
    expect(str.search.positions('abracadabra', 'a')).toEqual([0, 3, 5, 7, 10]);
  });

  it('i18n: the global locale applies to locale-aware operations', () => {
    setLocale('tr');
    expect(getLocale()).toBe('tr');
    expect(str.case.upper('istanbul')).toBe('İSTANBUL');
    expect(str.case.upper('istanbul', { locale: 'en' })).toBe('ISTANBUL');
    expect(str.case.upper('istanbul', { locale: 'tr' })).toBe('İSTANBUL');
  });

  it('Plugin system: typed plugin objects compile and methods are reachable', () => {
    const myPlugin: StrKitPlugin = {
      name: 'readmePlugin',
      version: '1.0.0',
      methods: {
        reverse: (input: string): string => input.split('').reverse().join(''),
      },
    };
    registerPlugin(myPlugin);
    const plugins = str as unknown as Record<string, { reverse: (input: string) => string }>;
    expect(plugins.readmePlugin?.reverse('abc')).toBe('cba');
  });

  it('TypeScript types', () => {
    const chain: StrKitChain = S('hello');
    const result: DiffResult[] = str.diff.diffChars('a', 'b');
    expect(chain.value).toBe('hello');
    expect(result).toEqual([
      { type: 'remove', value: 'a' },
      { type: 'add', value: 'b' },
    ]);
  });
});
