// Runs against the installed npm archive (see scripts/check-package.mjs).
const assert = require('node:assert/strict');
const { str, S, setLocale, levenshtein, createPatch, applyPatch } = require('@oxog/strkit');
require('@oxog/strkit/extend');

assert.equal(str.case.kebab('helloWorld'), 'hello-world');
assert.equal(S('hello').upper().value, 'HELLO');
assert.equal(levenshtein('a', '😀'), 1);
assert.equal(applyPatch('c\na\nb', createPatch('f', 'c\na\nb', 'b\nd')), 'b\nd');
assert.equal('Hello World'.slugify(), 'hello-world');

setLocale('tr');
assert.equal('izmir'.capitalize(), 'İzmir');
setLocale('en');

assert.equal(require('@oxog/strkit/package.json').name, '@oxog/strkit');
console.log('CJS smoke ok');
