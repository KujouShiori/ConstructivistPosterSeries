// KIMI — MOONSHOT / 月之暗面
// Typography: wide-tracked serif caps "KIMI" with a violet accent slice.
// Palette: night navy, silver white, moon violet. Motif: crescent moon + star orbit.

function kimiSpark(g, cx, cy, s, color) {
  g.save();
  g.translate(cx, cy);
  g.fillStyle = color;
  const k = 0.22;
  g.beginPath();
  g.moveTo(0, -s);
  g.quadraticCurveTo(k * s, -k * s, s, 0);
  g.quadraticCurveTo(k * s, k * s, 0, s);
  g.quadraticCurveTo(-k * s, k * s, -s, 0);
  g.quadraticCurveTo(-k * s, -k * s, 0, -s);
  g.closePath();
  g.fill();
  g.restore();
}

module.exports = {
  id: 'kimi',
  folder: 'Kimi',
  portraits: [
    { file: 'portrait_a.png', label: '人物 01 · 抱膝托腮', reticle: { enabled: false } },
    { file: 'portrait_b.png', label: '人物 02 · 侧坐托腮', reticle: { enabled: false } }
  ],
  art: { x: 635, y: 286, w: 2060, h: 1159 },
  meta: {
    title: 'KIMI // MOONSHOT — Constructivist Dynamic Poster (2K 60fps)',
    description: '【纯代码实时渲染】Kimi 月之暗面 · 构成主义动态海报壁纸 (2K 60fps)\n原生 HTML5 Canvas 2D 渲染，人物立绘为静态 PNG（两位人物可在壁纸属性中切换，使用参考图角色）。\n\n✦ 核心特性：\n• 多屏零裁切自适应：兼容 16:9 / 16:10 / 21:9\n• 45° 昼夜扫屏切换：随真实时间 / 15s 自动循环 / 常驻昼、夜\n• 全背景系统音频响应 + 鼠标视差 + 点击几何涟漪\n• 月之暗面主题：月牙、星轨、星屑、月相\n• 人物立绘切换：抱膝托腮 / 侧坐托腮\n\n✦ 设计：夜蓝 / 银白 / 月紫，宽字距衬线标题 KIMI。',
    schemecolor: '0.41568627450980394 0.3607843137254902 0.9411764705882353',
    tags: ['Anime', 'Technology']
  },
  themes: {
    light: {
      name: 'LIGHT',
      bg: '#F4F3FA',
      ink: '#0C0B22',
      primary: '#3B3691',
      mid: '#A09BDD',
      soft: '#DFDCF6',
      accent: '#6A5CF0',
      accentAlt: '#17154A',
      stone: '#E6E3F6',
      hairline: 'rgba(12, 11, 34, 0.20)',
      gridLine: 'rgba(12, 11, 34, 0.06)',
      circleFill: '#2C2870',
      circleRing: '#0C0B22',
      slabFill: '#0C0B22',
      sidebarBg: '#2A2668',
      sidebarText: '#F4F3FA',
      cornerBg: '#F4F3FA',
      cornerText: '#0C0B22',
      titlePrimary: '#0C0B22',
      titleSecondary: '#3B3691',
      titleAccent: '#6A5CF0',
      subText: '#2E2A72',
      microText: '#0C0B22',
      fgCutLight: '#F4F3FA',
      fgCutDark: '#0C0B22',
      watermark: 'rgba(59, 54, 145, 0.05)'
    },
    dark: {
      name: 'DARK',
      bg: '#06061A',
      ink: '#F0EEFF',
      primary: '#4E49C0',
      mid: '#A7A1F0',
      soft: '#17163F',
      accent: '#8B7DFF',
      accentAlt: '#221E5E',
      stone: '#0F0E31',
      hairline: 'rgba(240, 238, 255, 0.20)',
      gridLine: 'rgba(167, 161, 240, 0.07)',
      circleFill: '#F0EEFF',
      circleRing: '#F0EEFF',
      slabFill: '#0A0927',
      sidebarBg: '#14123F',
      sidebarText: '#F0EEFF',
      cornerBg: '#06061A',
      cornerText: '#F0EEFF',
      titlePrimary: '#F0EEFF',
      titleSecondary: '#A9A4FF',
      titleAccent: '#8B7DFF',
      subText: '#BDB8EF',
      microText: '#DDD9FF',
      fgCutLight: '#F0EEFF',
      fgCutDark: '#0A0927',
      watermark: 'rgba(167, 161, 240, 0.05)'
    }
  },

  // typography — wide-tracked serif caps
  titleMode: 'text',
  titleText: 'KIMI',
  titleFont: '500 190px Georgia, "Times New Roman", serif',
  titleLetterSpacing: 16,
  titleH: 142,
  titleTop: 438,
  titleGap: 60,
  titleSplit: 0.28,
  titleTick: false,
  wordmark: 'KIMI',
  eyebrow: 'M  O  O  N  S  H  O  T     A  R  C  H  I  V  E',
  cn: '月  之  暗  面',
  cnSize: 52,
  subtitle: 'T  O     T  H  E     M  O  O  N     A  N  D     B  E  Y  O  N  D',
  archive: 'KIMI ARCHIVE',
  modelLabel: 'MODEL // KIMI',
  tagline: 'EXPLORE. LONG HORIZON. BEYOND.',
  sidebar: '—   M  O  O  N  S  H  O  T   —',
  sidebarFontSize: 20,
  cornerTop: '0 9',
  cornerBottom: 'K  I  M  I',
  watermark: 'MOON',
  watermarkSize: 320,
  ruleW: 620,

  // Big disc: crescent moon, star orbits, sparkles
  circleMotif(g, c) {
    const s = c.r;
    const col = c.isDark ? '#1C1A55' : '#F4F2FA';
    const acc = c.isDark ? '#8B7DFF' : '#B7AEFF';
    g.save();
    g.translate(c.cx, c.cy);
    g.strokeStyle = hexA(col, 0.28);
    g.lineWidth = 2;
    g.beginPath(); g.arc(0, 0, s * 0.88, 0, TAU); g.stroke();
    g.save();
    g.rotate(-TAU * c.p * 0.06);
    g.strokeStyle = hexA(acc, 0.75);
    g.lineWidth = 3;
    g.beginPath(); g.arc(0, 0, s * 0.93, -0.7, 0.2); g.stroke();
    g.beginPath(); g.arc(0, 0, s * 0.93, Math.PI - 0.7, Math.PI + 0.2); g.stroke();
    g.restore();
    g.save();
    g.rotate(0.35);
    g.strokeStyle = hexA(col, 0.3);
    g.lineWidth = 2;
    g.beginPath(); g.ellipse(0, 0, s * 0.78, s * 0.3, 0, 0, TAU); g.stroke();
    g.restore();
    // crescent
    g.fillStyle = col;
    g.beginPath(); g.arc(-s * 0.08, -s * 0.02, s * 0.46, 0, TAU); g.fill();
    g.fillStyle = c.theme.circleFill;
    g.beginPath(); g.arc(s * 0.1, -s * 0.1, s * 0.4, 0, TAU); g.fill();
    // stars
    const stars = [[0.38, -0.34, 10], [0.5, 0.28, 7], [-0.4, 0.42, 6], [-0.55, -0.28, 5], [0.08, 0.52, 4]];
    for (const [x, y, sz] of stars) kimiSpark(g, x * s, y * s, sz, hexA(acc, 0.95));
    g.restore();
  },

  drawCrest(g, cx, cy, s, cMain, cAccent) {
    g.save();
    g.translate(cx, cy);
    g.strokeStyle = cMain;
    g.lineWidth = Math.max(2, s * 0.22);
    g.lineCap = 'round';
    g.beginPath();
    g.arc(0, 0, s * 0.72, Math.PI * 0.15, Math.PI * 1.35);
    g.stroke();
    kimiSpark(g, s * 0.45, -s * 0.25, s * 0.42, cAccent);
    g.restore();
  },

  // drifting stars and crescent arcs
  backdropExtras(g, e) {
    g.save();
    const stars = [
      [640, 420, 0.0, 14], [830, 760, 0.3, 9], [720, 1010, 0.6, 7],
      [980, 600, 0.45, 6], [1540, 300, 0.2, 10], [620, 860, 0.8, 5]
    ];
    for (const [x, y, off, sz] of stars) {
      const ph = (e.p + off) % 1;
      const a = Math.sin(Math.PI * ph) * (e.isDark ? 0.7 : 0.5);
      kimiSpark(g, x + Math.sin(TAU * (e.p + off)) * 8, y - ph * 40, sz, hexA(e.theme.accent, a));
    }
    g.strokeStyle = hexA(e.theme.accent, e.isDark ? 0.28 : 0.2);
    g.lineWidth = 3;
    g.beginPath(); g.arc(680, 360, 46, Math.PI * 0.35, Math.PI * 1.5); g.stroke();
    g.beginPath(); g.arc(1510, 880, 64, Math.PI * 0.2, Math.PI * 1.25); g.stroke();
    g.beginPath(); g.arc(900, 300, 24, Math.PI * 0.4, Math.PI * 1.4); g.stroke();
    g.restore();
  }
};
