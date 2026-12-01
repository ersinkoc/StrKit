/**
 * API reference content for the /docs/api/* pages.
 *
 * Every `signature` is the exact TypeScript type of `str.<namespace>.<name>` and of the
 * direct export, and every `example` / `result` pair and every `// value` comment in the
 * featured code samples is checked against the published @oxog/strkit build.
 */

export interface MethodRow {
  /** Name inside the `str.<namespace>` object */
  name: string
  /** Name of the direct (tree-shakeable) export; omitted when the method is only on `str` */
  direct?: string
  /** TypeScript signature */
  signature: string
  description: string
  /** Expression using the namespace API */
  example: string
  /** Result of `example`, written as a JS literal ("≈ 0.96" = rounded). Omitted for void methods. */
  result?: string
}

export interface FeaturedMethod {
  id: string
  title: string
  badge: string
  description: string
  code: string
}

export interface ApiCategory {
  slug: string
  title: string
  namespace: string
  intro: string
  featured: FeaturedMethod[]
  tableTitle?: string
  methods: MethodRow[]
}

const S_OPT = '(input: string, options?: StrKitOptions) => string'
const IS = '(input: string) => boolean'

export const caseCategory: ApiCategory = {
  slug: 'case',
  title: 'Case Conversion',
  namespace: 'case',
  intro:
    '15 methods for converting between naming conventions. Every method accepts an optional { locale } (falls back to the global locale set with setLocale()).',
  featured: [
    {
      id: 'camelCase',
      title: 'camelCase',
      badge: 'str.case.camel',
      description:
        'Converts a string to camelCase. Words are split on spaces, punctuation, -, _ and lower/upper-case boundaries.',
      code: `// Namespace API
str.case.camel('hello world');      // 'helloWorld'
str.case.camel('foo-bar-baz');      // 'fooBarBaz'
str.case.camel('FOO_BAR');          // 'fooBar'

// Direct import
import { camelCase } from '@oxog/strkit';
camelCase('hello world');           // 'helloWorld'

// Chainable API
S('hello world').camelCase().value; // 'helloWorld'`,
    },
    {
      id: 'kebabCase',
      title: 'kebabCase',
      badge: 'str.case.kebab',
      description: 'Converts a string to kebab-case (lowercase words separated by hyphens).',
      code: `str.case.kebab('helloWorld');       // 'hello-world'
str.case.kebab('foo_bar_baz');      // 'foo-bar-baz'
str.case.kebab('Hello World');      // 'hello-world'

// Chainable
S('helloWorld').kebabCase().value;  // 'hello-world'`,
    },
    {
      id: 'snakeCase',
      title: 'snakeCase',
      badge: 'str.case.snake',
      description: 'Converts a string to snake_case (lowercase words separated by underscores).',
      code: `str.case.snake('helloWorld');       // 'hello_world'
str.case.snake('foo-bar-baz');      // 'foo_bar_baz'
str.case.snake('Hello World');      // 'hello_world'`,
    },
    {
      id: 'pascalCase',
      title: 'pascalCase',
      badge: 'str.case.pascal',
      description: 'Converts a string to PascalCase. All words are capitalized and joined.',
      code: `str.case.pascal('hello world');     // 'HelloWorld'
str.case.pascal('foo-bar-baz');     // 'FooBarBaz'
str.case.pascal('my_component');    // 'MyComponent'`,
    },
    {
      id: 'titleCase',
      title: 'titleCase',
      badge: 'str.case.title',
      description: 'Converts a string to Title Case. The first letter of each word is capitalized.',
      code: `str.case.title('hello world');         // 'Hello World'
str.case.title('the quick brown fox'); // 'The Quick Brown Fox'`,
    },
    {
      id: 'upper',
      title: 'upper / lower',
      badge: 'Locale Support',
      description:
        'Convert to uppercase or lowercase. Pass { locale } for language-specific rules such as the Turkish dotted/dotless i.',
      code: `str.case.upper('hello');            // 'HELLO'
str.case.lower('HELLO');            // 'hello'

// With Turkish locale (special i/I handling)
str.case.upper('istanbul', { locale: 'tr' }); // 'İSTANBUL'
str.case.lower('ISTANBUL', { locale: 'tr' }); // 'ıstanbul'`,
    },
    {
      id: 'constantCase',
      title: 'constantCase',
      badge: 'str.case.constant',
      description: 'Converts to CONSTANT_CASE (also known as screaming snake case).',
      code: `str.case.constant('hello world');   // 'HELLO_WORLD'
str.case.constant('fooBar');        // 'FOO_BAR'
str.case.constant('api-key');       // 'API_KEY'`,
    },
  ],
  methods: [
    { name: 'camel', direct: 'camelCase', signature: S_OPT, description: 'camelCase', example: "str.case.camel('hello world')", result: "'helloWorld'" },
    { name: 'kebab', direct: 'kebabCase', signature: S_OPT, description: 'kebab-case', example: "str.case.kebab('helloWorld')", result: "'hello-world'" },
    { name: 'snake', direct: 'snakeCase', signature: S_OPT, description: 'snake_case', example: "str.case.snake('helloWorld')", result: "'hello_world'" },
    { name: 'pascal', direct: 'pascalCase', signature: S_OPT, description: 'PascalCase', example: "str.case.pascal('hello world')", result: "'HelloWorld'" },
    { name: 'title', direct: 'titleCase', signature: S_OPT, description: 'Title Case', example: "str.case.title('hello world')", result: "'Hello World'" },
    { name: 'sentence', direct: 'sentenceCase', signature: S_OPT, description: 'Lowercase, first letter capitalized; camelCase and _ become spaces, hyphens and punctuation kept', example: "str.case.sentence('helloWorld')", result: "'Hello world'" },
    { name: 'constant', direct: 'constantCase', signature: S_OPT, description: 'CONSTANT_CASE', example: "str.case.constant('helloWorld')", result: "'HELLO_WORLD'" },
    { name: 'dot', direct: 'dotCase', signature: S_OPT, description: 'dot.case', example: "str.case.dot('hello world')", result: "'hello.world'" },
    { name: 'path', direct: 'pathCase', signature: S_OPT, description: 'path/case', example: "str.case.path('hello world')", result: "'hello/world'" },
    { name: 'header', direct: 'headerCase', signature: S_OPT, description: 'Header-Case', example: "str.case.header('hello world')", result: "'Hello-World'" },
    { name: 'swap', direct: 'swapCase', signature: S_OPT, description: 'sWAP cASE', example: "str.case.swap('Hello World')", result: "'hELLO wORLD'" },
    { name: 'upper', direct: 'toUpper', signature: S_OPT, description: 'UPPERCASE (locale-aware)', example: "str.case.upper('hello')", result: "'HELLO'" },
    { name: 'lower', direct: 'toLower', signature: S_OPT, description: 'lowercase (locale-aware)', example: "str.case.lower('HELLO')", result: "'hello'" },
    { name: 'capitalize', direct: 'capitalize', signature: S_OPT, description: 'Uppercase the first letter', example: "str.case.capitalize('hello')", result: "'Hello'" },
    { name: 'decapitalize', direct: 'decapitalize', signature: S_OPT, description: 'Lowercase the first letter', example: "str.case.decapitalize('Hello')", result: "'hello'" },
  ],
}

