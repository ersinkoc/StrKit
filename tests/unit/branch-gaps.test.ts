/// <reference types="vitest/globals" />
import '../../src/locales/index.js';
import {
  camelCase,
  kebabCase,
  snakeCase,
  pascalCase,
  titleCase,
  constantCase,
  dotCase,
  pathCase,
  headerCase,
} from '../../src/plugins/case/index.js';
import { ordinalize, sprintf } from '../../src/plugins/formatting/index.js';
import { pluralize, addPluralRule } from '../../src/plugins/pluralization/index.js';
import {
  levenshteinRatio,
  dice,
  jaroWinkler,
  cosine,
  bestMatch,
  findSimilar,
} from '../../src/plugins/similarity/index.js';
import {
  isEmail,
  isIpv4,
  isCreditCard,
  isLowerCase,
  contains,
  startsWith,
  endsWith,
} from '../../src/plugins/validation/index.js';
import { diffChars, diffWords, diffLines } from '../../src/plugins/diff/index.js';
import { slugify, stripHtml } from '../../src/plugins/sanitization/index.js';
import { pad, padStart, padEnd } from '../../src/plugins/manipulation/index.js';

/**
 * Branches that v8's AST-aware coverage (vitest 4) reports separately from the line
 * they sit on: early returns, guard clauses and locale-specific paths.
 */
