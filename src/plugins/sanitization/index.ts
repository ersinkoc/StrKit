/**
 * Sanitization Plugin
 * Provides methods for sanitizing and cleaning strings
 */

import type { SlugifyOptions } from '../../core/types.js';
import { getLocaleData, resolveLocale } from '../../core/locale.js';
import { getByteLength, splitGraphemes } from '../../core/utils.js';

/**
 * Windows device names, reserved with any extension and in any letter case
 * (CON, PRN, AUX, NUL, COM0-9, LPT0-9, and COM/LPT with superscript 1-3)
 */
const WINDOWS_RESERVED_NAME = /^(?:con|prn|aux|nul|com[0-9\u00b9\u00b2\u00b3]|lpt[0-9\u00b9\u00b2\u00b3])(?:\.|$)/i;

/** Common filename length limit (ext4, APFS, ...) in UTF-8 bytes */
const MAX_FILENAME_BYTES = 255;

/** Cut `str` to at most `maxBytes` UTF-8 bytes without splitting a grapheme cluster */
function truncateUtf8(str: string, maxBytes: number): string {
  if (getByteLength(str) <= maxBytes) return str;
  let result = '';
  let bytes = 0;
  for (const grapheme of splitGraphemes(str)) {
    bytes += getByteLength(grapheme);
    if (bytes > maxBytes) break;
    result += grapheme;
  }
  return result;
}

/**
 * HTML entity map for escaping
 */
const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;',
};

/**
 * Named HTML entities understood by unescapeHtml (numeric entities are decoded generically)
 */
const HTML_NAMED_ENTITIES: ReadonlyMap<string, string> = new Map([
  ['amp', '&'],
  ['lt', '<'],
  ['gt', '>'],
  ['quot', '"'],
  ['apos', "'"],
  ['nbsp', ' '],
]);

/**
 * Latin character mappings for latinise
 */
