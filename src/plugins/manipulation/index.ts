/**
 * Manipulation Plugin
 * Provides methods for string manipulation operations
 */

import { splitChars, splitGraphemes, reverseString, normalizeWhitespace } from '../../core/utils.js';
import type { TruncateOptions } from '../../core/types.js';

/**
 * Strip code points contained in `chars` from the start and/or end of `input`.
 * Every code point of `chars` is treated literally (no ranges, no regex), and the
 * scan is linear in the input length.
 */
function trimCodePoints(input: string, chars: string, fromStart: boolean, fromEnd: boolean): string {
  const set = new Set(splitChars(chars));
  const points = splitChars(input);
  let startIndex = 0;
  let endIndex = points.length;

  if (fromStart) {
    while (startIndex < endIndex && set.has(points[startIndex] ?? '')) startIndex++;
  }
  if (fromEnd) {
    while (endIndex > startIndex && set.has(points[endIndex - 1] ?? '')) endIndex--;
  }

  return points.slice(startIndex, endIndex).join('');
}

/**
 * Trim whitespace or specified characters from both ends
 * @example trim('  hello  ') // 'hello'
 * @example trim('##hello##', '#') // 'hello'
 */
export function trim(input: string, chars?: string): string {
  if (!input) return '';

  if (!chars) {
    return input.trim();
  }

  return trimCodePoints(input, chars, true, true);
}

/**
 * Trim whitespace or specified characters from start
 * @example trimStart('  hello') // 'hello'
 */
export function trimStart(input: string, chars?: string): string {
  if (!input) return '';

  if (!chars) {
    return input.trimStart();
  }

  return trimCodePoints(input, chars, true, false);
}

/**
 * Trim whitespace or specified characters from end
 * @example trimEnd('hello  ') // 'hello'
 */
export function trimEnd(input: string, chars?: string): string {
  if (!input) return '';

  if (!chars) {
    return input.trimEnd();
  }

  return trimCodePoints(input, chars, false, true);
}

/**
 * Build `count` grapheme clusters of padding from the fill string
 * (multi-character fills are repeated and cut to fit, like String#padStart).
 */
function buildPadding(fill: string, count: number): string {
  if (count <= 0) return '';
  const fillChars = splitGraphemes(fill);
  if (fillChars.length === 0) return '';
  let result = '';
  for (let i = 0; i < count; i++) {
    result += fillChars[i % fillChars.length] ?? '';
  }
  return result;
}

/**
 * Pad string on both sides to reach target length.
 * Lengths are measured in grapheme clusters (user-perceived characters).
 * @example pad('hello', 11, '-') // '---hello---'
 */
export function pad(input: string, length: number, char: string = ' '): string {
  if (!input) input = '';
  const current = splitGraphemes(input).length;
  if (current >= length) return input;

  const totalPadding = length - current;
  const leftPadding = Math.floor(totalPadding / 2);
  const rightPadding = totalPadding - leftPadding;

  return buildPadding(char, leftPadding) + input + buildPadding(char, rightPadding);
}

/**
 * Pad string on start to reach target length (measured in grapheme clusters)
 * @example padStart('5', 3, '0') // '005'
 */
export function padStart(input: string, length: number, char: string = ' '): string {
  if (!input) input = '';
  const current = splitGraphemes(input).length;
  if (current >= length) return input;

  return buildPadding(char, length - current) + input;
}

/**
 * Pad string on end to reach target length (measured in grapheme clusters)
 * @example padEnd('5', 3, '0') // '500'
 */
export function padEnd(input: string, length: number, char: string = ' '): string {
  if (!input) input = '';
  const current = splitGraphemes(input).length;
  if (current >= length) return input;

  return input + buildPadding(char, length - current);
}

/**
 * Repeat string n times
 * @example repeat('ab', 3) // 'ababab'
 */
export function repeat(input: string, count: number): string {
  if (!input || count <= 0) return '';
  return input.repeat(count);
}

/**
 * Reverse string by grapheme cluster (emoji sequences, flags and combining
 * marks stay intact)
 * @example reverse('hello') // 'olleh'
 */
export function reverse(input: string): string {
  if (!input) return '';
  return reverseString(input);
}