describe('branch gaps', () => {
  describe('case conversion', () => {
    const converters = {
      camelCase,
      kebabCase,
      snakeCase,
      pascalCase,
      titleCase,
      constantCase,
      dotCase,
      pathCase,
      headerCase,
    };

    it.each(Object.entries(converters))(
      '%s returns "" for input without words',
      (_name, convert) => {
        expect(convert('--- !!! ___')).toBe('');
      }
    );

    it('uses locale-aware casing when a locale is given', () => {
      expect(camelCase('IŞIK ılık', { locale: 'tr' })).toBe('ışıkIlık');
      expect(kebabCase('Iİ Ii', { locale: 'tr' })).toBe('ıi-ıi');
      expect(snakeCase('Iİ Ii', { locale: 'tr' })).toBe('ıi_ıi');
      expect(constantCase('ii ıı', { locale: 'tr' })).toBe('İİ_II');
      expect(dotCase('Iİ Ii', { locale: 'tr' })).toBe('ıi.ıi');
      expect(pathCase('Iİ Ii', { locale: 'tr' })).toBe('ıi/ıi');
    });
  });

  describe('ordinalize', () => {
    it('falls back to the English rules for an unknown locale', () => {
      expect(ordinalize(21, 'xx')).toBe('21st');
      expect(ordinalize(32, 'xx')).toBe('32nd');
      expect(ordinalize(43, 'xx')).toBe('43rd');
      expect(ordinalize(11, 'xx')).toBe('11th');
      expect(ordinalize(12, 'xx')).toBe('12th');
      expect(ordinalize(13, 'xx')).toBe('13th');
      expect(ordinalize(1, 'xx')).toBe('1st');
    });
  });

  describe('sprintf', () => {
    it('leaves unknown conversions as their argument and handles missing ones', () => {
      expect(sprintf('%d|%+d|% d', 'x', 5, 5)).toBe('0|+5| 5');
    });
  });

  describe('pluralize with showCount and no count', () => {
    it('omits the count instead of printing "undefined"', () => {
      expect(pluralize('sheep', undefined, true)).toBe('sheep');
      expect(pluralize('child', undefined, true)).toBe('children');
      expect(pluralize('box', undefined, true)).toBe('boxes');
      expect(pluralize('sheep', 3, true)).toBe('3 sheep');
      expect(pluralize('child', 2, true)).toBe('2 children');
    });

    it('applies custom rules with a count', () => {
      addPluralRule(/^branchgapz$/i, 'branchgapzen');
      expect(pluralize('branchgapz', 2, true)).toBe('2 branchgapzen');
      expect(pluralize('branchgapz', undefined, true)).toBe('branchgapzen');
    });
  });

  describe('similarity edge cases', () => {
    it('handles empty and disjoint inputs', () => {
      expect(levenshteinRatio('', 'abc')).toBe(0);
      expect(dice('a', 'b')).toBe(0);
      // Two UTF-16 units but a single code point: no bigrams at all
      expect(dice('😀', '😁')).toBe(0);
      expect(jaroWinkler('abc', 'xyz')).toBe(0);
      expect(jaroWinkler('abcd', 'abdc')).toBeGreaterThan(0.9);
      expect(cosine('', '')).toBe(1);
      expect(cosine('!!!', '???')).toBe(0);
    });

    it('bestMatch/findSimilar respect thresholds and empty candidate lists', () => {
      expect(bestMatch('apple', [])).toBeNull();
      // Holes in a (sparse or loosely typed) candidate list are skipped
      const holes = [undefined, 'apply'] as unknown as string[];
      expect(bestMatch('apple', holes)?.index).toBe(1);
      expect(bestMatch('apple', [undefined] as unknown as string[])).toBeNull();
      expect(findSimilar('apple', holes).map((r) => r.index)).toEqual([1]);
      expect(bestMatch('apple', ['zzzzz'], { threshold: 0.9 })).toBeNull();
      expect(findSimilar('apple', [])).toEqual([]);
      expect(findSimilar('apple', ['apple', 'zzzzz']).map((r) => r.match)).toEqual([
        'apple',
        'zzzzz',
      ]);
    });
  });

  describe('validation edge cases', () => {
    it('isEmail enforces local and domain length limits', () => {
      expect(isEmail(`${'a'.repeat(65)}@example.com`)).toBe(false);
      expect(isEmail(`a@${`${'b'.repeat(60)}.`.repeat(5)}com`)).toBe(false);
    });

    it('isIpv4 rejects non-numeric parts', () => {
      expect(isIpv4('1.2.3.x')).toBe(false);
      expect(isIpv4('1.2.3.+4')).toBe(false);
    });

    it('isCreditCard applies the Luhn doubling rule', () => {
      expect(isCreditCard('4111111111111111')).toBe(true);
      expect(isCreditCard('4111111111111112')).toBe(false);
      expect(isCreditCard('5555555555554444')).toBe(true);
      expect(isCreditCard('5555555555554445')).toBe(false);
    });

    it('guards empty inputs', () => {
      expect(isLowerCase('123')).toBe(false);
      expect(contains('', 'a')).toBe(false);
      expect(contains('abc', '')).toBe(false);
      expect(startsWith('', 'a')).toBe(false);
      expect(endsWith('', 'a')).toBe(false);
    });
  });

  describe('diff edge cases', () => {
    it('handles empty sides', () => {
      expect(diffWords('', '')).toEqual([]);
      expect(diffWords('', 'a b')).toEqual([{ type: 'add', value: 'a b' }]);
      expect(diffWords('a b', '')).toEqual([{ type: 'remove', value: 'a b' }]);
      expect(diffLines('', 'x\n')).toEqual([{ type: 'add', value: 'x\n' }]);
      expect(diffChars('ab', '')).toEqual([{ type: 'remove', value: 'ab' }]);
    });
  });

  describe('sanitization edge cases', () => {
    it('slugify trims separators at both ends', () => {
      expect(slugify('  --Hello World--  ')).toBe('hello-world');
      expect(slugify('__a__', { separator: '__' })).toBe('a');
    });

    it('stripHtml skips script tags nested inside a removed element', () => {
      expect(stripHtml('a<script>x<script>y</script>b')).toBe('ab');
      // A second closing token before the first '>' belongs to the removed element
      expect(stripHtml('a<script>x</script</script>b')).toBe('ab');
    });
  });

  describe('padding', () => {
    it('adds nothing when the string is already long enough on one side', () => {
      expect(pad('abc', 4, '*')).toBe('abc*');
      expect(padStart('abc', 2, '*')).toBe('abc');
      expect(padEnd('abc', 3, '*')).toBe('abc');
    });
  });
});