const LATIN_MAP: Record<string, string> = {
  // Acute accents
  'á': 'a', 'Á': 'A', 'é': 'e', 'É': 'E', 'í': 'i', 'Í': 'I',
  'ó': 'o', 'Ó': 'O', 'ú': 'u', 'Ú': 'U', 'ý': 'y', 'Ý': 'Y',
  // Grave accents
  'à': 'a', 'À': 'A', 'è': 'e', 'È': 'E', 'ì': 'i', 'Ì': 'I',
  'ò': 'o', 'Ò': 'O', 'ù': 'u', 'Ù': 'U',
  // Circumflex
  'â': 'a', 'Â': 'A', 'ê': 'e', 'Ê': 'E', 'î': 'i', 'Î': 'I',
  'ô': 'o', 'Ô': 'O', 'û': 'u', 'Û': 'U',
  // Umlaut/Diaeresis
  'ä': 'a', 'Ä': 'A', 'ë': 'e', 'Ë': 'E', 'ï': 'i', 'Ï': 'I',
  'ö': 'o', 'Ö': 'O', 'ü': 'u', 'Ü': 'U', 'ÿ': 'y', 'Ÿ': 'Y',
  // Tilde
  'ã': 'a', 'Ã': 'A', 'ñ': 'n', 'Ñ': 'N', 'õ': 'o', 'Õ': 'O',
  // Cedilla
  'ç': 'c', 'Ç': 'C',
  // Special characters
  'ß': 'ss', 'æ': 'ae', 'Æ': 'AE', 'œ': 'oe', 'Œ': 'OE',
  'ø': 'o', 'Ø': 'O', 'å': 'a', 'Å': 'A',
  // Turkish special characters
  'ğ': 'g', 'Ğ': 'G', 'ş': 's', 'Ş': 'S', 'ı': 'i', 'İ': 'I',
  // Polish
  'ą': 'a', 'Ą': 'A', 'ć': 'c', 'Ć': 'C', 'ę': 'e', 'Ę': 'E',
  'ł': 'l', 'Ł': 'L', 'ń': 'n', 'Ń': 'N', 'ś': 's', 'Ś': 'S',
  'ź': 'z', 'Ź': 'Z', 'ż': 'z', 'Ż': 'Z',
  // Czech/Slovak
  'č': 'c', 'Č': 'C', 'ď': 'd', 'Ď': 'D', 'ě': 'e', 'Ě': 'E',
  'ň': 'n', 'Ň': 'N', 'ř': 'r', 'Ř': 'R', 'š': 's', 'Š': 'S',
  'ť': 't', 'Ť': 'T', 'ů': 'u', 'Ů': 'U', 'ž': 'z', 'Ž': 'Z',
  // Hungarian
  'ő': 'o', 'Ő': 'O', 'ű': 'u', 'Ű': 'U',
  // Romanian
  'ă': 'a', 'Ă': 'A', 'ș': 's', 'Ș': 'S', 'ț': 't', 'Ț': 'T',
  // Nordic
  'ð': 'd', 'Ð': 'D', 'þ': 'th', 'Þ': 'Th',
  // Greek (ISO 843 / ELOT 743 transcription)
  'α': 'a', 'β': 'v', 'γ': 'g', 'δ': 'd', 'ε': 'e', 'ζ': 'z',
  'η': 'i', 'θ': 'th', 'ι': 'i', 'κ': 'k', 'λ': 'l', 'μ': 'm',
  'ν': 'n', 'ξ': 'x', 'ο': 'o', 'π': 'p', 'ρ': 'r', 'σ': 's',
  'ς': 's', 'τ': 't', 'υ': 'y', 'φ': 'f', 'χ': 'ch', 'ψ': 'ps', 'ω': 'o',
  'Α': 'A', 'Β': 'V', 'Γ': 'G', 'Δ': 'D', 'Ε': 'E', 'Ζ': 'Z',
  'Η': 'I', 'Θ': 'Th', 'Ι': 'I', 'Κ': 'K', 'Λ': 'L', 'Μ': 'M',
  'Ν': 'N', 'Ξ': 'X', 'Ο': 'O', 'Π': 'P', 'Ρ': 'R', 'Σ': 'S',
  'Τ': 'T', 'Υ': 'Y', 'Φ': 'F', 'Χ': 'Ch', 'Ψ': 'Ps', 'Ω': 'O',
  // Cyrillic (Russian, with Ukrainian, Belarusian and Serbian/Macedonian letters)
  'а': 'a', 'А': 'A', 'б': 'b', 'Б': 'B', 'в': 'v', 'В': 'V',
  'г': 'g', 'Г': 'G', 'д': 'd', 'Д': 'D', 'е': 'e', 'Е': 'E',
  'ё': 'yo', 'Ё': 'Yo', 'ж': 'zh', 'Ж': 'Zh', 'з': 'z', 'З': 'Z',
  'и': 'i', 'И': 'I', 'й': 'y', 'Й': 'Y', 'к': 'k', 'К': 'K',
  'л': 'l', 'Л': 'L', 'м': 'm', 'М': 'M', 'н': 'n', 'Н': 'N',
  'о': 'o', 'О': 'O', 'п': 'p', 'П': 'P', 'р': 'r', 'Р': 'R',
  'с': 's', 'С': 'S', 'т': 't', 'Т': 'T', 'у': 'u', 'У': 'U',
  'ф': 'f', 'Ф': 'F', 'х': 'kh', 'Х': 'Kh', 'ц': 'ts', 'Ц': 'Ts',
  'ч': 'ch', 'Ч': 'Ch', 'ш': 'sh', 'Ш': 'Sh', 'щ': 'shch', 'Щ': 'Shch',
  'ъ': '', 'Ъ': '', 'ы': 'y', 'Ы': 'Y', 'ь': '', 'Ь': '',
  'э': 'e', 'Э': 'E', 'ю': 'yu', 'Ю': 'Yu', 'я': 'ya', 'Я': 'Ya',
  'є': 'ye', 'Є': 'Ye', 'і': 'i', 'І': 'I', 'ї': 'yi', 'Ї': 'Yi',
  'ґ': 'g', 'Ґ': 'G', 'ў': 'u', 'Ў': 'U',
  'ђ': 'dj', 'Ђ': 'Dj', 'ј': 'j', 'Ј': 'J', 'љ': 'lj', 'Љ': 'Lj',
  'њ': 'nj', 'Њ': 'Nj', 'ћ': 'c', 'Ћ': 'C', 'џ': 'dz', 'Џ': 'Dz',
  'ѓ': 'gj', 'Ѓ': 'Gj', 'ќ': 'kj', 'Ќ': 'Kj', 'ѕ': 'dz', 'Ѕ': 'Dz',
};

