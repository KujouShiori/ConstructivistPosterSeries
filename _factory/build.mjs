import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const gpt = path.join(root, 'GPT');

const shell = fs.readFileSync(path.join(here, 'shell.html'), 'utf8');
const engine = fs.readFileSync(path.join(here, 'engine.js'), 'utf8');
const gptProject = JSON.parse(fs.readFileSync(path.join(gpt, 'project.json'), 'utf8'));

const configDir = path.join(here, 'configs');
const wanted = process.argv.slice(2);
const files = fs.readdirSync(configDir).filter(f => f.endsWith('.js'));

for (const file of files) {
  const cfgPath = path.join(configDir, file);
  const cfg = (await import('file:///' + cfgPath.replace(/\\/g, '/'))).default;
  if (wanted.length && !wanted.includes(cfg.id)) continue;

  const folder = path.join(root, cfg.folder);
  fs.mkdirSync(folder, { recursive: true });

  // ---- index.html -----------------------------------------------------------
  const configSrc = fs.readFileSync(cfgPath, 'utf8');
  const wrapped = `const MODEL = (function () {\n  const module = { exports: {} };\n${configSrc}\n  return module.exports;\n})();`;
  const script = engine.replace('/*__MODEL_DEF__*/', () => wrapped);
  let html = shell
    .replaceAll('__TITLE__', cfg.meta.title)
    .replaceAll('__BODYBG__', cfg.themes.dark.bg)
    .replaceAll('__LABEL__', cfg.meta.title)
    .replace('/*__SCRIPT__*/', () => script);
  fs.writeFileSync(path.join(folder, 'index.html'), html, 'utf8');

  // ---- portrait art ---------------------------------------------------------
  if (Array.isArray(cfg.portraits) && cfg.portraits.length) {
    cfg.portraits.forEach((p) => {
      // Character art is shared across the series; each model may override with its own.
      const own = path.join(here, 'art', `${cfg.id}${p.file.includes('_b') ? '_b' : '_a'}.png`);
      const shared = path.join(here, 'art', `deepseek${p.file.includes('_b') ? '_b' : '_a'}.png`);
      const src = fs.existsSync(own) ? own : shared;
      if (fs.existsSync(src)) fs.copyFileSync(src, path.join(folder, p.file));
      else console.warn('missing portrait art', src);
    });
  } else {
    const portraitName = cfg.portrait || 'portrait.png';
    const artExt = portraitName.split('.').pop();
    const artSrc = path.join(here, 'art', `${cfg.id}.${artExt}`);
    if (fs.existsSync(artSrc)) fs.copyFileSync(artSrc, path.join(folder, portraitName));
  }

  // ---- fonts ---------------------------------------------------------------
  for (const f of ['Inter.ttf', 'OFL.txt']) {
    const src = path.join(gpt, f);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(folder, f));
  }

  // ---- project.json ---------------------------------------------------------
  const project = JSON.parse(JSON.stringify(gptProject));
  project.title = cfg.meta.title;
  project.description = cfg.meta.description;
  project.preview = 'preview.jpg';
  project.tags = cfg.meta.tags || project.tags;
  project.version = 1;
  delete project.workshopid;
  delete project.workshopurl;
  project.general.properties.schemecolor.value = cfg.meta.schemecolor;
  if (Array.isArray(cfg.portraits) && cfg.portraits.length > 1) {
    project.general.properties.character_variant = {
      index: 9,
      options: cfg.portraits.map((p, i) => ({
        label: p.label || `人物 ${String(i + 1).padStart(2, '0')}`,
        value: String(i)
      })),
      order: 109,
      text: '人物立绘切换',
      type: 'combo',
      value: '0'
    };
  }
  fs.writeFileSync(path.join(folder, 'project.json'), JSON.stringify(project, null, '\t'), 'utf8');

  console.log(`built ${cfg.folder}`);
}