/**
 * Truncate string with ellipsis.
 * `length` is the maximum result length in grapheme clusters, ellipsis included,
 * so emoji sequences and surrogate pairs are never cut in half.
 * @example truncate('hello world', 8) // 'hello...'
 * @example truncate('hello world', 8, { position: 'middle' }) // 'hel...ld'
 */
export function truncate(
  input: string,
  length: number,
  options?: TruncateOptions
): string {
  if (!input) return '';

  const chars = splitGraphemes(input);
  if (chars.length <= length) return input;

  const ellipsis = options?.ellipsis ?? '...';
  const ellipsisChars = splitGraphemes(ellipsis);
  const position = options?.position ?? 'end';

  if (length <= ellipsisChars.length) {
    return ellipsisChars.slice(0, Math.max(0, length)).join('');
  }

  const availableLength = length - ellipsisChars.length;

  switch (position) {
    case 'start':
      return ellipsis + chars.slice(chars.length - availableLength).join('');

    case 'middle': {
      const leftLength = Math.ceil(availableLength / 2);
      const rightLength = Math.floor(availableLength / 2);
      return (
        chars.slice(0, leftLength).join('') +
        ellipsis +
        chars.slice(chars.length - rightLength).join('')
      );
    }

    case 'end':
    default:
      return chars.slice(0, availableLength).join('') + ellipsis;
  }
}

/**
 * Wrap string with characters
 * @example wrap('hello', '"') // '"hello"'
 * @example wrap('hello', '[', ']') // '[hello]'
 */
export function wrap(input: string, wrapper: string, end?: string): string {
  if (!input) input = '';
  return wrapper + input + (end ?? wrapper);
}

/**
 * Remove wrapping characters
 * @example unwrap('"hello"', '"') // 'hello'
 * @example unwrap('[hello]', '[', ']') // 'hello'
 */
export function unwrap(input: string, wrapper: string, end?: string): string {
  if (!input) return '';

  const endWrapper = end ?? wrapper;

  if (input.startsWith(wrapper) && input.endsWith(endWrapper)) {
    return input.slice(wrapper.length, -endWrapper.length || undefined);
  }

  return input;
}

/**
 * Splice string (like Array.splice)
 * @example splice('hello', 2, 2, 'XY') // 'heXYo'
 */
export function splice(
  input: string,
  start: number,
  deleteCount: number,
  insert: string = ''
): string {
  if (!input) return insert;

  const chars = splitChars(input);
  chars.splice(start, deleteCount, ...splitChars(insert));
  return chars.join('');
}

/**
 * Position argument as a code point index: NaN is 0, fractions are truncated and
 * the result is clamped to [0, length] (negative positions mean the start).
 */
function clampPosition(position: number, length: number): number {
  const integer = Number.isNaN(position) ? 0 : Math.trunc(position);
  return Math.min(Math.max(integer, 0), length);
}

/**
 * Insert string at position (a code point index, like `splice`)
 * @example insert('hello', 2, 'XY') // 'heXYllo'
 */
export function insert(input: string, index: number, str: string): string {
  if (!input) return str;

  const chars = splitChars(input);
  const at = clampPosition(index, chars.length);
  return chars.slice(0, at).join('') + str + chars.slice(at).join('');
}

/**
 * Remove `count` code points starting at `start` (like `splice`); a NaN,
 * zero or negative count removes nothing
 * @example remove('hello', 1, 3) // 'ho'
 */
export function remove(input: string, start: number, count: number): string {
  if (!input) return '';
  if (!(count > 0)) return input;

  const chars = splitChars(input);
  const from = clampPosition(start, chars.length);
  return chars.slice(0, from).join('') + chars.slice(from + Math.trunc(count)).join('');
}

/**
 * Replace first occurrence
 * @example replace('hello', 'l', 'L') // 'heLlo'
 */
export function replace(
  input: string,
  search: string | RegExp,
  replacement: string
): string {
  if (!input) return '';
  return input.replace(search, replacement);
}

/**
 * Replace all occurrences
 * @example replaceAll('hello', 'l', 'L') // 'heLLo'
 */