export const manipulationCategory: ApiCategory = {
  slug: 'manipulation',
  title: 'Manipulation',
  namespace: 'manipulation',
  intro:
    '28 methods for trimming, padding, truncating, wrapping, slicing and splitting strings. reverse, truncate, pad* and chars count grapheme clusters, so emoji and combining marks are never split.',
  featured: [
    {
      id: 'truncate',
      title: 'truncate',
      badge: 'str.manipulation.truncate',
      description:
        'Truncates a string to the given length (ellipsis included). The ellipsis and its position (end, start or middle) are configurable.',
      code: `str.manipulation.truncate('Hello World', 8);
// 'Hello...'

// Custom ellipsis
str.manipulation.truncate('Hello World', 8, { ellipsis: '---' });
// 'Hello---'

// Ellipsis position
str.manipulation.truncate('Hello World', 8, { position: 'middle' });
// 'Hel...ld'

// Chainable
S('Hello World').truncate(8).value;
// 'Hello...'`,
    },
    {
      id: 'pad',
      title: 'pad',
      badge: 'str.manipulation.pad',
      description: 'Pads a string to the target length, at both ends (pad), at the start (padStart) or at the end (padEnd).',
      code: `str.manipulation.padStart('42', 5, '0');
// '00042'

str.manipulation.padEnd('hello', 10, '.');
// 'hello.....'

str.manipulation.pad('hello', 11, '*');
// '***hello***'`,
    },
  ],
  methods: [
    { name: 'trim', direct: 'trim', signature: '(input: string, chars?: string) => string', description: 'Remove whitespace (or the given characters) from both ends', example: "str.manipulation.trim('--hello--', '-')", result: "'hello'" },
    { name: 'trimStart', direct: 'trimStart', signature: '(input: string, chars?: string) => string', description: 'Trim the start', example: "str.manipulation.trimStart('  hello  ')", result: "'hello  '" },
    { name: 'trimEnd', direct: 'trimEnd', signature: '(input: string, chars?: string) => string', description: 'Trim the end', example: "str.manipulation.trimEnd('  hello  ')", result: "'  hello'" },
    { name: 'pad', direct: 'pad', signature: '(input: string, length: number, char?: string) => string', description: 'Pad both ends to a length', example: "str.manipulation.pad('hello', 9, '*')", result: "'**hello**'" },
    { name: 'padStart', direct: 'padStart', signature: '(input: string, length: number, char?: string) => string', description: 'Pad the start to a length', example: "str.manipulation.padStart('42', 5, '0')", result: "'00042'" },
    { name: 'padEnd', direct: 'padEnd', signature: '(input: string, length: number, char?: string) => string', description: 'Pad the end to a length', example: "str.manipulation.padEnd('hello', 8, '.')", result: "'hello...'" },
    { name: 'repeat', direct: 'repeat', signature: '(input: string, count: number) => string', description: 'Repeat n times', example: "str.manipulation.repeat('abc', 2)", result: "'abcabc'" },
    { name: 'reverse', direct: 'reverse', signature: '(input: string) => string', description: 'Reverse (grapheme-aware)', example: "str.manipulation.reverse('Hello')", result: "'olleH'" },
    { name: 'truncate', direct: 'truncate', signature: '(input: string, length: number, options?: TruncateOptions) => string', description: 'Shorten to a length with an ellipsis', example: "str.manipulation.truncate('Hello World', 8)", result: "'Hello...'" },
    { name: 'wrap', direct: 'wrap', signature: '(input: string, wrapper: string, end?: string) => string', description: 'Add a prefix and suffix', example: "str.manipulation.wrap('hello', '[', ']')", result: "'[hello]'" },
    { name: 'unwrap', direct: 'unwrap', signature: '(input: string, wrapper: string, end?: string) => string', description: 'Remove a prefix and suffix', example: "str.manipulation.unwrap('[hello]', '[', ']')", result: "'hello'" },
    { name: 'splice', direct: 'splice', signature: '(input: string, start: number, deleteCount: number, insert?: string) => string', description: 'Remove and optionally replace a portion', example: "str.manipulation.splice('Hello World', 0, 5, 'Howdy')", result: "'Howdy World'" },
    { name: 'insert', direct: 'insert', signature: '(input: string, index: number, str: string) => string', description: 'Insert at an index', example: "str.manipulation.insert('Hello World', 5, ',')", result: "'Hello, World'" },
    { name: 'remove', direct: 'remove', signature: '(input: string, start: number, count: number) => string', description: 'Remove count characters from start', example: "str.manipulation.remove('Hello World', 5, 6)", result: "'Hello'" },
    { name: 'replace', direct: 'replace', signature: '(input: string, search: string | RegExp, replacement: string) => string', description: 'Replace the first match', example: "str.manipulation.replace('a-b-c', '-', '+')", result: "'a+b-c'" },
    { name: 'replaceAll', direct: 'replaceAll', signature: '(input: string, search: string | RegExp, replacement: string) => string', description: 'Replace every match', example: "str.manipulation.replaceAll('a-b-c', '-', '+')", result: "'a+b+c'" },
    { name: 'between', direct: 'between', signature: '(input: string, start: string, end: string) => string', description: 'Text between two delimiters', example: "str.manipulation.between('<tag>', '<', '>')", result: "'tag'" },
    { name: 'before', direct: 'before', signature: '(input: string, search: string) => string', description: 'Text before the first match', example: "str.manipulation.before('user@example.com', '@')", result: "'user'" },
    { name: 'after', direct: 'after', signature: '(input: string, search: string) => string', description: 'Text after the first match', example: "str.manipulation.after('user@example.com', '@')", result: "'example.com'" },
    { name: 'beforeLast', direct: 'beforeLast', signature: '(input: string, search: string) => string', description: 'Text before the last match', example: "str.manipulation.beforeLast('a/b/c.txt', '/')", result: "'a/b'" },
    { name: 'afterLast', direct: 'afterLast', signature: '(input: string, search: string) => string', description: 'Text after the last match', example: "str.manipulation.afterLast('a/b/c.txt', '/')", result: "'c.txt'" },
    { name: 'append', direct: 'append', signature: '(input: string, ...strings: string[]) => string', description: 'Append strings', example: "str.manipulation.append('Hello', ' ', 'World')", result: "'Hello World'" },
    { name: 'prepend', direct: 'prepend', signature: '(input: string, ...strings: string[]) => string', description: 'Prepend strings', example: "str.manipulation.prepend('World', 'Hello ')", result: "'Hello World'" },
    { name: 'surround', direct: 'surround', signature: '(input: string, wrapper: string) => string', description: 'Wrap with the same string on both sides', example: "str.manipulation.surround('hello', '*')", result: "'*hello*'" },
    { name: 'collapseWhitespace', direct: 'collapseWhitespace', signature: '(input: string) => string', description: 'Collapse runs of whitespace and trim', example: "str.manipulation.collapseWhitespace('  Hello    World  ')", result: "'Hello World'" },
    { name: 'lines', direct: 'lines', signature: '(input: string) => string[]', description: 'Split into lines', example: "str.manipulation.lines('a\\nb')", result: "['a', 'b']" },
    { name: 'words', direct: 'words', signature: '(input: string) => string[]', description: 'Split on whitespace', example: "str.manipulation.words('Hello big world')", result: "['Hello', 'big', 'world']" },
    { name: 'chars', direct: 'chars', signature: '(input: string) => string[]', description: 'Split into grapheme clusters', example: "str.manipulation.chars('abc')", result: "['a', 'b', 'c']" },
  ],
}

