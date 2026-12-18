const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname,'..');
const catalog = vm.runInNewContext(fs.readFileSync(path.join(root,'catalog.js'),'utf8') + '\ngalleryCatalog');
const id = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const validPath = /^[a-zA-Z0-9 ._-]+(?:\/[a-zA-Z0-9 ._-]+)*$/;
function exists(rel) {
  assert.match(rel, validPath);
  assert.ok(!rel.split('/').some(segment => segment === '.' || segment === '..'));
  assert.ok(fs.statSync(path.join(root,rel)).isFile(), rel);
}
test('model and scene IDs are unique URL-safe values', () => {
  for (const list of [catalog.models,catalog.scenes]) {
    const ids = new Set();
    for (const record of list) {
      assert.match(record.id,id);
      assert.ok(!ids.has(record.id), record.id);
      ids.add(record.id);
    }
  }
  for (const model of catalog.models) {
    assert.ok(model.name.trim());
    if (model.released) assert.match(model.released,/^\d{4}-\d{2}-\d{2}$/);
  }
});
test('each scene has a present prompt, a valid default, and valid model entries', () => {
  const modelIds = new Set(catalog.models.map(model => model.id));
  const paths = new Set();
  for (const scene of catalog.scenes) {
    assert.ok(scene.title.trim());
    assert.match(scene.prompt,/^[a-z0-9-]+\.zh-Hant\.md$/);
    exists('prompts/' + scene.prompt);
    assert.ok(Object.hasOwn(scene.entries,scene.defaultModel), scene.id);
    for (const [model,html] of Object.entries(scene.entries)) {
      assert.ok(modelIds.has(model), model);
      assert.match(html,/\/index\.html$/);
      assert.ok(!paths.has(html), html);
      paths.add(html);
      exists(html);
    }
  }
});
test('legacy harbor shares and cross-scene Dot works refer to different entries', () => {
  const harbor = catalog.scenes.find(scene => scene.id === 'harbor');
  const studio = catalog.scenes.find(scene => scene.id === 'stargazing-studio');
  assert.equal(harbor.entries.dot,'dot/index.html');
  assert.equal(harbor.entries['astra-6-3'],'6.3 Astra/index.html');
  assert.equal(harbor.entries['sol-6-2'],'6.2 Sol/index.html');
  assert.notEqual(studio.entries.dot,harbor.entries.dot);
});
