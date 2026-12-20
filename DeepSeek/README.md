# DeepSeek — 深蓝鲸歌 / ABYSSAL WHALE

![DeepSeek 预览](preview.jpg)

## 设计

- **主题人格**：深蓝鲸歌（ABYSSAL WHALE）
- **配色**：鲸蓝 / 冰纸白 / 信号钴蓝
- **文字样式**：几何构成主义大写字标「DEEPSEEK」，双色内笔画与菱形收尾
- **圆盘图案**：圆盘声呐环与鲸影、鲸尾发饰、悬浮声呐珠、气泡
- **人物动作**：人物 01 · 立姿祈愿；人物 02 · 坐姿托珠（参考同画风本地生成）
- **预览图用夜态（深海蓝）。**
- **工程文件**：`index.html`（纯 Canvas 2D 渲染，含全部逻辑与样式）、`project.json`、`portrait_a.png` / `portrait_b.png`、`preview.jpg`、`Inter.ttf`、`OFL.txt`

- **多屏零裁切自适应**：16:9 / 16:10 / 21:9 等比例下，人物与标题文字均不裁切。
- **45° 昼夜扫屏**：支持「随真实时间自动（07:00 昼 / 19:00 夜）」「15s 自动循环」「常驻昼」「常驻夜」四种模式，切换时带构成主义斜切扫屏与机械归位动效。
- **全背景系统音频响应**：48 齿放射星盘、低频同心冲击波、45° 箭头带、12 段律动频谱，带自动增益。
- **交互**：鼠标 3D 视差、鼠标点击几何涟漪、暗态 45° 棱镜反色快门。
- **人物立绘切换**：壁纸属性里可在该模型的两张人物立绘（两套动作）之间切换。
- **左上角 HUD**：可切换极简实时时钟 / 海报相位读数 / 双行。

## 通用壁纸属性

`theme_mode` 昼夜主题模式、`hud_readout` 左上角信息显示、`character_variant` 人物立绘切换、`audio_reactive` 系统音乐音频响应、`audio_sensitivity` 音频律动灵敏度、`inverse_shutter` 暗态 45° 棱镜反色快门、`click_ripple` 鼠标点击几何涟漪、`parallax_strength` 鼠标视差强度、`anim_speed` 动画播放倍率、`max_fps` 帧率上限、`schemecolor` 主题色。

## 在 Wallpaper Engine 中使用

1. 将整个模型文件夹（例如 `Claude\`）复制到 Wallpaper Engine 的项目目录（如 `...\wallpaper_engine\projects\myprojects\`）；或直接用 Wallpaper Engine 的「打开壁纸」选择文件夹里的 `project.json`。
2. 在「我的壁纸」中选中它，右键「属性」即可调整昼夜主题模式、人物立绘切换、音频响应等。
3. 文件夹内已自带 `project.json`、`preview.jpg`、字体与立绘，整个文件夹是一个独立的 Web 壁纸工程，不依赖外部文件。

## 浏览器里直接预览

双击 `index.html` 即可。可用 URL 参数：

```
index.html?theme=light|dark|realtime&phase=0.2&char=0|1&clock=1|both&audio=demo&ripple=demo&fps=60&hour=22
```

- `theme`：强制昼 / 夜 / 实时；`phase`：冻结到 0–1 的某个动画相位（用于截图）
- `char`：切换人物立绘（0 / 1）；`clock`：左上角显示时钟；`audio=demo`：无音频输入时演示频谱
- `fps`：帧率上限；`hour`：覆盖真实时间判断用的钟点

## 人物立绘说明

每个模型都有两张可切换的人物立绘，均可直接使用（两个动作、同一角色）：

- **Claude / Gemini / Grok / Qwen / GLM / Kimi**：使用你提供的参考图（`_factory/reference`）中对应角色的两张不同姿势，先以 BiRefNet-general-lite 抠图，再用统一边缘清理（去除低透明度残留、从人物内部取色重建边缘、重新生成抗锯齿 alpha）后合成到 2060×1159 透明画框，未做任何左右镜像。
- **DeepSeek / Llama**：没有对应参考图，按同一画风用本地 Illustrious-XL 生成，各取两张同一角色、不同动作的立绘，同样用 BiRefNet 抠图与边缘清理后合成到 2060×1159 透明画框，未做镜像。

各模型的两张立绘动作见下面各目录说明。每张 PNG 均在脚本里预先定位好，可直接替换为自己的立绘（保持 2060×1159 透明画框即可）。