export const validationCategory: ApiCategory = {
  slug: 'validation',
  title: 'Validation',
  namespace: 'validate',
  intro: '23 checks for common string formats and comparisons. All return a boolean.',
  featured: [
    {
      id: 'email',
      title: 'email',
      badge: 'str.validate.email',
      description: 'Validates an email address (simplified RFC 5322 check: local part, @, and a domain with a dot).',
      code: `str.validate.email('user@example.com');    // true
str.validate.email('invalid-email');       // false
str.validate.email('test@sub.domain.org'); // true`,
    },
    {
      id: 'url',
      title: 'url',
      badge: 'str.validate.url',
      description: 'Validates a URL. Only http: and https: URLs are accepted.',
      code: `str.validate.url('https://strkit.oxog.dev'); // true
str.validate.url('ftp://files.example.com'); // false (not http/https)
str.validate.url('not-a-url');               // false`,
    },
  ],
  tableTitle: 'All Validators',
  methods: [
    { name: 'email', direct: 'isEmail', signature: IS, description: 'Email address', example: "str.validate.email('user@example.com')", result: 'true' },
    { name: 'url', direct: 'isUrl', signature: IS, description: 'http/https URL', example: "str.validate.url('https://example.com')", result: 'true' },
    { name: 'uuid', direct: 'isUuid', signature: '(input: string, version?: 1 | 3 | 4 | 5) => boolean', description: 'UUID, optionally of a specific version', example: "str.validate.uuid('550e8400-e29b-41d4-a716-446655440000', 4)", result: 'true' },
    { name: 'ip', direct: 'isIp', signature: IS, description: 'IPv4 or IPv6 address', example: "str.validate.ip('::1')", result: 'true' },
    { name: 'ipv4', direct: 'isIpv4', signature: IS, description: 'IPv4 address', example: "str.validate.ipv4('256.1.1.1')", result: 'false' },
    { name: 'ipv6', direct: 'isIpv6', signature: IS, description: 'IPv6 address', example: "str.validate.ipv6('2001:db8::1')", result: 'true' },
    { name: 'phone', direct: 'isPhone', signature: IS, description: 'Optional +, then 7–15 digits (spaces, -, ., () ignored)', example: "str.validate.phone('+1 555 123 4567')", result: 'true' },
    { name: 'creditCard', direct: 'isCreditCard', signature: IS, description: 'Card number passing the Luhn check', example: "str.validate.creditCard('4111111111111111')", result: 'true' },
    { name: 'empty', direct: 'isEmpty', signature: IS, description: 'Zero length', example: "str.validate.empty('  ')", result: 'false' },
    { name: 'blank', direct: 'isBlank', signature: IS, description: 'Empty or whitespace only', example: "str.validate.blank('  ')", result: 'true' },
    { name: 'alpha', direct: 'isAlpha', signature: IS, description: 'ASCII letters only', example: "str.validate.alpha('Hello')", result: 'true' },
    { name: 'numeric', direct: 'isNumeric', signature: IS, description: 'Digits only', example: "str.validate.numeric('12345')", result: 'true' },
    { name: 'alphanumeric', direct: 'isAlphanumeric', signature: IS, description: 'ASCII letters and digits only', example: "str.validate.alphanumeric('abc123')", result: 'true' },
    { name: 'hex', direct: 'isHex', signature: IS, description: 'Hexadecimal digits (no # or 0x)', example: "str.validate.hex('ff00aa')", result: 'true' },
    { name: 'base64', direct: 'isBase64', signature: IS, description: 'Base64 string', example: "str.validate.base64('SGVsbG8=')", result: 'true' },
    { name: 'json', direct: 'isJson', signature: IS, description: 'Parses with JSON.parse', example: "str.validate.json('{\"key\":\"value\"}')", result: 'true' },
    { name: 'upperCase', direct: 'isUpperCase', signature: IS, description: 'All letters uppercase', example: "str.validate.upperCase('HELLO')", result: 'true' },
    { name: 'lowerCase', direct: 'isLowerCase', signature: IS, description: 'All letters lowercase', example: "str.validate.lowerCase('hello')", result: 'true' },
    { name: 'contains', direct: 'contains', signature: '(input: string, search: string, options?: StrKitOptions) => boolean', description: 'Contains a substring', example: "str.validate.contains('Hello World', 'world', { caseSensitive: false })", result: 'true' },
    { name: 'startsWith', direct: 'startsWith', signature: '(input: string, search: string) => boolean', description: 'Starts with a substring', example: "str.validate.startsWith('Hello', 'He')", result: 'true' },
    { name: 'endsWith', direct: 'endsWith', signature: '(input: string, search: string) => boolean', description: 'Ends with a substring', example: "str.validate.endsWith('Hello', 'lo')", result: 'true' },
    { name: 'equals', direct: 'equals', signature: '(input: string, other: string, options?: StrKitOptions) => boolean', description: 'Equal, optionally case-insensitive', example: "str.validate.equals('Hello', 'hello', { caseSensitive: false })", result: 'true' },
    { name: 'matches', direct: 'matches', signature: '(input: string, pattern: RegExp) => boolean', description: 'Matches a regular expression', example: "str.validate.matches('abc123', /^[a-z]+\\d+$/)", result: 'true' },
  ],
}

