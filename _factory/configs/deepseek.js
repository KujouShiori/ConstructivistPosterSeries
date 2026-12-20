// DeepSeek — ABYSSAL WHALE / 深蓝鲸歌
// Muse: a calm deep-sea cartographer with navy-to-cyan hair, whale-fluke ornament
// and a hovering sonar pearl. Palette: abyss blue + ice paper + signal cobalt.

function whaleShape(g, cx, cy, s, color) {
  g.save();
  g.translate(cx, cy);
  g.scale(s, s);
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(-0.95, 0.10);
  g.bezierCurveTo(-0.99, -0.40, -0.34, -0.66, 0.20, -0.46);
  g.bezierCurveTo(0.42, -0.37, 0.54, -0.14, 0.66, -0.22);
  g.bezierCurveTo(0.70, -0.52, 0.86, -0.76, 1.04, -0.64);
  g.bezierCurveTo(0.98, -0.34, 0.88, -0.04, 0.68, 0.12);
  g.bezierCurveTo(0.50, 0.48, -0.12, 0.70, -0.62, 0.52);
  g.bezierCurveTo(-0.84, 0.40, -0.94, 0.28, -0.95, 0.10);
  g.closePath();
  g.fill();
  g.restore();
}

module.exports = {
  id: 'deepseek',
  folder: 'DeepSeek',
  portraits: [
    { file: 'portrait_a.png', label: '人物 01 · 立姿祈愿', reticle: { enabled: false } },
    { file: 'portrait_b.png', label: '人物 02 · 坐姿托珠', reticle: { enabled: false } }
  ],
  art: { x: 635, y: 286, w: 2060, h: 1159 },
  meta: {
    title: 'DEEPSEEK // ABYSSAL WHALE — Constructivist Dynamic Poster (2K 60fps)',
    description: '【纯代码实时渲染】DeepSeek 深蓝鲸歌 · 构成主义动态海报壁纸 (2K 60fps)\n原生 HTML5 Canvas 2D 渲染，人物立绘为静态 PNG（两位人物可在壁纸属性中切换，按参考画风本地生成）。\n\n✦ 核心特性：\n• 多屏零裁切自适应：完美兼容 16:9 / 16:10 / 21:9 屏幕\n• 45° 昼夜扫屏切换：支持「随真实时间自动（07:00 昼态 / 19:00 夜态）」「15s 自动循环」「常驻昼/夜」\n• 全背景系统音频响应：48 齿声呐星盘 + 低频同心冲击波 + 45° 箭头带 + 12 段律动频谱\n• 深海主题：声呐鲸影、悬浮声呐珠、气泡粒子\n• 人物立绘切换：立姿祈愿 / 坐姿托珠\n• 暗态 45° 棱镜反色快门 & 极克制鼠标点击几何涟漪 & 3D 鼠标视差\n\n✦ 设计：鲸蓝 / 冰纸白，几何构成主义字体 DEEPSEEK。',
    schemecolor: '0.30196078431372547 0.4196078431372549 0.996078431372549',
    tags: ['Anime', 'Technology']
  },
  themes: {
    light: {
      name: 'LIGHT',
      bg: '#EDF2F9',
      ink: '#08172E',
      primary: '#2E56BE',
      mid: '#7C9FE0',
      soft: '#D3E0F4',
      accent: '#3F73FF',
      accentAlt: '#0F2C66',
      stone: '#DBE6F6',
      hairline: 'rgba(8, 23, 46, 0.20)',
      gridLine: 'rgba(8, 23, 46, 0.06)',
      circleFill: '#2E56BE',
      circleRing: '#08172E',
      slabFill: '#08172E',
      sidebarBg: '#2E56BE',
      sidebarText: '#EDF2F9',
      cornerBg: '#EDF2F9',
      cornerText: '#08172E',
      titlePrimary: '#08172E',
      titleSecondary: '#2E56BE',
      titleAccent: '#3F73FF',
      subText: '#2A4A82',
      microText: '#08172E',
      fgCutLight: '#EDF2F9',
      fgCutDark: '#08172E',
      watermark: 'rgba(46, 86, 190, 0.05)'
    },
    dark: {
      name: 'DARK',
      bg: '#061224',
      ink: '#E9F2FF',
      primary: '#3A63C9',
      mid: '#7FA5E8',
      soft: '#112851',
      accent: '#5C93FF',
      accentAlt: '#1B3E7E',
      stone: '#0C1D38',
      hairline: 'rgba(233, 242, 255, 0.20)',
      gridLine: 'rgba(127, 165, 232, 0.07)',
      circleFill: '#DCEBFF',
      circleRing: '#DCEBFF',
      slabFill: '#07162E',
      sidebarBg: '#0F2A56',
      sidebarText: '#E9F2FF',
      cornerBg: '#061224',
      cornerText: '#E9F2FF',
      titlePrimary: '#E9F2FF',
      titleSecondary: '#8FB2EE',
      titleAccent: '#5C93FF',
      subText: '#B8CCEF',
      microText: '#D7E6FC',
      fgCutLight: '#E9F2FF',
      fgCutDark: '#0A1B35',
      watermark: 'rgba(127, 165, 232, 0.05)'
    }
  },

  // typography
  wordmark: 'DEEPSEEK',
  wordmarkMaxW: 820,
  wordmarkH: 210,
  wordmarkTones: 'msmmmmmm',
  eyebrow: 'D   E   E   P   S   E   E   K',
  cn: '深  蓝  鲸  歌',
  subtitle: 'A  B  Y  S  S  A  L     W  H  A  L  E',
  archive: 'DEEPSEEK ARCHIVE',
  modelLabel: 'MODEL // DEEPSEEK',
  tagline: 'DEPTH. SEARCH. CLARITY.',
  sidebar: '—   D  E  E  P  S  E  E  K   —',
  cornerTop: '0 2',
  cornerBottom: 'D E E P S E E K',
  watermark: 'ABYSS',
  watermarkSize: 320,

  // Big disc content: sonar rings + whale silhouette
  circleMotif(g, c) {
    const s = c.r;
    const col = c.isDark ? '#0B2B5A' : '#F2F7FF';
    g.save();
    g.translate(c.cx, c.cy);

    // sonar rings
    for (let i = 0; i < 4; i++) {
      const rr = s * (0.34 + i * 0.155) + Math.sin(TAU * c.p * 2 + i) * 3;
      g.beginPath();
      g.arc(0, 0, rr, 0, TAU);
      g.strokeStyle = hexA(col, 0.18 + i * 0.06);
      g.lineWidth = i === 0 ? 2.5 : 1.6;
      g.globalAlpha = (c.audioActive > 0.02 ? 0.75 : 0.45) + c.bassBoost * 0.4;
      g.stroke();
    }
    g.globalAlpha = 1;

    // subtle radial tick ring
    g.save();
    g.rotate(-TAU * c.p * 0.5);
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * TAU;
      const r1 = s * 0.88;
      const r2 = s * (i % 4 === 0 ? 0.955 : 0.925);
      g.beginPath();
      g.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      g.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      g.strokeStyle = hexA(col, i % 4 === 0 ? 0.62 : 0.30);
      g.lineWidth = i % 4 === 0 ? 2.6 : 1.5;
      g.stroke();
    }
    g.restore();

    // whale silhouette gliding across the disc
    g.save();
    g.translate(-s * 0.02 + Math.sin(TAU * c.p) * 6, s * 0.06 + Math.cos(TAU * c.p) * 5);
    g.rotate(-0.06);
    whaleShape(g, 0, 0, s * 0.76, col);
    // spout
    g.strokeStyle = hexA(col, 0.85);
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-s * 0.30, -s * 0.28);
    g.quadraticCurveTo(-s * 0.34, -s * 0.46, -s * 0.47, -s * 0.52);
    g.moveTo(-s * 0.30, -s * 0.28);
    g.quadraticCurveTo(-s * 0.24, -s * 0.48, -s * 0.12, -s * 0.52);
    g.stroke();
    g.restore();

    // bubbles inside the disc
    const bubbles = [
      [0.52, -0.42, 10], [0.66, 0.20, 7], [-0.58, 0.38, 8], [0.18, 0.60, 6], [-0.52, -0.25, 5]
    ];
    for (const [bx, by, br] of bubbles) {
      const yy = (by + ((c.p * 0.6 + bx) % 1) * 0.3) % 1.4 - 0.2;
      g.beginPath();
      g.arc(bx * s, yy * s, br, 0, TAU);
      g.strokeStyle = hexA(col, 0.35);
      g.lineWidth = 2;
      g.stroke();
    }
    g.restore();
  },

  // whale mark used in the sidebar and lower-left
  drawCrest(g, cx, cy, s, cMain, cAccent) {
    g.save();
    g.translate(cx, cy);
    whaleShape(g, 0, 0.02, s * 0.95, cMain);
    // tail accent + eye
    g.fillStyle = cAccent;
    g.beginPath();
    g.moveTo(s * 0.58, -s * 0.30);
    g.lineTo(s * 0.93, -s * 0.60);
    g.lineTo(s * 0.82, -s * 0.14);
    g.closePath();
    g.fill();
    g.beginPath();
    g.arc(-s * 0.5, s * 0.05, s * 0.07, 0, TAU);
    g.fill();
    g.restore();
  },

  // floating sonar bubbles + depth echo arcs behind the muse
  backdropExtras(g, e) {
    g.save();
    const bubbles = [
      [760, 610, 15, 0.0], [700, 900, 9, 0.3], [880, 420, 7, 0.6],
      [1010, 1060, 19, 0.15], [590, 760, 11, 0.8], [940, 700, 5, 0.5],
      [810, 250, 6, 0.9], [1540, 330, 12, 0.4]
    ];
    for (const [bx, by, br, off] of bubbles) {
      const ph = (e.p + off) % 1;
      const y = by - ph * 46;
      const a = Math.sin(Math.PI * ph) * (e.isDark ? 0.55 : 0.38);
      g.beginPath();
      g.arc(bx + Math.sin(TAU * (e.p + off)) * 9, y, br, 0, TAU);
      g.strokeStyle = hexA(e.theme.accent, a);
      g.lineWidth = 2.2;
      g.stroke();
      g.beginPath();
      g.arc(bx + Math.sin(TAU * (e.p + off)) * 9, y, br, -2.4, -1.9);
      g.strokeStyle = hexA(e.theme.ink, a * 0.8);
      g.lineWidth = 3;
      g.stroke();
    }
    // two large sonar echo arcs sweeping out of the disc
    for (let i = 0; i < 2; i++) {
      const rr = e.circR + 95 + i * 75 + Math.sin(TAU * e.p + i) * 8;
      g.beginPath();
      g.arc(e.circX, e.circY, rr, Math.PI * 0.62, Math.PI * 1.05);
      g.strokeStyle = hexA(e.theme.accent, e.isDark ? 0.32 : 0.22);
      g.lineWidth = i === 0 ? 3 : 1.6;
      g.stroke();
    }
    g.restore();
  }
};
