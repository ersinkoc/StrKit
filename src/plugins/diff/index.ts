/**
 * Diff Plugin
 * Provides methods for computing differences between strings
 */

import type { DiffResult, DiffOptions } from '../../core/types.js';

/**
 * Character-level diff using Myers algorithm
 * @example diffChars('hello', 'hallo') // [{ type: 'equal', value: 'h' }, { type: 'remove', value: 'e' }, { type: 'add', value: 'a' }, { type: 'equal', value: 'llo' }]
 */
export function diffChars(oldStr: string, newStr: string): DiffResult[] {
  if (oldStr === newStr) {
    return oldStr ? [{ type: 'equal', value: oldStr }] : [];
  }

  if (!oldStr) {
    return newStr ? [{ type: 'add', value: newStr }] : [];
  }

  if (!newStr) {
    return [{ type: 'remove', value: oldStr }];
  }

  return computeDiff([...oldStr], [...newStr]);
}

/**
 * Word-level diff
 * @example diffWords('hello world', 'hello there world') // [{ type: 'equal', value: 'hello ' }, { type: 'add', value: 'there ' }, { type: 'equal', value: 'world' }]
 */
export function diffWords(oldStr: string, newStr: string): DiffResult[] {
  if (oldStr === newStr) {
    return oldStr ? [{ type: 'equal', value: oldStr }] : [];
  }

  // Split into words while preserving whitespace
  const splitIntoWords = (str: string): string[] => {
    const result: string[] = [];
    let current = '';
    let inWord = false;

    for (const char of str) {
      const isSpace = /\s/.test(char);

      if (isSpace) {
        if (inWord) {
          result.push(current);
          current = '';
          inWord = false;
        }
        current += char;
      } else {
        if (!inWord && current) {
          result.push(current);
          current = '';
        }
        current += char;
        inWord = true;
      }
    }

    if (current) {
      result.push(current);
    }

    return result;
  };

  const oldWords = splitIntoWords(oldStr);
  const newWords = splitIntoWords(newStr);

  return computeDiff(oldWords, newWords);
}

/**
 * Line-level diff
 * @example diffLines('line1\nline2', 'line1\nline3') // [{ type: 'equal', value: 'line1\n' }, { type: 'remove', value: 'line2' }, { type: 'add', value: 'line3' }]
 */
export function diffLines(oldStr: string, newStr: string): DiffResult[] {
  if (oldStr === newStr) {
    return oldStr ? [{ type: 'equal', value: oldStr }] : [];
  }

  // Split into lines while preserving newlines
  const splitIntoLines = (str: string): string[] => {
    const lines: string[] = [];
    let current = '';

    for (let i = 0; i < str.length; i++) {
      current += str[i];
      if (str[i] === '\n' || i === str.length - 1) {
        lines.push(current);
        current = '';
      }
    }

    return lines;
  };

  const oldLines = splitIntoLines(oldStr);
  const newLines = splitIntoLines(newStr);

  return computeDiff(oldLines, newLines);
}

/**
 * Generic diff with configurable granularity
 */
export function diff(oldStr: string, newStr: string, options?: DiffOptions): DiffResult[] {
  const granularity = options?.granularity ?? 'char';

  switch (granularity) {
    case 'word':
      return diffWords(oldStr, newStr);
    case 'line':
      return diffLines(oldStr, newStr);
    case 'char':
    default:
      return diffChars(oldStr, newStr);
  }
}

/** Lines of unchanged context around each change in createPatch hunks */
const PATCH_CONTEXT = 3;

const HUNK_HEADER = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/;

interface HunkHeader {
  oldStart: number;
  oldCount: number;
  newStart: number;
  newCount: number;
  rest: string;
}

function parseHunkHeader(line: string): HunkHeader | null {
  // Anchored, so a long line of digits cannot cause quadratic backtracking
  if (!line.startsWith('@@ ')) return null;
  const match = HUNK_HEADER.exec(line);
  if (!match) return null;
  return {
    oldStart: parseInt(match[1] ?? '0', 10),
    oldCount: match[2] !== undefined ? parseInt(match[2], 10) : 1,
    newStart: parseInt(match[3] ?? '0', 10),
    newCount: match[4] !== undefined ? parseInt(match[4], 10) : 1,
    rest: match[5] ?? '',
  };
}

/**
 * Create a unified diff patch (3 lines of context, one hunk per group of changes)
 * @example createPatch('file.txt', 'old content', 'new content')
 */