export const sanitizationCategory: ApiCategory = {
  slug: 'sanitization',
  title: 'Sanitization',
  namespace: 'sanitize',
  intro:
    '13 methods for escaping, slugifying, stripping markup and transliterating. stripHtml/stripTags produce plain text; they are not HTML sanitizers — use escapeHtml before inserting untrusted text into HTML.',
  featured: [
    {
      id: 'stripHtml',
      title: 'stripHtml',
      badge: 'str.sanitize.stripHtml',
      description: 'Removes HTML tags and drops the contents of <script> and <style> elements.',
      code: `str.sanitize.stripHtml('<script>alert("xss")</script>Hello');
// 'Hello'

str.sanitize.stripHtml('<p>Hello <b>World</b></p>');
// 'Hello World'`,
    },
    {
      id: 'slugify',
      title: 'slugify',
      badge: 'str.sanitize.slugify',
      description:
        'Creates a URL-safe slug. Accented Latin, Greek and Cyrillic letters are transliterated; separator, lowercase, strict and locale are configurable.',
      code: `str.sanitize.slugify('Hello World!');
// 'hello-world'

str.sanitize.slugify('Türkçe Başlık');
// 'turkce-baslik'

str.sanitize.slugify('Привет мир');
// 'privet-mir'

str.sanitize.slugify('Hello World', { separator: '_' });
// 'hello_world'`,
    },
  ],
  methods: [
    { name: 'escape', direct: 'escape', signature: '(input: string) => string', description: 'Backslash-escape quotes, backslashes, \\n, \\r, \\t', example: "str.sanitize.escape('say \"hi\"')", result: "'say \\\\\"hi\\\\\"'" },
    { name: 'unescape', direct: 'unescape', signature: '(input: string) => string', description: 'Reverse of escape', example: "str.sanitize.unescape('a\\\\nb')", result: "'a\\nb'" },
    { name: 'escapeHtml', direct: 'escapeHtml', signature: '(input: string) => string', description: 'Escape & < > " \' /', example: "str.sanitize.escapeHtml('<b>\"Hi\"</b>')", result: "'&lt;b&gt;&quot;Hi&quot;&lt;&#x2F;b&gt;'" },
    { name: 'unescapeHtml', direct: 'unescapeHtml', signature: '(input: string) => string', description: 'Decode HTML entities (single pass)', example: "str.sanitize.unescapeHtml('&lt;b&gt;')", result: "'<b>'" },
    { name: 'escapeRegex', direct: 'escapeRegex', signature: '(input: string) => string', description: 'Escape RegExp special characters', example: "str.sanitize.escapeRegex('1+1=2?')", result: "'1\\\\+1=2\\\\?'" },
    { name: 'slugify', direct: 'slugify', signature: '(input: string, options?: SlugifyOptions) => string', description: 'URL-safe slug', example: "str.sanitize.slugify('Hello World!')", result: "'hello-world'" },
    { name: 'filename', direct: 'sanitizeFilename', signature: '(input: string) => string', description: 'Remove characters not allowed in file names', example: "str.sanitize.filename('report<2024>.pdf')", result: "'report2024.pdf'" },
    { name: 'stripHtml', direct: 'stripHtml', signature: '(input: string) => string', description: 'Remove tags, script and style content', example: "str.sanitize.stripHtml('<p>Hello <b>World</b></p>')", result: "'Hello World'" },
    { name: 'stripTags', direct: 'stripTags', signature: '(input: string, allowed?: string[]) => string', description: 'Remove tags except the allowed ones', example: "str.sanitize.stripTags('<p>Hello <b>World</b></p>', ['b'])", result: "'Hello <b>World</b>'" },
    { name: 'clean', direct: 'clean', signature: '(input: string) => string', description: 'Collapse whitespace and trim', example: "str.sanitize.clean('hello   world\\n\\ntest')", result: "'hello world test'" },
    { name: 'normalize', direct: 'normalize', signature: '(input: string) => string', description: 'Unicode NFC normalization', example: "str.sanitize.normalize('cafe\\u0301').length", result: '4' },
    { name: 'latinise', direct: 'latinise', signature: '(input: string) => string', description: 'Accented / Greek / Cyrillic letters to ASCII', example: "str.sanitize.latinise('Héllo Wörld')", result: "'Hello World'" },
    { name: 'transliterate', direct: 'transliterate', signature: '(input: string, locale?: string) => string', description: 'Transliterate to ASCII (with locale rules)', example: "str.sanitize.transliterate('Straße', 'de')", result: "'Strasse'" },
  ],
}

