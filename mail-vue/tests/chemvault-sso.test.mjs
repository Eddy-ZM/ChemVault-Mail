import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chemVaultProductFromReturnTo, chemVaultSsoSourceFromSearch } from '../src/utils/chemvault-sso.js';

for (const [target, product] of [
  ['https://app.chemvault.science/documents', null],
  ['https://extract.chemvault.science/', null],
  ['https://chemvault-app.pages.dev/', null],
  ['https://preview.chemvault-app.pages.dev/', null],
  ['https://file.chemvault.science/', 'files'],
  ['https://preview.chemvault-files.pages.dev/', 'files'],
  ['https://docs.chemvault.science/', 'docs'],
  ['https://user.chemvault.science/', 'user']
]) {
  test('Mail sign-in product for ' + target, () => {
    const search = '?sso=chemvault-user&return_to=' + encodeURIComponent(target);
    assert.equal(chemVaultProductFromReturnTo(target)?.key ?? null, product);
    assert.equal(chemVaultSsoSourceFromSearch(search)?.key ?? null, product);
  });
}