/** Scripts whose diacritics latinise strips (other scripts, e.g. Japanese dakuten, are left alone) */
const TRANSLITERABLE_SCRIPT = /[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}]/u;
const COMBINING_MARK = /\p{M}/u;
const COMBINING_MARKS = /\p{M}/gu;

/** Unescape sequences understood by `unescape` */
const UNESCAPE_MAP: Readonly<Record<string, string>> = {
  n: '\n',
  r: '\r',
  t: '\t',
  "'": "'",
  '"': '"',
  '\\': '\\',
};

/**
 * Escape special characters for string literals
 * @example escape('Hello "World"') // 'Hello \\"World\\"'
 */
export function escape(input: string): string {
  if (!input) return '';

  return input
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t');
}

/**
 * Unescape special characters
 * @example unescape('Hello \\"World\\"') // 'Hello "World"'
 */
export function unescape(input: string): string {
  if (!input) return '';

  // Single pass, so an escaped backslash followed by "n" stays a backslash + "n"
  return input.replace(/\\([nrt'"\\])/g, (_match, char: string) => UNESCAPE_MAP[char] ?? char);
}

/**
 * Escape HTML entities
 * @example escapeHtml('<script>alert("xss")</script>') // '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
 */
export function escapeHtml(input: string): string {
  if (!input) return '';

  return input.replace(/[&<>"'`=/]/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

/**
 * Unescape HTML entities
 * @example unescapeHtml('&lt;div&gt;') // '<div>'
 */
export function unescapeHtml(input: string): string {
  if (!input) return '';

  // Single pass: the output of one entity is never decoded again
  // (`&amp;lt;` becomes `&lt;`, not `<`).
  return input.replace(
    /&(?:#(\d+)|#[xX]([0-9a-fA-F]+)|([a-zA-Z]+));/g,
    (match, dec: string | undefined, hex: string | undefined, name: string | undefined) => {
      if (name !== undefined) {
        return HTML_NAMED_ENTITIES.get(name) ?? match;
      }
      const codePoint = dec !== undefined ? parseInt(dec, 10) : parseInt(hex ?? '', 16);
      // Invalid code points (NUL, surrogates, beyond U+10FFFF) decode to U+FFFD like browsers do
      if (
        !Number.isFinite(codePoint) ||
        codePoint === 0 ||
        codePoint > 0x10ffff ||
        (codePoint >= 0xd800 && codePoint <= 0xdfff)
      ) {
        return '\uFFFD';
      }
      return String.fromCodePoint(codePoint);
    }
  );
}

/**
 * Escape regex special characters
 * @example escapeRegex('a.b*c?') // 'a\\.b\\*c\\?'
 */
export function escapeRegex(input: string): string {
  if (!input) return '';
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Remove leading and trailing occurrences of `separator` (literal, linear scan)
 */
function trimSeparator(input: string, separator: string): string {
  if (separator === '') return input;
  let start = 0;
  let end = input.length;
  while (start < end && input.startsWith(separator, start)) start += separator.length;
  while (end - separator.length >= start && input.endsWith(separator, end)) end -= separator.length;
  return input.slice(start, end);
}

/**
 * Create URL-safe slug.
 * Accented Latin, Greek and Cyrillic letters are transliterated; with a `locale`
 * option the locale's transliteration table is applied first.
 * @example slugify('Hello World!') // 'hello-world'
 * @example slugify('Héllo Wörld!') // 'hello-world'
 * @example slugify('Привет мир') // 'privet-mir'
 */
export function slugify(input: string, options?: SlugifyOptions): string {
  if (!input) return '';

  const separator = options?.separator ?? '-';
  const lowercase = options?.lowercase !== false;
  const locale = resolveLocale(options?.locale);

  // Lowercase before transliterating, so locale rules apply to the original
  // letters (Turkish 'I' -> 'ı' -> 'i' instead of being dropped)
  let result = input;
  if (lowercase) {
    result = locale ? result.toLocaleLowerCase(locale) : result.toLowerCase();
  }

  result = transliterate(result, locale);

  if (lowercase) {
    result = result.toLowerCase();
  }

  // Replace spaces and special chars with separator
  result = result
    .replace(/[^\w\s-]/g, '') // Remove non-word chars except spaces and hyphens
    .replace(/[\s_-]+/g, () => separator); // Replace spaces, underscores, hyphens with separator

  if (options?.strict) {
    // Keep only ASCII letters and digits between separators
    result = result
      .split(separator === '' ? /(?!)/ : separator)
      .map((part) => part.replace(/[^a-z0-9]/gi, ''))
      .filter(Boolean)
      .join(separator);
  }

  return trimSeparator(result, separator);
}

/**
 * Sanitize filename (remove unsafe characters)
 * @example sanitizeFilename('file<>:"/\\|?*.txt') // 'file.txt'
 */
export function sanitizeFilename(input: string): string {
  if (!input) return '';

  const cleaned = input
    // Remove control characters
    // eslint-disable-next-line no-control-regex
    .replace(/[\x00-\x1f\x80-\x9f]/g, '')
    // Remove reserved characters for Windows/Unix
    .replace(/[<>:"/\\|?*]/g, '');

  // Remove leading/trailing dots and spaces (linear scan; a regex anchored at
  // the end backtracks quadratically on long runs of spaces)
  const isTrimmable = (char: string): boolean => char === '.' || /\s/.test(char);
  let start = 0;
  let end = cleaned.length;
  while (start < end && isTrimmable(cleaned[start]!)) start++;
  while (end > start && isTrimmable(cleaned[end - 1]!)) end--;

  const collapsed = cleaned
    .slice(start, end)
    // Collapse multiple spaces
    .replace(/\s+/g, ' ');

  // A Windows device name (with or without extension) opens the device instead of a file
  const safe = WINDOWS_RESERVED_NAME.test(collapsed) ? `_${collapsed}` : collapsed;

  // Filesystems limit names to 255 bytes, not 255 characters; cut on a
  // grapheme boundary so no character (or surrogate pair) is split
  return truncateUtf8(safe, MAX_FILENAME_BYTES);
}

/**
 * Remove `<script>`/`<style>` elements including their content.
 * Linear: tags are located in one regex pass and paired with a forward-only scan.
 */
function removeRawTextElements(input: string): string {
  const tokens: Array<{ index: number; closing: boolean; name: string }> = [];
  const tokenRegex = /<(\/?)(script|style)\b/gi;
  let token: RegExpExecArray | null;
  while ((token = tokenRegex.exec(input)) !== null) {
    tokens.push({
      index: token.index,
      closing: token[1] === '/',
      name: (token[2] ?? '').toLowerCase(),
    });
  }
  if (tokens.length === 0) return input;

  // nextClose[i] = index of the first closing token of the same element after token i
  const nextClose = new Array<number>(tokens.length).fill(-1);
  const pending: Record<string, number> = { script: -1, style: -1 };
  for (let i = tokens.length - 1; i >= 0; i--) {
    const current = tokens[i]!;
    nextClose[i] = pending[current.name] ?? -1;
    if (current.closing) pending[current.name] = i;
  }

  const lastGt = input.lastIndexOf('>');
  let result = '';
  let copied = 0;
  let t = 0;
  while (t < tokens.length) {
    const open = tokens[t]!;
    const c = nextClose[t] ?? -1;
    t++;
    if (open.closing || open.index < copied) continue;
    if (c === -1) continue; // unclosed: leave it to the tag stripper

    const close = tokens[c]!;
    if (close.index > lastGt) continue; // closing tag never ends with '>'
    const closeEnd = input.indexOf('>', close.index);

    result += input.slice(copied, open.index);
    copied = closeEnd + 1;
    t = c + 1;
    while (t < tokens.length && tokens[t]!.index < copied) t++;
  }

  return result + input.slice(copied);
}

/**
 * Remove every `<...>` tag (a `<` followed by at least one character and a `>`),
 * calling `keep` to decide whether a tag survives. Linear in the input length.
 */
function replaceTags(input: string, keep: (tag: string) => boolean): string {
  let result = '';
  let index = 0;
  while (index < input.length) {
    const open = input.indexOf('<', index);
    if (open === -1) break;
    const close = input.indexOf('>', open + 1);
    if (close === -1) break; // no more complete tags anywhere after this point
    if (close === open + 1) {
      // "<>" is not a tag
      result += input.slice(index, close + 1);
      index = close + 1;
      continue;
    }
    result += input.slice(index, open);
    const tag = input.slice(open, close + 1);
    if (keep(tag)) result += tag;
    index = close + 1;
  }
  return result + input.slice(index);
}

/**
 * Remove all HTML tags, plus the content of `<script>` and `<style>` elements.
 * The result is plain text; it is not a sanitizer for HTML output (use escapeHtml).
 * @example stripHtml('<p>Hello <b>World</b></p>') // 'Hello World'
 */
export function stripHtml(input: string): string {
  if (!input) return '';

  return replaceTags(removeRawTextElements(input), () => false)
    // Decode entities
    .replace(/&nbsp;/g, ' ')
    // Clean up whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Remove HTML tags except allowed ones.
 * Allowed tags are kept verbatim, attributes included, so this is not an XSS sanitizer.
 * @example stripTags('<p>Hello <b>World</b></p>', ['p']) // '<p>Hello World</p>'
 */
export function stripTags(input: string, allowed?: string[]): string {
  if (!input) return '';
  if (!allowed || allowed.length === 0) return stripHtml(input);

  const allowedLower = new Set(allowed.map((t) => t.toLowerCase()));
  const tagName = /^<\/?([a-z][a-z0-9]*)\b/i;

  // Only well-formed element tags are touched; other "<...>" text is left as is
  return replaceTags(input, (tag) => {
    const name = tagName.exec(tag);
    if (!name) return true;
    return allowedLower.has((name[1] ?? '').toLowerCase());
  });
}

/**
 * Clean string (normalize whitespace)
 * @example clean('hello   world\n\n\ntest') // 'hello world test'
 */
export function clean(input: string): string {
  if (!input) return '';

  return input
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Unicode normalization (NFC form)
 * @example normalize('café') // 'café' (composed form)
 */
export function normalize(input: string): string {
  if (!input) return '';
  return input.normalize('NFC');
}

/**
 * Convert accented Latin letters, Greek and Cyrillic to ASCII equivalents.
 * Letters without an explicit mapping lose their diacritics (via Unicode NFD);
 * characters from other scripts are left unchanged.
 * @example latinise('Héllo Wörld') // 'Hello World'
 * @example latinise('Cześć') // 'Czesc'
 * @example latinise('Αθήνα') // 'Athina'
 */
export function latinise(input: string): string {
  if (!input) return '';

  let result = '';
  let previousTransliterable = false;
  for (const char of input) {
    const mapped = LATIN_MAP[char];
    if (mapped !== undefined) {
      result += mapped;
      previousTransliterable = true;
      continue;
    }

    if (COMBINING_MARK.test(char)) {
      // Drop a standalone combining mark that decorates a transliterated letter
      if (!previousTransliterable) result += char;
      continue;
    }

    previousTransliterable = TRANSLITERABLE_SCRIPT.test(char);
    if (previousTransliterable) {
      const decomposed = char.normalize('NFD');
      if (decomposed !== char && COMBINING_MARK.test(decomposed)) {
        for (const base of decomposed.replace(COMBINING_MARKS, '')) {
          result += LATIN_MAP[base] ?? base;
        }
        continue;
      }
    }
    result += char;
  }

  return result;
}

/**
 * Transliterate to Latin characters using locale-specific rules
 * @example transliterate('Привет', 'ru') // 'Privet'
 */
export function transliterate(input: string, locale?: string): string {
  if (!input) return '';

  // First try locale-specific transliteration (explicit locale, else the global one)
  locale = resolveLocale(locale);
  if (locale) {
    const localeData = getLocaleData(locale);
    if (localeData.transliterate && Object.keys(localeData.transliterate).length > 0) {
      let result = '';
      for (const char of input) {
        result += localeData.transliterate[char] ?? char;
      }
      return latinise(result); // Apply general latinisation as fallback
    }
  }

  // Fallback to general latinisation
  return latinise(input);
}

// Export plugin
export const sanitizationPlugin = {
  name: 'sanitization',
  version: '1.0.0',
  methods: {
    escape,
    unescape,
    escapeHtml,
    unescapeHtml,
    escapeRegex,
    slugify,
    filename: sanitizeFilename,
    stripHtml,
    stripTags,
    clean,
    normalize,
    latinise,
    transliterate,
  },
};