export const formattingCategory: ApiCategory = {
  slug: 'formatting',
  title: 'Formatting',
  namespace: 'format',
  intro: '7 methods: templates, sprintf, input masks, ordinals, and number/currency formatting.',
  featured: [
    {
      id: 'template',
      title: 'template',
      badge: 'str.format.template',
      description:
        'Replaces {{key}} placeholders (dot paths allowed) with values from the data object. Only own properties are read; missing keys, prototype members and functions render as an empty string. Delimiters are configurable.',
      code: `str.format.template('Hello, {{name}}!', { name: 'World' });
// 'Hello, World!'

str.format.template('Hi {{user.name}}', { user: { name: 'Ada' } });
// 'Hi Ada'

str.format.template('Hello, {name}!', { name: 'World' }, {
  openDelimiter: '{',
  closeDelimiter: '}',
});
// 'Hello, World!'`,
    },
    {
      id: 'mask',
      title: 'mask',
      badge: 'str.format.mask',
      description:
        'Applies a pattern: each # is replaced by the next input character, other pattern characters are copied. unmask reverses it. The placeholder character is configurable with { maskChar }.',
      code: `str.format.mask('5551234567', '(###) ###-####');
// '(555) 123-4567'

str.format.mask('4111111111111111', '#### #### #### ####');
// '4111 1111 1111 1111'

str.format.unmask('(555) 123-4567', '(###) ###-####');
// '5551234567'`,
    },
  ],
  methods: [
    { name: 'template', direct: 'template', signature: '(input: string, data: Record<string, unknown>, options?: TemplateOptions) => string', description: '{{key}} interpolation', example: "str.format.template('Hi {{name}}', { name: 'Ada' })", result: "'Hi Ada'" },
    { name: 'sprintf', direct: 'sprintf', signature: '(format: string, ...args: unknown[]) => string', description: 'printf-style formatting (%s, %d, %f, %c, ...)', example: "str.format.sprintf('%s has %d apples', 'John', 5)", result: "'John has 5 apples'" },
    { name: 'mask', direct: 'mask', signature: '(input: string, pattern: string, options?: MaskOptions) => string', description: 'Apply an input mask', example: "str.format.mask('12345678', '##/##/####')", result: "'12/34/5678'" },
    { name: 'unmask', direct: 'unmask', signature: '(input: string, pattern: string, options?: MaskOptions) => string', description: 'Remove an input mask', example: "str.format.unmask('12/34/5678', '##/##/####')", result: "'12345678'" },
    { name: 'ordinalize', direct: 'ordinalize', signature: '(num: number, locale?: string) => string', description: 'Ordinal suffix (locale-aware)', example: 'str.format.ordinalize(22)', result: "'22nd'" },
    { name: 'currency', direct: 'formatCurrency', signature: '(amount: number, options?: CurrencyOptions) => string', description: 'Intl currency formatting; invalid codes throw RangeError', example: "str.format.currency(1234.56, { locale: 'en-US', currency: 'USD' })", result: "'$1,234.56'" },
    { name: 'number', direct: 'formatNumber', signature: '(input: string | number, options?: { decimals?: number; thousands?: string; decimal?: string }) => string', description: 'Thousands separator and decimals', example: "str.format.number(1234567.89, { thousands: '.', decimal: ',' })", result: "'1.234.567,89'" },
  ],
}

