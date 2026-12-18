/* global galleryCatalog */
const models = [...galleryCatalog.models].sort((a,b) =>
  (b.released || '').localeCompare(a.released || '')
);
const scenes = galleryCatalog.scenes;
const byScene = new Map(scenes.map(scene => [scene.id, scene]));
const byModel = new Map(models.map(model => [model.id, model]));
const legacyScene = byScene.get('harbor');
const hasModel = (scene,id) => scene.models.includes(id);

const route = path => './' + path.split('/').map(encodeURIComponent).join('/');
const sceneSelect = document.querySelector('#scene');
const versionSelect = document.querySelector('#version');
const stage = document.querySelector('#stage');
const direct = document.querySelector('#direct');
const prompt = document.querySelector('#prompt');
const current = document.querySelector('#current');
const lastSelected = new Map();
let activeScene;

// Existing one-part model hashes link to the same harbor versions as before.
// Two-part coordinates always identify a specific scene and a specific model.
function resolve(hash) {
  const [first, second] = hash.slice(1).split('/');
  if (byScene.has(first)) return {scene:byScene.get(first), modelId:second};
  if (legacyScene && hasModel(legacyScene,first)) return {scene:legacyScene,modelId:first};
  return {scene:scenes[0],modelId:undefined};
}

function option(text,id) { return new Option(text,id); }
const modelName = (scene,model) => scene.modelLabels?.[model.id] ?? model.name;
const releaseLabel = model => model.released ?? '發布日未公開';
function navigate(scene,modelId){ location.hash = scene.id + '/' + modelId; }

function selectVersion() {
  const {scene,modelId} = resolve(location.hash);
  const selectedId = hasModel(scene,modelId) ? modelId :
    lastSelected.get(scene.id) || scene.defaultModel;
  const selected = byModel.get(selectedId);
  const baseSource = route(['scenes',scene.id,selectedId,'index.html'].join('/'));
  const revision = scene.revisions?.[selectedId];
  const source = revision ? baseSource + '?v=' + encodeURIComponent(revision) : baseSource;

  if (activeScene !== scene) {
    versionSelect.replaceChildren(...models.filter(model => hasModel(scene,model.id)).map(model =>
      option(modelName(scene,model) + ' · ' + releaseLabel(model), model.id)
    ));
    versionSelect.disabled = versionSelect.options.length === 1;
  }
  activeScene = scene;
  lastSelected.set(scene.id,selectedId);
  sceneSelect.value = scene.id;
  versionSelect.value = selectedId;
  const title = scene.title + ' · ' + modelName(scene,selected);
  document.title = title + '｜微縮場景展廳';
  current.textContent = '正在展示：' + title;
  direct.href = source;
  prompt.href = route('prompts/' + scene.prompt);
  prompt.download = scene.prompt;

  // Keep only the selected scene running instead of reserving one WebGL context per model.
  if (stage.firstElementChild?.getAttribute('src') !== source) {
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.src = source;
    frame.allow = 'fullscreen';
    stage.replaceChildren(frame);
  }
}

sceneSelect.addEventListener('change', () => {
  const scene = byScene.get(sceneSelect.value);
  navigate(scene,lastSelected.get(scene.id) || scene.defaultModel);
});
versionSelect.addEventListener('change', () => navigate(activeScene,versionSelect.value));
sceneSelect.append(...scenes.map(scene => option(scene.title,scene.id)));
window.addEventListener('hashchange',selectVersion);
selectVersion();
