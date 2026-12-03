/**
 * Internal utilities for StrKit
 * These functions are not exported publicly
 */

/**
 * Split a string into Unicode code points.
 * Keeps surrogate pairs together, but splits grapheme clusters such as
 * combining marks, ZWJ emoji sequences and flags. Use `splitGraphemes` for
 * user-perceived characters.
 */
export function splitChars(str: string): string[] {
  return [...str];
}

interface GraphemeSegmenter {
  segment(input: string): Iterable<{ segment: string }>;
}

type SegmenterConstructor = new (
  locales?: string,
  options?: { granularity: 'grapheme' }
) => GraphemeSegmenter;

let graphemeSegmenter: GraphemeSegmenter | null | undefined;

function getGraphemeSegmenter(): GraphemeSegmenter | null {
  if (graphemeSegmenter === undefined) {
    const Segmenter =
      typeof Intl === 'object' && Intl !== null
        ? (Intl as unknown as { Segmenter?: SegmenterConstructor }).Segmenter
        : undefined;
    graphemeSegmenter =
      typeof Segmenter === 'function'
        ? new Segmenter(undefined, { granularity: 'grapheme' })
        : null;
  }
  return graphemeSegmenter;
}

/** Forget the cached Intl.Segmenter lookup (tests only) */
export function resetGraphemeSegmenter(): void {
  graphemeSegmenter = undefined;
}

/**
 * Approximate grapheme clustering for runtimes without Intl.Segmenter:
 * joins combining marks, variation selectors, emoji modifiers, ZWJ sequences,
 * tag sequences and regional-indicator pairs onto the preceding code point.
 */
export function splitGraphemesFallback(str: string): string[] {
  const result: string[] = [];
  let joinNext = false;
  let regionalOpen = false;

  for (const cp of str) {
    const code = cp.codePointAt(0) ?? 0;
    const last = result.length - 1;
    if (last >= 0 && (joinNext || isGraphemeExtender(cp, code) || code === 0x200d)) {
      result[last] += cp;
      joinNext = code === 0x200d;
      continue;
    }
    const regional = code >= 0x1f1e6 && code <= 0x1f1ff;
    if (last >= 0 && regionalOpen && regional) {
      result[last] += cp;
      regionalOpen = false;
      continue;
    }
    result.push(cp);
    joinNext = false;
    regionalOpen = regional;
  }

  return result;
}

const COMBINING_MARK = /^\p{M}$/u;

/** Combining marks, ZWNJ, variation selectors, emoji skin-tone modifiers and tag characters */
function isGraphemeExtender(cp: string, code: number): boolean {
  return (
    code === 0x200c ||
    (code >= 0xfe00 && code <= 0xfe0f) ||
    (code >= 0x1f3fb && code <= 0x1f3ff) ||
    (code >= 0xe0020 && code <= 0xe007f) ||
    COMBINING_MARK.test(cp)
  );
}

/**
 * Split a string into grapheme clusters (user-perceived characters).
 * Uses Intl.Segmenter when available, so emoji ZWJ sequences, flags and
 * letters with combining marks stay intact.
 */
export function splitGraphemes(str: string): string[] {
  if (!str) return [];
  const segmenter = getGraphemeSegmenter();
  if (segmenter === null) return splitGraphemesFallback(str);
  const result: string[] = [];
  for (const { segment } of segmenter.segment(str)) {
    result.push(segment);
  }
  return result;
}

/**
 * Reverse a string by grapheme cluster, so emoji sequences, flags and
 * combining marks survive the reversal.
 */
export function reverseString(str: string): string {
  return splitGraphemes(str).reverse().join('');
}

/**
 * Split a string into words, handling various cases:
 * - camelCase
 * - PascalCase
 * - kebab-case
 * - snake_case
 * - dot.case
 * - path/case
 * - Regular spaces
 */
