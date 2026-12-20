// GLM — CLEAR MIND / 智谱清言
// Typography: bold monospace terminal caps "GLM" with a cobalt accent slice.
// Palette: cool paper, ink black, electric blue. Motif: cat-ear Z crest + circuit nodes.

function glmZ(g, cx, cy, s, color, width) {
  g.save();
  g.translate(cx, cy);
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineJoin = 'miter';
  g.lineCap = 'square';
  g.beginPath();
  g.moveTo(-s * 0.5, -s * 0.45);
  g.lineTo(s * 0.5, -s * 0.45);
  g.lineTo(-s * 0.5, s * 0.45);
  g.lineTo(s * 0.5, s * 0.45);
  g.stroke();
  g.restore();
}

module.exports = {
  id: 'glm',
  folder: 'GLM',
  portraits: [
    { file: 'portrait_a.png', label: '人物 01 · 轻提裙摆', reticle: { enabled: false } },
    { file: 'portrait_b.png', label: '人物 02 · 坐姿托腮', reticle: { enabled: false } }
  ],
  art: { x: 635, y: 286, w: 2060, h: 1159 },
  meta: {
    title: 'GLM // CLEAR MIND — Constructivist Dynamic Poster (2K 60fps)',
    description: '【纯代码实时渲染】GLM 智谱清言 · 构成主义动态海报壁纸 (2K 60fps)\n原生 HTML5 Canvas 2D 渲染，人物立绘为静态 PNG（两位人物可在壁纸属性中切换，使用参考图角色）。\n\n✦ 核心特性：\n• 多屏零裁切自适应：兼容 16:9 / 16:10 / 21:9\n• 45° 昼夜扫屏切换：随真实时间 / 15s 自动循环 / 常驻昼、夜\n• 全背景系统音频响应 + 鼠标视差 + 点击几何涟漪\n• 智谱主题：猫耳 Z 徽、电路节点、冷白 / 墨黑 / 电光蓝高对比\n• 人物立绘切换：轻提裙摆 / 坐姿托腮\n\n✦ 设计：冷白 / 墨黑 / 电光蓝，等宽终端字体标题 GLM。',
    schemecolor: '0.23921568627450981 0.38823529411764707 0.9607843137254902',
    tags: ['Anime', 'Technology']
  },
  themes: {
    light: {
      name: 'LIGHT',
      bg: '#F2F5FC',
      ink: '#0A1024',
      primary: '#2745B8',
      mid: '#8FA5E8',
      soft: '#DDE3F7',
      accent: '#3D63F5',
      accentAlt: '#101B4A',
      stone: '#E3E8F6',
      hairline: 'rgba(10, 16, 36, 0.20)',
      gridLine: 'rgba(10, 16, 36, 0.06)',
      circleFill: '#20317F',
      circleRing: '#0A1024',
      slabFill: '#0A1024',
      sidebarBg: '#1C2C78',
      sidebarText: '#F2F5FC',
      cornerBg: '#F2F5FC',
      cornerText: '#0A1024',
      titlePrimary: '#0A1024',
      titleSecondary: '#2745B8',
      titleAccent: '#3D63F5',
      subText: '#203463',
      microText: '#0A1024',
      fgCutLight: '#F2F5FC',
      fgCutDark: '#0A1024',
      watermark: 'rgba(39, 69, 184, 0.05)'
    },
    dark: {
      name: 'DARK',
      bg: '#070B16',
      ink: '#EEF2FF',
      primary: '#3854D6',
      mid: '#94A8F0',
      soft: '#131C45',
      accent: '#5E7BFF',
      accentAlt: '#1C2766',
      stone: '#0E1734',
      hairline: 'rgba(238, 242, 255, 0.20)',
      gridLine: 'rgba(148, 168, 240, 0.07)',
      circleFill: '#EEF2FF',
      circleRing: '#EEF2FF',
      slabFill: '#0A122B',
      sidebarBg: '#101A46',
      sidebarText: '#EEF2FF',
      cornerBg: '#070B16',
      cornerText: '#EEF2FF',
      titlePrimary: '#EEF2FF',
      titleSecondary: '#9FB4FF',
      titleAccent: '#5E7BFF',
      subText: '#B8C6F5',
      microText: '#DCE5FF',
      fgCutLight: '#EEF2FF',
      fgCutDark: '#0A122A',
      watermark: 'rgba(148, 168, 240, 0.05)'
    }
  },

  // typography — monospace terminal caps
  titleMode: 'text',
  titleText: 'GLM',
  titleFont: '800 220px Consolas, "Courier New", monospace',
  titleLetterSpacing: 6,
  titleH: 160,
  titleTop: 434,
  titleGap: 60,
  titleSplit: 0.34,
  wordmark: 'GLM',
  eyebrow: 'Z  H  I  P  U     G  L  M',
  cn: '智  谱  清  言',
  cnSize: 54,
  subtitle: 'G  E  N  E  R  A  L     L  A  N  G  U  A  G  E     M  O  D  E  L',
  archive: 'GLM ARCHIVE',
  modelLabel: 'MODEL // GLM',
  tagline: 'REASON. TOOL. CREATE.',
  sidebar: '—   Z  H  I  P  U     G  L  M   —',
  sidebarFontSize: 20,
  cornerTop: '0 8',
  cornerBottom: 'G  L  M',
  watermark: 'ZHIPU',
  watermarkSize: 300,
  ruleW: 640,

  // Big disc: cat-ear crest around a Z, circuit nodes and a tick ring
  circleMotif(g, c) {
    const s = c.r;
    const col = c.isDark ? '#0C1D4A' : '#F3F5FB';
    const acc = c.isDark ? '#7F9CFF' : '#BBD0FF';
    g.save();
    g.translate(c.cx, c.cy);
    g.strokeStyle = hexA(col, 0.26);
    g.lineWidth = 2.5;
    g.beginPath(); g.arc(0, 0, s * 0.88, 0, TAU); g.stroke();
    g.save();
    g.rotate(TAU * c.p * 0.07);
    g.strokeStyle = hexA(acc, 0.85);
    g.lineWidth = 4;
    g.beginPath(); g.arc(0, 0, s * 0.94, -Math.PI * 0.55, -Math.PI * 0.28); g.stroke();
    g.beginPath(); g.arc(0, 0, s * 0.94, Math.PI * 0.3, Math.PI * 0.55); g.stroke();
    g.restore();
    // precision tick ring
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * TAU;
      const r1 = s * 0.78;
      const r2 = s * (i % 4 === 0 ? 0.84 : 0.81);
      g.beginPath();
      g.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      g.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      g.strokeStyle = hexA(col, i % 4 === 0 ? 0.42 : 0.2);
      g.lineWidth = i % 4 === 0 ? 2 : 1.4;
      g.stroke();
    }
    // cat ears
    g.strokeStyle = acc;
    g.lineWidth = s * 0.045;
    g.lineJoin = 'miter';
    g.beginPath();
    g.moveTo(-s * 0.62, -s * 0.14);
    g.lineTo(-s * 0.73, -s * 0.62);
    g.lineTo(-s * 0.26, -s * 0.38);
    g.stroke();
    g.beginPath();
    g.moveTo(s * 0.62, -s * 0.14);
    g.lineTo(s * 0.73, -s * 0.62);
    g.lineTo(s * 0.26, -s * 0.38);
    g.stroke();
    // Z glyph
    glmZ(g, 0, s * 0.03, s * 0.5, col, s * 0.16);
    // nodes
    g.fillStyle = acc;
    const nodes = [[-0.6, 0.42], [0.6, 0.42], [0, 0.62], [0.48, -0.1], [-0.48, -0.1]];
    for (const [nx, ny] of nodes) {
      g.beginPath();
      g.arc(nx * s, ny * s, s * 0.022, 0, TAU);
      g.fill();
    }
    g.restore();
  },

  drawCrest(g, cx, cy, s, cMain, cAccent) {
    g.save();
    g.translate(cx, cy);
    glmZ(g, 0, s * 0.05, s * 1.0, cMain, Math.max(2, s * 0.2));
    g.fillStyle = cAccent;
    g.beginPath();
    g.moveTo(-s * 0.55, -s * 0.5);
    g.lineTo(-s * 0.92, -s * 0.95);
    g.lineTo(-s * 0.25, -s * 0.8);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(s * 0.55, -s * 0.5);
    g.lineTo(s * 0.92, -s * 0.95);
    g.lineTo(s * 0.25, -s * 0.8);
    g.closePath();
    g.fill();
    g.restore();
  },

  // floating Z marks and circuit node crosses
  backdropExtras(g, e) {
    g.save();
    const marks = [
      [600, 540, 1.0, 0.0], [820, 780, 0.7, 0.3], [720, 1010, 0.55, 0.6],
      [1560, 280, 0.85, 0.2], [620, 330, 0.6, 0.8]
    ];
    for (const [bx, by, sz, off] of marks) {
      const ph = (e.p + off) % 1;
      const a = Math.sin(Math.PI * ph) * (e.isDark ? 0.32 : 0.22);
      glmZ(g, bx + Math.sin(TAU * (e.p + off)) * 7, by - ph * 42, sz * 40, hexA(e.theme.accent, a), 3);
    }
    const plus = [[760, 420], [900, 900], [660, 860], [1500, 760], [560, 700]];
    for (const [x, y] of plus) {
      g.strokeStyle = hexA(e.theme.accent, e.isDark ? 0.35 : 0.25);
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x - 6, y); g.lineTo(x + 6, y);
      g.moveTo(x, y - 6); g.lineTo(x, y + 6);
      g.stroke();
    }
    g.restore();
  }
};
