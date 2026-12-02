// Runs against the installed npm archive (see scripts/check-package.mjs).
import assert from 'node:assert/strict';
import {
  S,
  str,
  setLocale,
  registerPlugin,
  reverse,
  truncate,
  slugify,
  template,
  unescapeHtml,
} from '@oxog/strkit';
import '@oxog/strkit/extend';
import manifest from '@oxog/strkit/package.json' with { type: 'json' };

assert.equal(str.case.camel('hello world'), 'helloWorld');
assert.equal(S('  Hello World  ').trim().camelCase().truncate(8).value, 'hello...');
assert.equal(reverse('🇹🇷🇺🇸'), '🇺🇸🇹🇷');
assert.equal(truncate('😀😀😀😀😀', 4), '😀...');
assert.equal(slugify('Привет мир'), 'privet-mir');
assert.equal(template('{{constructor}}', {}), '');
assert.equal(unescapeHtml('&amp;lt;'), '&lt;');
assert.equal('hello world'.camelCase(), 'helloWorld');

// The extend entry and the main entry share one locale registry (shared chunk)
setLocale('tr');
assert.equal('istanbul'.capitalize(), 'İstanbul');
assert.equal(str.case.upper('istanbul'), 'İSTANBUL');
setLocale('en');

registerPlugin({ name: 'smoke', version: '1.0.0', methods: { twice: (s) => s + s } });
assert.equal(str.smoke.twice('ab'), 'abab');

const keys = [];
for (const key in Object('ab')) keys.push(key);
assert.deepEqual(keys, ['0', '1']);

assert.match(manifest.version, /^\d+\.\d+\.\d+/);
console.log('ESM smoke ok');