export function createPatch(
  fileName: string,
  oldStr: string,
  newStr: string,
  _options?: DiffOptions
): string {
  const ops = diffOps(oldStr.split('\n'), newStr.split('\n'));

  // Old/new line counts consumed before each op
  const oldBefore: number[] = [];
  const newBefore: number[] = [];
  const changes: number[] = [];
  let oldLine = 0;
  let newLine = 0;
  ops.forEach((op, index) => {
    oldBefore.push(oldLine);
    newBefore.push(newLine);
    if (op.type !== 'add') oldLine++;
    if (op.type !== 'remove') newLine++;
    if (op.type !== 'equal') changes.push(index);
  });

  if (changes.length === 0) return '';

  // Group changes whose context would overlap into one hunk
  const groups: Array<[number, number]> = [];
  for (const index of changes) {
    const last = groups[groups.length - 1];
    if (last && index - last[1] - 1 <= 2 * PATCH_CONTEXT) {
      last[1] = index;
    } else {
      groups.push([index, index]);
    }
  }

  const lines = [`--- a/${fileName}`, `+++ b/${fileName}`];

  for (const [firstChange, lastChange] of groups) {
    const from = Math.max(0, firstChange - PATCH_CONTEXT);
    const to = Math.min(ops.length - 1, lastChange + PATCH_CONTEXT);
    const body: string[] = [];
    let oldCount = 0;
    let newCount = 0;

    for (let k = from; k <= to; k++) {
      const op = ops[k]!;
      if (op.type === 'equal') {
        body.push(' ' + op.value);
        oldCount++;
        newCount++;
      } else if (op.type === 'remove') {
        body.push('-' + op.value);
        oldCount++;
      } else {
        body.push('+' + op.value);
        newCount++;
      }
    }

    // An empty range starts at the line *before* it, as in GNU diff
    const oldStart = (oldBefore[from] ?? 0) + (oldCount === 0 ? 0 : 1);
    const newStart = (newBefore[from] ?? 0) + (newCount === 0 ? 0 : 1);
    lines.push(`@@ -${oldStart},${oldCount} +${newStart},${newCount} @@`, ...body);
  }

  return lines.join('\n');
}

/**
 * Apply a unified diff patch to a string
 * @example applyPatch(originalText, patchString)
 */
export function applyPatch(input: string, patch: string): string {
  const lines = input.split('\n');
  const patchLines = patch.split('\n');

  let lineIndex = 0;
  let oldRemaining = 0;
  let newRemaining = 0;
  const result: string[] = [];

  for (const patchLine of patchLines) {
    if (oldRemaining > 0 || newRemaining > 0) {
      // Inside a hunk body: every line is context, removal or addition, even
      // when its text starts with "---" or "+++"
      const marker = patchLine.charAt(0);
      if (marker === ' ' || patchLine === '') {
        result.push(lines[lineIndex] ?? patchLine.slice(1));
        lineIndex++;
        oldRemaining--;
        newRemaining--;
        continue;
      }
      if (marker === '-') {
        lineIndex++;
        oldRemaining--;
        continue;
      }
      if (marker === '+') {
        result.push(patchLine.slice(1));
        newRemaining--;
        continue;
      }
      if (marker === '\\') continue; // "\ No newline at end of file"
      // Malformed body: fall through and treat the line as outside the hunk
      oldRemaining = 0;
      newRemaining = 0;
    }

    if (!patchLine) continue;

    const hunk = parseHunkHeader(patchLine);
    if (hunk) {
      // Copy lines before the hunk (an empty old range starts after `oldStart`)
      const target = hunk.oldCount === 0 ? hunk.oldStart : hunk.oldStart - 1;
      while (lineIndex < target && lineIndex < lines.length) {
        result.push(lines[lineIndex]!);
        lineIndex++;
      }
      oldRemaining = hunk.oldCount;
      newRemaining = hunk.newCount;
      continue;
    }

    // Skip file header lines
    if (patchLine.startsWith('---') || patchLine.startsWith('+++')) {
      continue;
    }

    // Lines outside a hunk (patch without @@ headers)
    if (patchLine.startsWith(' ')) {
      result.push(lines[lineIndex] ?? patchLine.slice(1));
      lineIndex++;
    } else if (patchLine.startsWith('-')) {
      lineIndex++;
    } else if (patchLine.startsWith('+')) {
      result.push(patchLine.slice(1));
    }
  }

  // Copy remaining lines
  while (lineIndex < lines.length) {
    result.push(lines[lineIndex]!);
    lineIndex++;
  }

  return result.join('\n');
}