export function replaceAll(
  input: string,
  search: string | RegExp,
  replacement: string
): string {
  if (!input) return '';

  if (typeof search === 'string') {
    // An empty search matches between characters; split by code point so a
    // surrogate pair is never cut in half
    return (search === '' ? splitChars(input) : input.split(search)).join(replacement);
  }

  // Ensure regex has global flag
  const flags = search.flags.includes('g') ? search.flags : search.flags + 'g';
  const globalRegex = new RegExp(search.source, flags);
  return input.replace(globalRegex, replacement);
}

/**
 * Get string between delimiters
 * @example between('<tag>', '<', '>') // 'tag'
 */
export function between(input: string, start: string, end: string): string {
  if (!input) return '';

  const startIndex = input.indexOf(start);
  if (startIndex === -1) return '';

  const searchStart = startIndex + start.length;
  const endIndex = input.indexOf(end, searchStart);
  if (endIndex === -1) return '';

  return input.slice(searchStart, endIndex);
}

/**
 * Get string before first occurrence
 * @example before('hello@world', '@') // 'hello'
 */
export function before(input: string, search: string): string {
  if (!input) return '';

  const index = input.indexOf(search);
  if (index === -1) return input;

  return input.slice(0, index);
}

/**
 * Get string after first occurrence
 * @example after('hello@world', '@') // 'world'
 */
export function after(input: string, search: string): string {
  if (!input) return '';

  const index = input.indexOf(search);
  if (index === -1) return '';

  return input.slice(index + search.length);
}

/**
 * Get string before last occurrence
 * @example beforeLast('hello@world@test', '@') // 'hello@world'
 */
export function beforeLast(input: string, search: string): string {
  if (!input) return '';

  const index = input.lastIndexOf(search);
  if (index === -1) return input;

  return input.slice(0, index);
}

/**
 * Get string after last occurrence
 * @example afterLast('hello@world@test', '@') // 'test'
 */
export function afterLast(input: string, search: string): string {
  if (!input) return '';

  const index = input.lastIndexOf(search);
  if (index === -1) return '';

  return input.slice(index + search.length);
}

/**
 * Append strings
 * @example append('hello', ' ', 'world') // 'hello world'
 */
export function append(input: string, ...strings: string[]): string {
  return (input ?? '') + strings.join('');
}

/**
 * Prepend strings
 * @example prepend('world', 'hello', ' ') // 'hello world'
 */
export function prepend(input: string, ...strings: string[]): string {
  return strings.join('') + (input ?? '');
}

/**
 * Surround string with another string
 * @example surround('hello', '***') // '***hello***'
 */
export function surround(input: string, wrapper: string): string {
  return wrapper + (input ?? '') + wrapper;
}

/**
 * Collapse multiple whitespace into single spaces
 * @example collapseWhitespace('hello   world\n\ntest') // 'hello world test'
 */
export function collapseWhitespace(input: string): string {
  if (!input) return '';
  return normalizeWhitespace(input);
}

/**
 * Split string into lines
 * @example lines('a\nb\nc') // ['a', 'b', 'c']
 */
export function lines(input: string): string[] {
  if (!input) return [];
  return input.split(/\r?\n/);
}

/**
 * Split string into words
 * @example words('hello world') // ['hello', 'world']
 */
export function words(input: string): string[] {
  if (!input) return [];
  return input.split(/\s+/).filter(Boolean);
}

/**
 * Split string into grapheme clusters (user-perceived characters)
 * @example chars('hello') // ['h', 'e', 'l', 'l', 'o']
 * @example chars('👨‍👩‍👧🇹🇷') // ['👨‍👩‍👧', '🇹🇷']
 */
export function chars(input: string): string[] {
  if (!input) return [];
  return splitGraphemes(input);
}

// Export plugin
export const manipulationPlugin = {
  name: 'manipulation',
  version: '1.0.0',
  methods: {
    trim,
    trimStart,
    trimEnd,
    pad,
    padStart,
    padEnd,
    repeat,
    reverse,
    truncate,
    wrap,
    unwrap,
    splice,
    insert,
    remove,
    replace,
    replaceAll,
    between,
    before,
    after,
    beforeLast,
    afterLast,
    append,
    prepend,
    surround,
    collapseWhitespace,
    lines,
    words,
    chars,
  },
};
