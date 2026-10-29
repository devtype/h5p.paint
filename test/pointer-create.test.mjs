import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  shouldBeginShape,
  shouldInsertText
} from '../src/scripts/canvas/pointer-create.js';

test('shouldBeginShape creates on empty canvas for form tools', () => {
  assert.equal(shouldBeginShape('line', null), true);
  assert.equal(shouldBeginShape('rect', undefined), true);
  assert.equal(shouldBeginShape('ellipse', null), true);
});

test('shouldBeginShape does not create when a Fabric target is hit', () => {
  const target = { type: 'rect' };
  assert.equal(shouldBeginShape('line', target), false);
  assert.equal(shouldBeginShape('rect', target), false);
  assert.equal(shouldBeginShape('ellipse', target), false);
});

test('shouldBeginShape does not create for non-form tools', () => {
  assert.equal(shouldBeginShape('pencil', null), false);
  assert.equal(shouldBeginShape('brush', null), false);
  assert.equal(shouldBeginShape('eraser', null), false);
  assert.equal(shouldBeginShape('text', null), false);
});

test('shouldInsertText inserts only on empty canvas', () => {
  assert.equal(shouldInsertText(null), true);
  assert.equal(shouldInsertText(undefined), true);
  assert.equal(shouldInsertText({ type: 'i-text' }), false);
});