/**
 * Reverse a patch (swap add and remove, file names and hunk ranges)
 */
export function reversePatch(patch: string): string {
  let oldRemaining = 0;
  let newRemaining = 0;

  return patch
    .split('\n')
    .map((line) => {
      if (oldRemaining > 0 || newRemaining > 0) {
        const marker = line.charAt(0);
        if (marker === '-') {
          oldRemaining--;
          return '+' + line.slice(1);
        }
        if (marker === '+') {
          newRemaining--;
          return '-' + line.slice(1);
        }
        if (marker === ' ' || line === '') {
          oldRemaining--;
          newRemaining--;
          return line;
        }
        if (marker === '\\') return line;
        oldRemaining = 0;
        newRemaining = 0;
      }

      const hunk = parseHunkHeader(line);
      if (hunk) {
        oldRemaining = hunk.oldCount;
        newRemaining = hunk.newCount;
        return `@@ -${hunk.newStart},${hunk.newCount} +${hunk.oldStart},${hunk.oldCount} @@${hunk.rest}`;
      }
      if (line.startsWith('---')) {
        return line.replace('--- a/', '--- b/');
      }
      if (line.startsWith('+++')) {
        return line.replace('+++ b/', '+++ a/');
      }
      if (line.startsWith('-')) {
        return '+' + line.slice(1);
      }
      if (line.startsWith('+')) {
        return '-' + line.slice(1);
      }
      return line;
    })
    .join('\n');
}

/**
 * Compute diff results with consecutive tokens of the same type merged
 */
function computeDiff(oldArr: string[], newArr: string[]): DiffResult[] {
  const n = oldArr.length;
  const m = newArr.length;

  if (n === 0 && m === 0) return [];
  if (n === 0) return [{ type: 'add', value: newArr.join('') }];
  if (m === 0) return [{ type: 'remove', value: oldArr.join('') }];

  return mergeDiffResults(diffOps(oldArr, newArr));
}

/**
 * Compute one diff operation per token (LCS-based), without merging
 */
function diffOps(oldArr: string[], newArr: string[]): DiffResult[] {
  const n = oldArr.length;
  const m = newArr.length;

  // Use LCS-based approach for simplicity
  const lcsMatrix: number[][] = Array(n + 1)
    .fill(null)
    .map(() => Array(m + 1).fill(0) as number[]);

  // Build LCS matrix
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (oldArr[i - 1] === newArr[j - 1]) {
        lcsMatrix[i]![j] = (lcsMatrix[i - 1]?.[j - 1] ?? 0) + 1;
      } else {
        lcsMatrix[i]![j] = Math.max(
          lcsMatrix[i - 1]?.[j] ?? 0,
          lcsMatrix[i]?.[j - 1] ?? 0
        );
      }
    }
  }

  // Backtrack to build diff
  const result: DiffResult[] = [];
  let i = n;
  let j = m;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && oldArr[i - 1] === newArr[j - 1]) {
      result.push({ type: 'equal', value: oldArr[i - 1]! });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || (lcsMatrix[i]?.[j - 1] ?? 0) >= (lcsMatrix[i - 1]?.[j] ?? 0))) {
      result.push({ type: 'add', value: newArr[j - 1]! });
      j--;
    } else if (i > 0) {
      result.push({ type: 'remove', value: oldArr[i - 1]! });
      i--;
    }
  }

  return result.reverse();
}

/**
 * Merge consecutive diff results of the same type
 */
function mergeDiffResults(results: DiffResult[]): DiffResult[] {
  if (results.length === 0) return [];

  const merged: DiffResult[] = [];
  let current: DiffResult = { ...results[0]! };

  for (let i = 1; i < results.length; i++) {
    const next = results[i]!;
    if (next.type === current.type) {
      current.value += next.value;
    } else {
      merged.push(current);
      current = { ...next };
    }
  }

  merged.push(current);
  return merged;
}

// Export plugin
export const diffPlugin = {
  name: 'diff',
  version: '1.0.0',
  methods: {
    diff,
    diffChars,
    diffWords,
    diffLines,
    createPatch,
    applyPatch,
    reversePatch,
  },
};
