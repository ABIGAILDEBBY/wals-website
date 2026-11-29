import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { SITE, read, walk, rel } from './helpers.mjs';

for (const file of walk(SITE).filter((f) => f.endsWith('.js'))) {
  test(`${rel(file)}: JavaScript is valid`, () => {
    assert.doesNotThrow(() => new vm.Script(read(file), { filename: file }));
  });
}
