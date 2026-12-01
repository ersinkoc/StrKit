/// <reference types="vitest/globals" />
// Deliberately does not load src/locales: this file checks the built-in fallback
// locale that is used before any locale pack has been registered.
import { ordinalize } from '../../../src/plugins/formatting/index.js';
import { getLocaleData } from '../../../src/core/locale.js';

describe('built-in default locale', () => {
  it('is used for unknown locales when no locale pack is loaded', () => {
    expect(getLocaleData('xx').code).toBe('en');
  });

  it('applies the English ordinal rules', () => {
    expect(ordinalize(1, 'xx')).toBe('1st');
    expect(ordinalize(21, 'xx')).toBe('21st');
    expect(ordinalize(32, 'xx')).toBe('32nd');
    expect(ordinalize(43, 'xx')).toBe('43rd');
    expect(ordinalize(11, 'xx')).toBe('11th');
    expect(ordinalize(12, 'xx')).toBe('12th');
    expect(ordinalize(113, 'xx')).toBe('113th');
    expect(ordinalize(104, 'xx')).toBe('104th');
  });
});