export const similarityCategory: ApiCategory = {
  slug: 'similarity',
  title: 'Similarity',
  namespace: 'similarity',
  intro:
    '11 methods for edit distance, similarity scores and best-match lookup. Character-based metrics work on Unicode code points; cosine compares word frequencies.',
  featured: [
    {
      id: 'levenshtein',
      title: 'levenshtein',
      badge: 'str.similarity.levenshtein',
      description:
        'Levenshtein edit distance: the minimum number of single-character insertions, deletions or substitutions.',
      code: `str.similarity.levenshtein('kitten', 'sitting');
// 3

str.similarity.levenshtein('hello', 'hello');
// 0`,
    },
    {
      id: 'jaroWinkler',
      title: 'jaroWinkler',
      badge: 'str.similarity.jaroWinkler',
      description: 'Jaro-Winkler similarity between 0 and 1, favouring strings with a common prefix.',
      code: `str.similarity.jaroWinkler('MARTHA', 'MARHTA');
// ≈ 0.961

str.similarity.jaroWinkler('DWAYNE', 'DUANE');
// ≈ 0.84`,
    },
    {
      id: 'findSimilar',
      title: 'bestMatch / findSimilar',
      badge: 'str.similarity.findSimilar',
      description:
        'Score a list of candidates (Levenshtein ratio by default, or { algorithm }) and return the best one, or all candidates sorted by score above an optional { threshold }.',
      code: `str.similarity.bestMatch('hello', ['hallo', 'hullo', 'hey']);
// { match: 'hallo', score: 0.8, index: 0 }

str.similarity.findSimilar('helo', ['hello', 'world', 'help'], { threshold: 0.5 });
// [{ match: 'hello', score: 0.8, index: 0 }, { match: 'help', score: 0.75, index: 2 }]`,
    },
  ],
  methods: [
    { name: 'levenshtein', direct: 'levenshtein', signature: '(a: string, b: string) => number', description: 'Levenshtein edit distance', example: "str.similarity.levenshtein('kitten', 'sitting')", result: '3' },
    { name: 'levenshteinRatio', direct: 'levenshteinRatio', signature: '(a: string, b: string) => number', description: 'Levenshtein as a 0–1 similarity', example: "str.similarity.levenshteinRatio('kitten', 'sitting')", result: '≈ 0.571' },
    { name: 'dice', direct: 'dice', signature: '(a: string, b: string) => number', description: 'Sørensen-Dice coefficient (bigrams)', example: "str.similarity.dice('night', 'nacht')", result: '0.25' },
    { name: 'jaroWinkler', direct: 'jaroWinkler', signature: '(a: string, b: string) => number', description: 'Jaro-Winkler similarity', example: "str.similarity.jaroWinkler('MARTHA', 'MARHTA')", result: '≈ 0.961' },
    { name: 'hamming', direct: 'hamming', signature: '(a: string, b: string) => number', description: 'Hamming distance (throws if lengths differ)', example: "str.similarity.hamming('karolin', 'kathrin')", result: '3' },
    { name: 'cosine', direct: 'cosine', signature: '(a: string, b: string) => number', description: 'Cosine similarity of word frequencies', example: "str.similarity.cosine('hello world', 'hello there')", result: '≈ 0.5' },
    { name: 'lcs', direct: 'lcs', signature: '(a: string, b: string) => string', description: 'Longest common subsequence', example: "str.similarity.lcs('ABCDGH', 'AEDFHR')", result: "'ADH'" },
    { name: 'lcsLength', direct: 'lcsLength', signature: '(a: string, b: string) => number', description: 'Length of the LCS', example: "str.similarity.lcsLength('ABCDGH', 'AEDFHR')", result: '3' },
    { name: 'similarity', direct: 'similarity', signature: '(a: string, b: string, options?: SimilarityOptions) => number', description: '0–1 score with a selectable algorithm', example: "str.similarity.similarity('hello', 'hallo')", result: '0.8' },
    { name: 'bestMatch', direct: 'bestMatch', signature: '(input: string, candidates: string[], options?: SimilarityOptions) => MatchResult | null', description: 'Highest-scoring candidate', example: "str.similarity.bestMatch('aple', ['apple', 'maple'])", result: "{ match: 'apple', score: 0.8, index: 0 }" },
    { name: 'findSimilar', direct: 'findSimilar', signature: '(input: string, candidates: string[], options?: SimilarityOptions) => MatchResult[]', description: 'Candidates sorted by score', example: "str.similarity.findSimilar('helo', ['hello', 'world'], { threshold: 0.5 })", result: "[{ match: 'hello', score: 0.8, index: 0 }]" },
  ],
}

export const analysisCategory: ApiCategory = {
  slug: 'analysis',
  title: 'Analysis',
  namespace: 'analysis',
  intro: '10 methods for counting, measuring and estimating reading time.',
  featured: [
    {
      id: 'counts',
      title: 'wordCount / charCount / sentenceCount',
      badge: 'str.analysis',
      description:
        'Count words, characters (grapheme clusters, optionally ignoring spaces or newlines), lines, sentences and paragraphs.',
      code: `const text = 'Hello World! How are you?';

str.analysis.wordCount(text);     // 5
str.analysis.charCount(text);     // 25
str.analysis.sentenceCount(text); // 2
str.analysis.lineCount(text);     // 1

str.analysis.charCount('Hello World', { ignoreSpaces: true }); // 10
str.analysis.charCount('👨‍👩‍👧‍👦');                             // 1`,
    },
    {
      id: 'readingTime',
      title: 'readingTime',
      badge: 'str.analysis.readingTime',
      description:
        'Estimated reading time in minutes, as an unrounded number (200 words per minute by default). speakingTime works the same way at 150 words per minute.',
      code: `const article = 'word '.repeat(1000); // a 1000-word text

str.analysis.readingTime(article);
// 5

str.analysis.readingTime(article, { wordsPerMinute: 250 });
// 4

str.analysis.speakingTime('word '.repeat(300));
// 2`,
    },
  ],
  methods: [
    { name: 'wordCount', direct: 'wordCount', signature: '(input: string) => number', description: 'Number of words', example: "str.analysis.wordCount('Hello world')", result: '2' },
    { name: 'charCount', direct: 'charCount', signature: '(input: string, options?: AnalysisOptions) => number', description: 'Number of grapheme clusters', example: "str.analysis.charCount('Hello')", result: '5' },
    { name: 'lineCount', direct: 'lineCount', signature: '(input: string) => number', description: 'Number of lines', example: "str.analysis.lineCount('a\\nb\\nc')", result: '3' },
    { name: 'sentenceCount', direct: 'sentenceCount', signature: '(input: string) => number', description: 'Number of sentences', example: "str.analysis.sentenceCount('Hi! How are you?')", result: '2' },
    { name: 'paragraphCount', direct: 'paragraphCount', signature: '(input: string) => number', description: 'Number of blank-line separated paragraphs', example: "str.analysis.paragraphCount('One.\\n\\nTwo.')", result: '2' },
    { name: 'byteSize', direct: 'byteSize', signature: '(input: string) => number', description: 'UTF-8 byte length', example: "str.analysis.byteSize('héllo')", result: '6' },
    { name: 'entropy', direct: 'entropy', signature: '(input: string) => number', description: 'Shannon entropy in bits per character', example: "str.analysis.entropy('password')", result: '2.75' },
    { name: 'frequency', direct: 'frequency', signature: "(input: string, options?: { type?: 'char' | 'word' }) => FrequencyResult", description: 'Character or word frequency', example: "str.analysis.frequency('hello')", result: '{ h: 1, e: 1, l: 2, o: 1 }' },
    { name: 'readingTime', direct: 'readingTime', signature: '(input: string, options?: { wordsPerMinute?: number }) => number', description: 'Minutes to read (200 wpm default)', example: "str.analysis.readingTime('word '.repeat(400))", result: '2' },
    { name: 'speakingTime', direct: 'speakingTime', signature: '(input: string, options?: { wordsPerMinute?: number }) => number', description: 'Minutes to speak (150 wpm default)', example: "str.analysis.speakingTime('word '.repeat(300))", result: '2' },
  ],
}

