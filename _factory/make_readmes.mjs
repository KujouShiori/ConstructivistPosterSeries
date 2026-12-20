import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const models = [
  {
    folder: 'Claude', id: 'claude', name: 'Claude', cn: '暖砂书记', en: 'AMBER SCRIBE',
    palette: '暖砂纸 / 陶土橙 / 深褐墨', typo: '衬线斜体混合大小写「Claude」标题，右端切出陶土橙',
    motif: '圆盘星芒（Claude 星形标志）、书页横线、飘浮琥珀碎星',
    chars: '人物 01 · 轻提裙摆；人物 02 · 坐姿托腮（来自参考图「克劳德」）',
    preview: '预览图用昼态（暖砂纸色）。'
  },
  {
    folder: 'Gemini', id: 'gemini', name: 'Gemini', cn: '双子星序', en: 'TWIN STAR',
    palette: '瓷白 / 长春花蓝 / 极光紫粉', typo: '极细字重、宽字距小写无衬线「gemini」，紫粉渐变切色',
    motif: '圆盘双星叠辉与双轨道、极光缎带、星屑',
    chars: '人物 01 · 轻提裙摆；人物 02 · 抱膝托腮（来自参考图「gemini」）',
    preview: '预览图用夜态（靛紫星夜）。'
  },
  {
    folder: 'DeepSeek', id: 'deepseek', name: 'DeepSeek', cn: '深蓝鲸歌', en: 'ABYSSAL WHALE',
    palette: '鲸蓝 / 冰纸白 / 信号钴蓝', typo: '几何构成主义大写字标「DEEPSEEK」，双色内笔画与菱形收尾',
    motif: '圆盘声呐环与鲸影、鲸尾发饰、悬浮声呐珠、气泡',
    chars: '人物 01 · 立姿祈愿；人物 02 · 坐姿托珠（参考同画风本地生成）',
    preview: '预览图用夜态（深海蓝）。'
  },
  {
    folder: 'Grok', id: 'grok', name: 'Grok', cn: '逆光观测', en: 'BLACK SUN',
    palette: '骨白 / 石墨黑 / 绯红', typo: '粗体斜切大写「GROK」，紧凑字距，绯红切色',
    motif: '圆盘黑色日环与 X 准星、扫描线、故障条',
    chars: '人物 01 · 轻提裙摆；人物 02 · 坐姿托腮（来自参考图「grok」）',
    preview: '预览图用昼态（黑白绯红）。'
  },
  {
    folder: 'Llama', id: 'llama', name: 'Llama', cn: '开源牧星', en: 'OPEN HERD',
    palette: '瓷白 / 钴蓝 / 天青', typo: '圆润粗体小写「llama」，钴蓝切色',
    motif: '圆盘无限环与轨道云朵、无限环徽记',
    chars: '人物 01 · 双手祈愿；人物 02 · 跪姿提裙（参考同画风本地生成）',
    preview: '预览图用昼态（瓷白钴蓝）。'
  },
  {
    folder: 'Qwen', id: 'qwen', name: 'Qwen', cn: '千问云章', en: 'CLOUD QUERY',
    palette: '瓷白 / 紫藤 / 云蓝', typo: '中文书法体（楷体）主标题「通义千问」，配英文宽字距小字（全系列唯一中文书法标题）',
    motif: '圆盘 Q 形旋环与祥云卷纹、星屑',
    chars: '人物 01 · 轻提裙摆；人物 02 · 抱膝托腮（来自参考图「Qwen」）',
    preview: '预览图用夜态（紫藤星夜）。'
  },
  {
    folder: 'GLM', id: 'glm', name: 'GLM', cn: '智谱清言', en: 'CLEAR MIND',
    palette: '冷白 / 墨黑 / 电光蓝', typo: '等宽终端字体大写「GLM」，蓝色切色',
    motif: '圆盘猫耳 Z 徽与电路节点、扫描刻度',
    chars: '人物 01 · 轻提裙摆；人物 02 · 坐姿托腮（来自参考图「GLM」）',
    preview: '预览图用夜态（墨蓝）。'
  },
  {
    folder: 'Kimi', id: 'kimi', name: 'Kimi', cn: '月之暗面', en: 'MOONSHOT',
    palette: '夜蓝 / 银白 / 月紫', typo: '宽字距衬线大写「KIMI」，月紫切色',
    motif: '圆盘月牙与星轨、星屑、月相弧',
    chars: '人物 01 · 抱膝托腮；人物 02 · 侧坐托腮（来自参考图「Kimi」）',
    preview: '预览图用昼态（银白月紫）。'
  }
];

