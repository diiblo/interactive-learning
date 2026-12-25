import test from 'node:test';
import assert from 'node:assert/strict';
import { completionRate } from './completion.mjs';
test('liste vide => 0', () => assert.equal(completionRate([]), 0));
test('progression partielle => 50', () => assert.equal(completionRate([{done:false},{done:true}]), 50));
test('toutes terminées => 100', () => assert.equal(completionRate([{done:true},{done:true}]), 100));
test('sans mutation', () => {
  const task=Object.freeze({done:false});
  assert.equal(completionRate(Object.freeze([task])),0);
});
