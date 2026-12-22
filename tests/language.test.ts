import assert from 'node:assert/strict';
import test from 'node:test';
import {
  detectLocale,
  direction,
  supported,
  parseAcceptLanguage,
  resolvePreference,
  resolveLanguage,
} from '../i18n/config';
import { translator, messages } from '../i18n/translate';

test('device languages preserve order and handle regional variants', () => {
  assert.equal(detectLocale(['it', ' FR-CA ', 'de']), 'fr');
  assert.equal(detectLocale([]), 'en');
  assert.equal(detectLocale(['pt-BR']), 'en');
});

test('server negotiation respects quality and skips unacceptable languages', () => {
  const languages = parseAcceptLanguage('de;q=0,da;q=0.4,sv-SE;q=0.9,fr;q=bogus,en;q=2');

  assert.deepEqual(languages, ['sv-SE', 'da']);
  assert.equal(resolveLanguage('auto', languages), 'sv');
});

test('a valid cookie survives absent or conflicting local storage, including explicit English', () => {
  assert.equal(resolvePreference('fr', null), 'fr');
  assert.equal(resolveLanguage(resolvePreference('en', 'de'), ['es']), 'en');
});

test('restore legacy storage or return to automatic mode', () => {
  assert.equal(resolvePreference(undefined, 'es'), 'es');
  assert.equal(resolvePreference('invalid', 'da'), 'da');
  assert.equal(resolvePreference(null, 'invalid'), 'auto');
  assert.equal(resolvePreference('auto', 'de'), 'auto');
  assert.equal(resolvePreference(null, null), 'auto');
});

test('missing messages fall back to English and interpolation preserves literal values', () => {
  const { projects } = messages.fr;
  const original = projects.image;

  try {
    Reflect.deleteProperty(projects, 'image');
    assert.equal(
      translator('fr')('projects.image', { name: '$&' }),
      '$& — illustrative product preview',
    );
  } finally {
    projects.image = original;
  }
});

test('Arabic regional preferences use RTL and switching back restores LTR', () => {
  const locale = resolveLanguage('auto', parseAcceptLanguage('ar-EG,en;q=0.8'));
  assert.equal(locale, 'ar');
  assert.equal(direction(locale), 'rtl');
  for (const language of supported.filter((code) => code !== 'ar')) {
    assert.equal(direction(resolveLanguage(language, ['ar'])), 'ltr');
  }
});