const commonFeatures = `- **多屏零裁切自适应**：16:9 / 16:10 / 21:9 等比例下，人物与标题文字均不裁切。
- **45° 昼夜扫屏**：支持「随真实时间自动（07:00 昼 / 19:00 夜）」「15s 自动循环」「常驻昼」「常驻夜」四种模式，切换时带构成主义斜切扫屏与机械归位动效。
- **全背景系统音频响应**：48 齿放射星盘、低频同心冲击波、45° 箭头带、12 段律动频谱，带自动增益。
- **交互**：鼠标 3D 视差、鼠标点击几何涟漪、暗态 45° 棱镜反色快门。
- **人物立绘切换**：壁纸属性里可在该模型的两张人物立绘（两套动作）之间切换。
- **左上角 HUD**：可切换极简实时时钟 / 海报相位读数 / 双行。

## 通用壁纸属性

\`theme_mode\` 昼夜主题模式、\`hud_readout\` 左上角信息显示、\`character_variant\` 人物立绘切换、\`audio_reactive\` 系统音乐音频响应、\`audio_sensitivity\` 音频律动灵敏度、\`inverse_shutter\` 暗态 45° 棱镜反色快门、\`click_ripple\` 鼠标点击几何涟漪、\`parallax_strength\` 鼠标视差强度、\`anim_speed\` 动画播放倍率、\`max_fps\` 帧率上限、\`schemecolor\` 主题色。`;

const usage = `## 在 Wallpaper Engine 中使用

1. 将整个模型文件夹（例如 \`Claude\\\`）复制到 Wallpaper Engine 的项目目录（如 \`...\\wallpaper_engine\\projects\\myprojects\\\`）；或直接用 Wallpaper Engine 的「打开壁纸」选择文件夹里的 \`project.json\`。
2. 在「我的壁纸」中选中它，右键「属性」即可调整昼夜主题模式、人物立绘切换、音频响应等。
3. 文件夹内已自带 \`project.json\`、\`preview.jpg\`、字体与立绘，整个文件夹是一个独立的 Web 壁纸工程，不依赖外部文件。

## 浏览器里直接预览

双击 \`index.html\` 即可。可用 URL 参数：

\`\`\`
index.html?theme=light|dark|realtime&phase=0.2&char=0|1&clock=1|both&audio=demo&ripple=demo&fps=60&hour=22
\`\`\`

- \`theme\`：强制昼 / 夜 / 实时；\`phase\`：冻结到 0–1 的某个动画相位（用于截图）
- \`char\`：切换人物立绘（0 / 1）；\`clock\`：左上角显示时钟；\`audio=demo\`：无音频输入时演示频谱
- \`fps\`：帧率上限；\`hour\`：覆盖真实时间判断用的钟点`;

const characterNote = `## 人物立绘说明

每个模型都有两张可切换的人物立绘，均可直接使用（两个动作、同一角色）：

- **Claude / Gemini / Grok / Qwen / GLM / Kimi**：使用你提供的参考图（\`_factory/reference\`）中对应角色的两张不同姿势，先以 BiRefNet-general-lite 抠图，再用统一边缘清理（去除低透明度残留、从人物内部取色重建边缘、重新生成抗锯齿 alpha）后合成到 2060×1159 透明画框，未做任何左右镜像。
- **DeepSeek / Llama**：没有对应参考图，按同一画风用本地 Illustrious-XL 生成，各取两张同一角色、不同动作的立绘，同样用 BiRefNet 抠图与边缘清理后合成到 2060×1159 透明画框，未做镜像。

各模型的两张立绘动作见下面各目录说明。每张 PNG 均在脚本里预先定位好，可直接替换为自己的立绘（保持 2060×1159 透明画框即可）。`;

// ---------- per-folder README ----------
for (const m of models) {
  const readme = `# ${m.name} — ${m.cn} / ${m.en}

![${m.name} 预览](preview.jpg)

## 设计

- **主题人格**：${m.cn}（${m.en}）
- **配色**：${m.palette}
- **文字样式**：${m.typo}
- **圆盘图案**：${m.motif}
- **人物动作**：${m.chars}
- **${m.preview}**
- **工程文件**：\`index.html\`（纯 Canvas 2D 渲染，含全部逻辑与样式）、\`project.json\`、\`portrait_a.png\` / \`portrait_b.png\`、\`preview.jpg\`、\`Inter.ttf\`、\`OFL.txt\`

${commonFeatures}

${usage}

${characterNote}
`;
  fs.writeFileSync(path.join(root, m.folder, 'README.md'), readme, 'utf8');
}

