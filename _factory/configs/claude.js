// Claude — AMBER SCRIBE / 暖砂书记
// Typography: literary serif title + italic small caps subtitle.
// Palette: warm paper, terracotta ink, apricot accent, deep umber.

function starShape(g, cx, cy, s, points, color, inner) {
  g.save();
  g.translate(cx, cy);
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = (i % 2 === 0) ? s : s * (inner ?? 0.36);
    const a = -Math.PI / 2 + (i / (points * 2)) * Math.PI * 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath();
  g.fill();
  g.restore();
}

module.exports = {
  id: 'claude',
  folder: 'Claude',
  portraits: [
    { file: 'portrait_a.png', label: '人物 01 · 轻提裙摆', reticle: { enabled: false } },
    { file: 'portrait_b.png', label: '人物 02 · 坐姿托腮', reticle: { enabled: false } }
  ],
  art: { x: 635, y: 286, w: 2060, h: 1159 },
  meta: {
    title: 'CLAUDE // AMBER SCRIBE — Constructivist Dynamic Poster (2K 60fps)',
    description: '【纯代码实时渲染】Claude 暖砂书记 · 构成主义动态海报壁纸 (2K 60fps)\n原生 HTML5 Canvas 2D 渲染，人物立绘为静态 PNG（两位人物可在壁纸属性中切换，使用参考图角色）。\n\n✦ 核心特性：\n• 多屏零裁切自适应：兼容 16:9 / 16:10 / 21:9\n• 45° 昼夜扫屏切换：随真实时间 / 15s 自动循环 / 常驻昼、夜\n• 全背景系统音频响应 + 鼠标视差 + 点击几何涟漪\n• 暖砂主题：星芒、书页横线、羊皮纸纸纹\n• 人物立绘切换：轻提裙摆 / 坐姿托腮\n\n✦ 设计：暖砂纸 / 陶土橙 / 深褐墨，衬线标题 AMBER SCRIBE。',
    schemecolor: '0.8509803921568627 0.4745098039215686 0.3411764705882353',
    tags: ['Anime']
  },
  themes: {
    light: {
      name: 'LIGHT',
      bg: '#F4EFE5',
      ink: '#221C16',
      primary: '#B46548',
      mid: '#D5A28C',
      soft: '#EBDCCD',
      accent: '#D97757',
      accentAlt: '#6B2F1C',
      stone: '#E6DDCC',
      hairline: 'rgba(34, 28, 22, 0.20)',
      gridLine: 'rgba(34, 28, 22, 0.06)',
      circleFill: '#B46548',
      circleRing: '#221C16',
      slabFill: '#221C16',
      sidebarBg: '#B46548',
      sidebarText: '#F4EFE5',
      cornerBg: '#F4EFE5',
      cornerText: '#221C16',
      titlePrimary: '#221C16',
      titleSecondary: '#B46548',
      titleAccent: '#D97757',
      subText: '#5A3D2B',
      microText: '#221C16',
      fgCutLight: '#F4EFE5',
      fgCutDark: '#221C16',
      watermark: 'rgba(180, 101, 72, 0.05)'
    },
    dark: {
      name: 'DARK',
      bg: '#17110C',
      ink: '#F4EFE5',
      primary: '#C57A5C',
      mid: '#D8A58F',
      soft: '#3A2A20',
      accent: '#E88866',
      accentAlt: '#7A4028',
      stone: '#2A2018',
      hairline: 'rgba(244, 239, 229, 0.20)',
      gridLine: 'rgba(216, 165, 143, 0.07)',
      circleFill: '#F4EFE5',
      circleRing: '#F4EFE5',
      slabFill: '#1C130D',
      sidebarBg: '#3A2418',
      sidebarText: '#F4EFE5',
      cornerBg: '#17110C',
      cornerText: '#F4EFE5',
      titlePrimary: '#F4EFE5',
      titleSecondary: '#D8A58F',
      titleAccent: '#E88866',
      subText: '#D8BFAE',
      microText: '#EFE3D5',
      fgCutLight: '#F4EFE5',
      fgCutDark: '#1B120C',
      watermark: 'rgba(216, 165, 143, 0.05)'
    }
  },

  // typography — literary serif, mixed-case, right-hand accent slice
  titleMode: 'text',
  titleText: 'Claude',
  titleFont: 'italic 600 176px Georgia, "Times New Roman", "Songti SC", serif',
  titleLetterSpacing: 2,
  titleH: 176,
  titleTop: 438,
  titleGap: 62,
  titleSplit: 0.22,
  wordmark: 'CLAUDE',
  eyebrow: 'A  M  B  E  R     S  C  R  I  B  E',
  cn: '暖  砂  书  记',
  cnSize: 56,
  subtitle: 'C  O  N  S  T  I  T  U  T  I  O  N  A  L     E  D  I  T  I  O  N',
  archive: 'CLAUDE ARCHIVE',
  modelLabel: 'MODEL // CLAUDE',
  tagline: 'THOUGHTFUL. HONEST. WARM.',
  sidebar: '—   A  M  B  E  R     S  C  R  I  B  E   —',
  sidebarFontSize: 20,
  cornerTop: '0 3',
  cornerBottom: 'C L A U D E',
  watermark: 'SCRIBE',
  watermarkSize: 300,
  ruleW: 640,

  // Big disc content: radiant starburst (Claude mark)
  circleMotif(g, c) {
    const s = c.r;
    const col = c.isDark ? '#3A2418' : '#F4EFE5';
    g.save();
    g.translate(c.cx, c.cy);
    const spin = TAU * c.p * 0.06;
    g.rotate(spin);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      const len = s * (i % 4 === 0 ? 0.9 : (i % 2 === 0 ? 0.74 : 0.56));
      const wid = s * (i % 4 === 0 ? 0.06 : 0.035);
      g.save();
      g.rotate(a);
      g.fillStyle = hexA(col, i % 2 === 0 ? 0.95 : 0.55);
      g.beginPath();
      g.moveTo(s * 0.1, -wid);
      g.lineTo(len, 0);
      g.lineTo(s * 0.1, wid);
      g.closePath();
      g.fill();
      g.restore();
    }
    g.beginPath();
    g.arc(0, 0, s * 0.2, 0, TAU);
    g.fillStyle = col;
    g.fill();
    g.beginPath();
    g.arc(0, 0, s * 0.13, 0, TAU);
    g.fillStyle = hexA(col, 0.25);
    g.fill();
    g.restore();
  },

  drawCrest(g, cx, cy, s, cMain, cAccent) {
    starShape(g, cx, cy, s, 8, cMain, 0.34);
    starShape(g, cx, cy, s * 0.42, 4, cAccent, 0.28);
  },

  // ruled book lines + drifting amber sparks
  backdropExtras(g, e) {
    g.save();
    for (let i = 0; i < 8; i++) {
      const y = 210 + i * 96 + Math.sin(TAU * e.p + i) * 4;
      g.fillStyle = hexA(e.theme.ink, e.isDark ? 0.07 : 0.06);
      g.fillRect(470, y, 720, 2);
    }
    const sparks = [
      [760, 520, 0.0], [860, 760, 0.35], [650, 880, 0.7], [980, 380, 0.5],
      [1560, 300, 0.2], [610, 300, 0.85], [700, 1080, 0.6]
    ];
    for (const [bx, by, off] of sparks) {
      const ph = (e.p + off) % 1;
      const a = Math.sin(Math.PI * ph) * (e.isDark ? 0.7 : 0.5);
      starShape(g, bx + Math.sin(TAU * (e.p + off)) * 8, by - ph * 50, 10 + (1 - ph) * 8, 4, hexA(e.theme.accent, a), 0.3);
    }
    g.restore();
  }
};
