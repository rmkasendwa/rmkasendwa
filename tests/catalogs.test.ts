import assert from 'node:assert/strict';
import test from 'node:test';
import { supported } from '../i18n/config';
import { messages } from '../i18n/translate';

function placeholders(text: string) {
  return text.match(/\{\w+\}/g)?.sort() ?? [];
}

for (const locale of supported) {
  test(`${locale} matches the English schema and interpolation fields`, () => {
    const actual: Record<string, Record<string, string>> = messages[locale];

    assert.deepEqual(Object.keys(actual).sort(), Object.keys(messages.en).sort());

    for (const [domain, source] of Object.entries(messages.en)) {
      const translated = actual[domain];

      assert.deepEqual(Object.keys(translated).sort(), Object.keys(source).sort(), domain);

      for (const [key, value] of Object.entries(source)) {
        const label = locale + '.' + domain + '.' + key;

        assert.ok(translated[key].trim(), label);
        assert.deepEqual(placeholders(translated[key]), placeholders(value), label);
      }
    }
  });
}