export function splitWords(str: string): string[] {
  if (!str) return [];

  return (
    str
      // Apostrophes join a word ("don't" -> "dont") instead of splitting it
      .replace(/['\u2019]/g, '')
      // Handle camelCase and PascalCase boundaries (any script)
      .replace(/([\p{Ll}\p{N}]\p{M}*)(\p{Lu})/gu, '$1 $2')
      // Handle consecutive uppercase followed by lowercase (e.g., XMLParser -> XML Parser).
      // A single upper-case letter before the boundary is enough, which keeps this linear.
      .replace(/(\p{Lu}\p{M}*)(\p{Lu}\p{M}*\p{Ll})/gu, '$1 $2')
      // Everything that is not a letter, combining mark or digit separates words
      .split(/[^\p{L}\p{M}\p{N}]+/u)
      // Filter out empty strings
      .filter(Boolean)
  );
}

/**
 * Check if a string contains only ASCII characters
 */
export function isAscii(str: string): boolean {
  // eslint-disable-next-line no-control-regex
  return /^[\x00-\x7F]*$/.test(str);
}

/**
 * Normalize whitespace: collapse multiple spaces/tabs/newlines into single spaces
 */
export function normalizeWhitespace(str: string): string {
  return str.replace(/\s+/g, ' ').trim();
}

/**
 * Escape special characters for use in a regular expression
 */
export function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isLowSurrogate(code: number): boolean {
  return code >= 0xdc00 && code <= 0xdfff;
}

/**
 * Get the UTF-8 byte length of a string
 */
export function getByteLength(str: string): number {
  let bytes = 0;
  for (let i = 0; i < str.length; i++) {
    const charCode = str.charCodeAt(i);
    if (charCode < 0x80) {
      bytes += 1;
    } else if (charCode < 0x800) {
      bytes += 2;
    } else if (charCode >= 0xd800 && charCode <= 0xdbff && isLowSurrogate(str.charCodeAt(i + 1))) {
      // Surrogate pair
      bytes += 4;
      i++; // Skip the low surrogate
    } else {
      // BMP character, or a lone surrogate (encoded as U+FFFD, 3 bytes)
      bytes += 3;
    }
  }
  return bytes;
}

/**
 * Capitalize the first character of a string
 */
export function capitalizeFirst(str: string, locale?: string): string {
  if (!str) return '';
  const first = String.fromCodePoint(str.codePointAt(0) ?? 0);
  const rest = str.slice(first.length);
  if (locale) {
    return first.toLocaleUpperCase(locale) + rest;
  }
  return first.toUpperCase() + rest;
}

/**
 * Lowercase the first character of a string
 */
export function lowercaseFirst(str: string, locale?: string): string {
  if (!str) return '';
  const first = String.fromCodePoint(str.codePointAt(0) ?? 0);
  const rest = str.slice(first.length);
  if (locale) {
    return first.toLocaleLowerCase(locale) + rest;
  }
  return first.toLowerCase() + rest;
}

/**
 * Convert a string to lowercase with optional locale support
 */
export function toLower(str: string, locale?: string): string {
  if (!str) return '';
  if (locale) {
    return str.toLocaleLowerCase(locale);
  }
  return str.toLowerCase();
}

/**
 * Convert a string to uppercase with optional locale support
 */
export function toUpper(str: string, locale?: string): string {
  if (!str) return '';
  if (locale) {
    return str.toLocaleUpperCase(locale);
  }
  return str.toUpperCase();
}

/**
 * Check if a character is a letter (Unicode-aware)
 */
export function isLetter(char: string): boolean {
  return /\p{L}/u.test(char);
}

/**
 * Check if a character is uppercase
 */
export function isUpperCase(char: string): boolean {
  return char !== char.toLowerCase() && char === char.toUpperCase();
}

/**
 * Check if a character is lowercase
 */
export function isLowerCase(char: string): boolean {
  return char !== char.toUpperCase() && char === char.toLowerCase();
}

/**
 * Ensure a value is a string
 */
export function ensureString(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value === null || value === undefined) return '';
  // eslint-disable-next-line @typescript-eslint/no-base-to-string -- any value is coerced, as String() does
  return String(value);
}

/**
 * Get a nested property from an object using dot notation
 */
const FORBIDDEN_KEYS = new Set(['__proto__', 'prototype', 'constructor']);

/**
 * Get a nested property from an object using dot notation.
 * Only data reachable from the object itself is returned: prototype-chain
 * internals (`constructor`, `__proto__`, `prototype`, `toString`, ...) and
 * functions resolve to `undefined`.
 */
export function getNestedProperty(obj: Record<string, unknown>, path: string): unknown {
  const keys = path.split('.');
  let current: unknown = obj;

  for (const key of keys) {
    if (current === null || current === undefined) return undefined;
    if (typeof current !== 'object') return undefined;
    if (FORBIDDEN_KEYS.has(key)) return undefined;
    // Inherited members of Object.prototype (toString, valueOf, ...) are not data
    if (!Object.prototype.hasOwnProperty.call(current, key) && key in Object.prototype) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }

  return typeof current === 'function' ? undefined : current;
}

/**
 * Create bigrams (2-character sequences) from a string
 */
export function createBigrams(str: string): Map<string, number> {
  const bigrams = new Map<string, number>();
  const chars = [...str.toLowerCase()];

  for (let i = 0; i < chars.length - 1; i++) {
    const bigram = `${chars[i] ?? ''}${chars[i + 1] ?? ''}`;
    bigrams.set(bigram, (bigrams.get(bigram) ?? 0) + 1);
  }

  return bigrams;
}

/**
 * Create word tokens from a string for similarity comparison
 */
export function tokenize(str: string): string[] {
  return str
    .toLowerCase()
    .split(/\s+/)
    .filter((token) => token.length > 0);
}
