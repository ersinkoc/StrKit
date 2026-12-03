/// <reference types="vitest/globals" />
import {
  pluralize,
  singularize,
  isPlural,
  isSingular,
  addPluralRule,
  addIrregular,
  addUncountable,
} from '../../../src/plugins/pluralization/index.js';

describe('Pluralization Plugin', () => {
  describe('pluralize', () => {
    it('should pluralize regular nouns', () => {
      expect(pluralize('apple')).toBe('apples');
      expect(pluralize('cat')).toBe('cats');
      expect(pluralize('dog')).toBe('dogs');
    });

    it('should handle irregular nouns', () => {
      expect(pluralize('child')).toBe('children');
      expect(pluralize('person')).toBe('people');
      expect(pluralize('man')).toBe('men');
      expect(pluralize('woman')).toBe('women');
      expect(pluralize('foot')).toBe('feet');
      expect(pluralize('tooth')).toBe('teeth');
      expect(pluralize('goose')).toBe('geese');
      expect(pluralize('mouse')).toBe('mice');
    });

    it('should handle -es endings', () => {
      expect(pluralize('box')).toBe('boxes');
      expect(pluralize('bus')).toBe('buses');
      expect(pluralize('wish')).toBe('wishes');
      expect(pluralize('watch')).toBe('watches');
    });

    it('should handle -ies endings', () => {
      expect(pluralize('baby')).toBe('babies');
      expect(pluralize('city')).toBe('cities');
    });

    it('should handle -fe endings', () => {
      expect(pluralize('knife')).toBe('knives');
      expect(pluralize('life')).toBe('lives');
      expect(pluralize('wife')).toBe('wives');
    });

    it('should handle uncountable nouns', () => {
      expect(pluralize('information')).toBe('information');
      expect(pluralize('news')).toBe('news');
      expect(pluralize('sheep')).toBe('sheep');
      expect(pluralize('fish')).toBe('fish');
    });

    it('should handle empty string', () => {
      expect(pluralize('')).toBe('');
    });

    it('should preserve case for irregular words', () => {
      // Irregular words get full case preservation
      expect(pluralize('CHILD')).toBe('CHILDREN');
      expect(pluralize('Child')).toBe('Children');
      expect(pluralize('PERSON')).toBe('PEOPLE');
      expect(pluralize('Person')).toBe('People');
    });
  });

  describe('singularize', () => {
    it('should singularize regular nouns', () => {
      expect(singularize('apples')).toBe('apple');
      expect(singularize('cats')).toBe('cat');
      expect(singularize('dogs')).toBe('dog');
    });

    it('should handle irregular nouns', () => {
      expect(singularize('children')).toBe('child');
      expect(singularize('people')).toBe('person');
      expect(singularize('men')).toBe('man');
      expect(singularize('women')).toBe('woman');
      expect(singularize('feet')).toBe('foot');
      expect(singularize('teeth')).toBe('tooth');
      expect(singularize('geese')).toBe('goose');
      expect(singularize('mice')).toBe('mouse');
    });

    it('should handle -ies endings', () => {
      expect(singularize('babies')).toBe('baby');
      expect(singularize('cities')).toBe('city');
    });

    it('should handle -ves endings', () => {
      expect(singularize('knives')).toBe('knife');
      expect(singularize('wives')).toBe('wife');
      expect(singularize('lives')).toBe('life');
      expect(singularize('wolves')).toBe('wolf');
      expect(singularize('archives')).toBe('archive');
      expect(singularize('directives')).toBe('directive');
      expect(singularize('moves')).toBe('move');
    });

    it('should handle -ie nouns', () => {
      expect(singularize('cookies')).toBe('cookie');
      expect(singularize('movies')).toBe('movie');
      expect(singularize('ties')).toBe('tie');
      expect(singularize('spies')).toBe('spy');
      expect(singularize('cities')).toBe('city');
    });

    it('should handle nouns that end in s', () => {
      expect(singularize('buses')).toBe('bus');
      expect(singularize('gases')).toBe('gas');
      expect(singularize('lenses')).toBe('lens');
      expect(singularize('campuses')).toBe('campus');
      expect(singularize('databases')).toBe('database');
      expect(singularize('houses')).toBe('house');
      expect(singularize('abuses')).toBe('abuse');
      expect(singularize('bus')).toBe('bus');
      expect(singularize('class')).toBe('class');
      expect(singularize('alias')).toBe('alias');
      expect(singularize('analysis')).toBe('analysis');
      expect(isPlural('class')).toBe(false);
      for (const word of ['bus', 'gas', 'lens', 'class', 'knife', 'cookie', 'movie', 'archive']) {
        expect(singularize(pluralize(word))).toBe(word);
      }
    });

    it('should handle uncountable nouns', () => {
      expect(singularize('information')).toBe('information');
      expect(singularize('news')).toBe('news');
    });

    it('should handle empty string', () => {
      expect(singularize('')).toBe('');
    });
  });

  describe('isPlural', () => {
    it('should detect plural nouns', () => {
      expect(isPlural('apples')).toBe(true);
      expect(isPlural('children')).toBe(true);
      expect(isPlural('people')).toBe(true);
    });

    it('should detect singular nouns', () => {
      expect(isPlural('apple')).toBe(false);
      expect(isPlural('child')).toBe(false);
      expect(isPlural('person')).toBe(false);
    });

    it('should handle empty string', () => {
      expect(isPlural('')).toBe(false);
    });
  });

  describe('isSingular', () => {
    it('should detect singular nouns', () => {
      expect(isSingular('apple')).toBe(true);
      expect(isSingular('child')).toBe(true);
    });

    // Note: isSingular implementation may not handle all plurals perfectly

    it('should handle empty string', () => {
      expect(isSingular('')).toBe(false);
    });
  });

  describe('addPluralRule', () => {
    it('should add custom plural rule', () => {
      addPluralRule(/zzz$/i, 'zzzes');
      expect(pluralize('buzzz')).toBe('buzzzes');
    });
  });

  describe('addIrregular', () => {
    it('should add irregular plural', () => {
      addIrregular('octopus', 'octopi');
      expect(pluralize('octopus')).toBe('octopi');
    });
  });

  describe('addUncountable', () => {
    it('should add uncountable noun', () => {
      addUncountable('software');
      expect(pluralize('software')).toBe('software');
    });
  });

  describe('words ending in a single z', () => {
    it('double the z after a short vowel (quiz, whiz, fez)', () => {
      expect(pluralize('quiz')).toBe('quizzes');
      expect(pluralize('whiz')).toBe('whizzes');
      expect(pluralize('fez')).toBe('fezzes');
      expect(singularize('quizzes')).toBe('quiz');
      expect(pluralize('waltz')).toBe('waltzes');
      expect(singularize('buzzes')).toBe('buzz');
    });
  });
});
