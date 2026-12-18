const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname,'..');
const catalog = vm.runInNewContext(fs.readFileSync(path.join(root,'catalog.js'),'utf8') + '\ngalleryCatalog');
const id = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const exists = rel => assert.ok(fs.statSync(path.join(root,rel)).isFile(), rel);
const dirs = rel => fs.readdirSync(path.join(root,rel),{withFileTypes:true})
  .filter(entry=>entry.isDirectory()).map(entry=>entry.name).sort();
const canonical = (scene,model) => `scenes/${scene}/${model}/index.html`;

test('model and scene IDs are unique URL-safe values', () => {
  for (const list of [catalog.models,catalog.scenes]) {
    const ids = new Set();
    for (const item of list) {
      assert.match(item.id,id);
      assert.ok(!ids.has(item.id),item.id);
      ids.add(item.id);
    }
  }
  for (const model of catalog.models) {
    assert.ok(model.name.trim());
    if (model.released) assert.match(model.released,/^\d{4}-\d{2}-\d{2}$/);
  }
});
test('every scene/model pair is registered and stored under the same layout', () => {
  const modelIds = new Set(catalog.models.map(model=>model.id));
  assert.deepEqual(dirs('scenes'),Array.from(catalog.scenes,scene=>scene.id).sort());
  for (const scene of catalog.scenes) {
    assert.ok(scene.title.trim());
    assert.match(scene.prompt,/^[a-z0-9-]+\.zh-Hant\.md$/);
    exists('prompts/' + scene.prompt);
    assert.ok(scene.models.includes(scene.defaultModel),scene.id);
    assert.deepEqual(dirs('scenes/'+scene.id),Array.from(scene.models).sort());
    for (const model of scene.models) {
      assert.ok(modelIds.has(model),model);
      exists(canonical(scene.id,model));
    }
  }
});
test('old standalone URLs redirect to the current harbor path and preserve query and fragment', () => {
  const script = fs.readFileSync(path.join(root,'404.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
  const origin = 'https://example.org';
  const base = origin + '/gallery/';
  function inspect(input) {
    let redirect;
    vm.runInNewContext(script,{ URL,window:{ location:{ href:input,replace(v){redirect=v} } } });
    return redirect;
  }
  const harbor = catalog.scenes.find(scene=>scene.id==='harbor');
  const studio = catalog.scenes.find(scene=>scene.id==='stargazing-studio');
  assert.ok(harbor.models.includes('dot') && studio.models.includes('dot'));
  for (const modelId of harbor.models) {
    const model = catalog.models.find(m=>m.id===modelId);
    const oldFolder = encodeURIComponent(modelId==='dot'?'dot':model.name);
    const target = base + canonical('harbor',modelId);
    assert.equal(inspect(base + oldFolder + '/'),target);
    assert.equal(inspect(base + oldFolder + '/index.html?view=detail#foo'),target+'?view=detail#foo');
  }
  assert.equal(inspect(base+'missing/index.html'),undefined);
  assert.equal(inspect(base+'constructor/index.html'),undefined);
  assert.equal(inspect(base+'%ff/index.html'),undefined);
  assert.equal(inspect(base+'scenes/stargazing-studio/dot/index.html'),undefined);
});