// ---------- root README ----------
const rows = models.map(m =>
  `| [${m.folder}](./${m.folder}/) | ${m.name} | ${m.cn} / ${m.en} | ${m.palette} | ${m.typo} |`
).join('\n');

const rootReadme = `# AI 大模型拟人化壁纸 · Constructivist Poster Series

以 [GPT](./GPT/) 文件夹的构成主义动态海报设计语言为蓝本，为八个 AI 大模型各做一个独立壁纸工程。每个模型一个目录，与 \`GPT\` 文件夹并排。

![合集总览](./collection.jpg)

| 目录 | 模型 | 主题 | 配色 | 文字样式 |
| --- | --- | --- | --- | --- |
${rows}

## 每个目录里有什么

\`\`\`
Claude/
├─ index.html      纯 Canvas 2D 的壁纸本体（全部逻辑内联，打开即用）
├─ project.json    Wallpaper Engine 工程配置（属性、预览、标签）
├─ portrait_a.png  人物立绘 01（动作见各模型 README）
├─ portrait_b.png  人物立绘 02（动作见各模型 README）
├─ preview.jpg     960×960 预览图（Wallpaper Engine 使用）
├─ Inter.ttf       字体
├─ OFL.txt         Inter 字体许可
└─ README.md       该模型的设计说明与使用方式
\`\`\`

## 系列共同特性

${commonFeatures}

## 与 GPT 原版的关系

版式骨架、45° 昼夜扫屏、音频响应系统、视差、点击涟漪、边尺等动态语言继承自 \`GPT/index.html\`，并对引擎做了系列化改造：

- 模型配置与引擎分离（\`_factory/configs/*.js\` + \`_factory/engine.js\`），每个模型一份主题色 / 文案 / 圆盘图案 / 背景粒子。
- 新增「人物立绘切换」属性：两张预合成立绘在运行时可切换（焦点准星默认关闭）。
- 新增可选的**文字标题模式**（\`titleMode: 'text'\`）：这一组壁纸里只有 DeepSeek 用原来的几何构成主义字标；Claude 用衬线斜体、Gemini 用极细宽字距小写、GLM 用等宽终端字体、Grok 用粗斜体、Kimi 用宽字距衬线大写、Llama 用圆润小写、Qwen 用中文书法体，让每张壁纸的文字气质不同。
- 每个模型都有独立的大圆图案与漂浮元素（星芒 / 双星 / 鲸影声呐 / 猫耳 Z 徽 / 黑色日环 / 月牙星轨 / 无限环云朵 / Q 形旋环祥云）。

## 人物立绘

${characterNote.replace('## 人物立绘说明', '### 说明')}

## 使用

${usage}

## 字体与许可

- \`Inter.ttf\` 来自 GPT 原目录，遵循同目录 \`OFL.txt\`（SIL Open Font License）。
- 中文字体使用系统自带字体（Microsoft YaHei / KaiTi 等），不随工程分发。
- 本合集是对 GPT 壁纸设计语言的同人再创作；模型名称、标识仅用于指代与插画拟人主题。
- Claude / Gemini / Grok / Qwen / GLM / Kimi 的参考图由你提供，原图版权归原作者所有，此处仅用于个人壁纸合成。

## 生成与维护

\`_factory/\` 目录存放生成流程（不属于任何壁纸工程）：

- \`configs/\` 八个模型的配置（配色、文案、圆盘图案、背景特效）
- \`art/\` 八个模型共 16 张合成好的 2060×1159 透明人物画框
- \`reference/\` 你提供的各模型拟人参考图（Claude / Gemini / Grok / Qwen / GLM / Kimi 六套；GPT 为原版参考）
- \`engine.js\`、\`shell.html\` 通用引擎与 HTML 外壳
- \`build.mjs\` 生成各模型目录（\`node _factory/build.mjs [模型id...]\`）
- \`make_readmes.mjs\` 生成本说明与各目录 README
- \`make_collection.py\` 生成根目录合集总览 \`collection.jpg\`

人物立绘的最终成品已保存在各模型的 \`portrait_a.png\` / \`portrait_b.png\`；生成过程中的候选图、拼版、截图、旧版本备份和一次性脚本已清理。成图时使用了 BiRefNet-general-lite 抠图与统一边缘清理。
`;
fs.writeFileSync(path.join(root, 'README.md'), rootReadme, 'utf8');
console.log('readmes written');
