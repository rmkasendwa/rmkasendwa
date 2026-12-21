import fs from 'node:fs/promises';
import path from 'node:path';

const input = process.argv[2];

if (!input) throw new Error('Usage: node scripts/vendor-planet.mjs <reference.har>');

const har = JSON.parse(await fs.readFile(input, 'utf8'));

const names = [
  'scene.gltf',
  'scene.bin',
  'textures/Clouds_baseColor.webp',
  'textures/Planet_baseColor.webp',
];

const assets = new Map();

for (const name of names) {
  const entry = har.log.entries.find(
    (e) => new URL(e.request.url).pathname === '/planet/' + name && e.response.content.text,
  );
  if (!entry) throw new Error('Missing asset: ' + name);

  const c = entry.response.content;

  assets.set(name, Buffer.from(c.text, c.encoding === 'base64' ? 'base64' : 'utf8'));
}

const model = JSON.parse(assets.get('scene.gltf').toString());

if (!model.asset.extras.license.startsWith('CC-BY-4.0')) throw new Error('Unexpected license');

for (const [name, bytes] of assets) {
  const target = path.join('public', 'planet', name);

  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, bytes);
}

await fs.writeFile(
  'public/planet/LICENSE.txt',
  'Stylized planet by cmzw\nhttps://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70\nCC BY 4.0 https://creativecommons.org/licenses/by/4.0/\n',
);

console.log('Imported all four planet assets into public/planet.');