export const pluralizationCategory: ApiCategory = {
  slug: 'pluralization',
  title: 'Pluralization',
  namespace: 'plural',
  intro:
    '7 methods for English plural and singular forms, with irregular words, uncountable words and custom rules.',
  featured: [
    {
      id: 'plural',
      title: 'plural',
      badge: 'str.plural.plural',
      description:
        'Returns the plural form (direct export: pluralize). With a count of 1 the word stays singular; pass showCount to prefix the count.',
      code: `str.plural.plural('cat');           // 'cats'
str.plural.plural('person');        // 'people'
str.plural.plural('child');         // 'children'
str.plural.plural('analysis');      // 'analyses'

str.plural.plural('apple', 1);       // 'apple'
str.plural.plural('apple', 5, true); // '5 apples'`,
    },
    {
      id: 'singular',
      title: 'singular',
      badge: 'str.plural.singular',
      description: 'Returns the singular form (direct export: singularize).',
      code: `str.plural.singular('cats');        // 'cat'
str.plural.singular('people');      // 'person'
str.plural.singular('children');    // 'child'`,
    },
    {
      id: 'custom-rules',
      title: 'Custom words',
      badge: 'str.plural.addUncountable',
      description: 'Register irregular or uncountable words and extra rules. Registrations are global.',
      code: `str.plural.plural('feedback');      // 'feedbacks'
str.plural.addUncountable('feedback');
str.plural.plural('feedback');      // 'feedback'

str.plural.addIrregular('octopus', 'octopodes');
str.plural.plural('octopus');       // 'octopodes'`,
    },
  ],
  methods: [
    { name: 'plural', direct: 'pluralize', signature: '(word: string, count?: number, showCount?: boolean, options?: StrKitOptions) => string', description: 'Plural form (singular when count is 1)', example: "str.plural.plural('box')", result: "'boxes'" },
    { name: 'singular', direct: 'singularize', signature: '(word: string, options?: StrKitOptions) => string', description: 'Singular form', example: "str.plural.singular('boxes')", result: "'box'" },
    { name: 'isPlural', direct: 'isPlural', signature: '(word: string, options?: StrKitOptions) => boolean', description: 'Is the word plural', example: "str.plural.isPlural('apples')", result: 'true' },
    { name: 'isSingular', direct: 'isSingular', signature: '(word: string, options?: StrKitOptions) => boolean', description: 'Is the word singular', example: "str.plural.isSingular('apple')", result: 'true' },
    { name: 'addRule', direct: 'addPluralRule', signature: '(rule: RegExp, replacement: string) => void', description: 'Add a plural rule (regex, replacement)', example: "str.plural.addRule(/(quiz)$/i, '$1zes')" },
    { name: 'addIrregular', direct: 'addIrregular', signature: '(singular: string, plural: string) => void', description: 'Add an irregular pair', example: "str.plural.addIrregular('octopus', 'octopodes')" },
    { name: 'addUncountable', direct: 'addUncountable', signature: '(word: string) => void', description: 'Add a word with no plural form', example: "str.plural.addUncountable('feedback')" },
  ],
}

export const diffCategory: ApiCategory = {
  slug: 'diff',
  title: 'Diff & Patch',
  namespace: 'diff',
  intro:
    '7 methods: character, word and line diffs, plus unified patches (3 lines of context) that can be applied and reversed.',
  featured: [
    {
      id: 'diffChars',
      title: 'diffChars',
      badge: 'str.diff.diffChars',
      description:
        'Character-level diff as an array of { type: "equal" | "add" | "remove", value } segments. diffWords and diffLines work the same way at word and line granularity.',
      code: `str.diff.diffChars('hello', 'hallo');
// [
//   { type: 'equal', value: 'h' },
//   { type: 'remove', value: 'e' },
//   { type: 'add', value: 'a' },
//   { type: 'equal', value: 'llo' }
// ]

str.diff.diffWords('Hello World', 'Hello StrKit');
// [
//   { type: 'equal', value: 'Hello ' },
//   { type: 'remove', value: 'World' },
//   { type: 'add', value: 'StrKit' }
// ]`,
    },
    {
      id: 'createPatch',
      title: 'createPatch / applyPatch',
      badge: 'str.diff.createPatch',
      description:
        'createPatch produces a unified diff (accepted by GNU patch). applyPatch applies it to the old text; reversePatch turns it into a patch that undoes the change.',
      code: String.raw`const oldText = 'line 1\nold line\nline 3';
const newText = 'line 1\nnew line\nline 3';

const patch = str.diff.createPatch('notes.txt', oldText, newText);
// '--- a/notes.txt\n+++ b/notes.txt\n@@ -1,3 +1,3 @@\n line 1\n-old line\n+new line\n line 3'

str.diff.applyPatch(oldText, patch);
// 'line 1\nnew line\nline 3'

str.diff.applyPatch(newText, str.diff.reversePatch(patch));
// 'line 1\nold line\nline 3'`,
    },
  ],
  methods: [
    { name: 'diff', direct: 'diff', signature: '(oldStr: string, newStr: string, options?: DiffOptions) => DiffResult[]', description: 'Diff with { granularity: "char" | "word" | "line" }', example: "str.diff.diff('ab', 'ac')", result: "[{ type: 'equal', value: 'a' }, { type: 'remove', value: 'b' }, { type: 'add', value: 'c' }]" },
    { name: 'diffChars', direct: 'diffChars', signature: '(oldStr: string, newStr: string) => DiffResult[]', description: 'Character-level diff', example: "str.diff.diffChars('cat', 'cut')", result: "[{ type: 'equal', value: 'c' }, { type: 'remove', value: 'a' }, { type: 'add', value: 'u' }, { type: 'equal', value: 't' }]" },
    { name: 'diffWords', direct: 'diffWords', signature: '(oldStr: string, newStr: string) => DiffResult[]', description: 'Word-level diff', example: "str.diff.diffWords('a b', 'a c')", result: "[{ type: 'equal', value: 'a ' }, { type: 'remove', value: 'b' }, { type: 'add', value: 'c' }]" },
    { name: 'diffLines', direct: 'diffLines', signature: '(oldStr: string, newStr: string) => DiffResult[]', description: 'Line-level diff', example: "str.diff.diffLines('a\\nb', 'a\\nc')", result: "[{ type: 'equal', value: 'a\\n' }, { type: 'remove', value: 'b' }, { type: 'add', value: 'c' }]" },
    { name: 'createPatch', direct: 'createPatch', signature: '(fileName: string, oldStr: string, newStr: string, options?: DiffOptions) => string', description: 'Unified diff', example: "str.diff.createPatch('f.txt', 'a', 'b')", result: "'--- a/f.txt\\n+++ b/f.txt\\n@@ -1,1 +1,1 @@\\n-a\\n+b'" },
    { name: 'applyPatch', direct: 'applyPatch', signature: '(input: string, patch: string) => string', description: 'Apply a unified diff', example: "str.diff.applyPatch('a', str.diff.createPatch('f.txt', 'a', 'b'))", result: "'b'" },
    { name: 'reversePatch', direct: 'reversePatch', signature: '(patch: string) => string', description: 'Invert a unified diff', example: "str.diff.applyPatch('b', str.diff.reversePatch(str.diff.createPatch('f.txt', 'a', 'b')))", result: "'a'" },
  ],
}

