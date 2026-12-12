// TEMPORAIRE (critère 9) : test volontairement faux, pour vérifier qu'un push
// sur main dont un test échoue ne publie pas le site. Annulé par git revert.
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('échec volontaire (critère 9)', () => {
  assert.equal(1 + 1, 3);
});