export const searchCategory: ApiCategory = {
  slug: 'search',
  title: 'Search',
  namespace: 'search',
  intro:
    '11 methods for finding substrings and regular-expression matches. For fuzzy matching against a list, see bestMatch / findSimilar in Similarity.',
  featured: [
    {
      id: 'countOccurrences',
      title: 'countOccurrences / positions',
      badge: 'str.search.positions',
      description: 'Count the occurrences of a substring or list their start indexes. Pass { caseSensitive: false } to ignore case.',
      code: `str.search.countOccurrences('abracadabra', 'a'); // 5
str.search.positions('abracadabra', 'a');        // [0, 3, 5, 7, 10]

str.search.countOccurrences('abracadabra', 'A', { caseSensitive: false }); // 5
S('abracadabra').positions('A', { caseSensitive: false });                // [0, 3, 5, 7, 10]`,
    },
    {
      id: 'match',
      title: 'match / matchAll / extract',
      badge: 'str.search.matchAll',
      description:
        'match returns the first matched string (or null), matchAll every matched string (the g flag is added if missing). extract and extractAll return RegExpMatchArray objects (full match followed by the capture groups).',
      code: String.raw`const order = 'Order #123 and #456';

str.search.match(order, /#\d+/);    // '#123'
str.search.matchAll(order, /#\d+/); // ['#123', '#456']

str.search.extract('2024-01-15', /(\d+)-(\d+)-(\d+)/);
// ['2024-01-15', '2024', '01', '15']`,
    },
  ],
  methods: [
    { name: 'contains', signature: '(input: string, search: string, options?: StrKitOptions) => boolean', description: 'Contains a substring', example: "str.search.contains('hello world', 'world')", result: 'true' },
    { name: 'startsWith', signature: '(input: string, search: string) => boolean', description: 'Starts with a substring', example: "str.search.startsWith('hello world', 'hello')", result: 'true' },
    { name: 'endsWith', signature: '(input: string, search: string) => boolean', description: 'Ends with a substring', example: "str.search.endsWith('hello world', 'world')", result: 'true' },
    { name: 'indexOf', direct: 'indexOf', signature: '(input: string, search: string, options?: SearchOptions) => number', description: 'First index ({ fromIndex, caseSensitive })', example: "str.search.indexOf('hello world', 'o', { fromIndex: 5 })", result: '7' },
    { name: 'lastIndexOf', direct: 'lastIndexOf', signature: '(input: string, search: string, options?: SearchOptions) => number', description: 'Last index', example: "str.search.lastIndexOf('hello world hello', 'hello')", result: '12' },
    { name: 'countOccurrences', direct: 'countOccurrences', signature: '(input: string, search: string, options?: StrKitOptions) => number', description: 'Number of occurrences', example: "str.search.countOccurrences('banana', 'an')", result: '2' },
    { name: 'positions', direct: 'positions', signature: '(input: string, search: string, options?: StrKitOptions) => number[]', description: 'Start index of every occurrence', example: "str.search.positions('banana', 'an')", result: '[1, 3]' },
    { name: 'match', direct: 'match', signature: '(input: string, pattern: RegExp) => string | null', description: 'First matched string', example: "str.search.match('Order #123', /\\d+/)", result: "'123'" },
    { name: 'matchAll', direct: 'matchAll', signature: '(input: string, pattern: RegExp) => string[]', description: 'All matched strings', example: "str.search.matchAll('a1 b2', /\\d/g)", result: "['1', '2']" },
    { name: 'extract', direct: 'extract', signature: '(input: string, pattern: RegExp) => RegExpMatchArray | null', description: 'First match with capture groups', example: "str.search.extract('a=1', /(\\w)=(\\d)/)", result: "['a=1', 'a', '1']" },
    { name: 'extractAll', direct: 'extractAll', signature: '(input: string, pattern: RegExp) => RegExpMatchArray[]', description: 'All matches with capture groups', example: "str.search.extractAll('a=1, b=2', /(\\w)=(\\d)/g)", result: "[['a=1', 'a', '1'], ['b=2', 'b', '2']]" },
  ],
}

export const apiCategories: ApiCategory[] = [
  caseCategory,
  manipulationCategory,
  validationCategory,
  sanitizationCategory,
  formattingCategory,
  similarityCategory,
  analysisCategory,
  pluralizationCategory,
  diffCategory,
  searchCategory,
]
