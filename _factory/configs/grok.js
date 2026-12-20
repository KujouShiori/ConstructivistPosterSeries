// Grok — BLACK SUN / 逆光观测
// Typography: heavy italic sans, tight, acid-lime accent slice.
// Palette: black, bone white, graphite, acid lime.

module.exports = {
  id: 'grok',
  folder: 'Grok',
  portraits: [
    { file: 'portrait_a.png', label: '人物 01 · 轻提裙摆', reticle: { enabled: false } },
    { file: 'portrait_b.png', label: '人物 02 · 坐姿托腮', reticle: { enabled: false } }
  ],
  art: { x: 635, y: 286, w: 2060, h: 1159 },
  meta: {
    title: 'GROK // BLACK SUN — Constructivist Dynamic Poster (2K 60fps)',
    description: '【纯代码实时渲染】Grok 逆光观测 · 构成主义动态海报壁纸 (2K 60fps)\n原生 HTML5 Canvas 2D 渲染，人物立绘为静态 PNG（两位人物可在壁纸属性中切换，使用参考图角色）。\n\n✦ 核心特性：\n• 多屏零裁切自适应：兼容 16:9 / 16:10 / 21:9\n• 45° 昼夜扫屏切换：随真实时间 / 15s 自动循环 / 常驻昼、夜\n• 全背景系统音频响应 + 鼠标视差 + 点击几何涟漪\n• 逆光主题：黑色日环、扫描线、X 形准星、绯红高光\n• 人物立绘切换：轻提裙摆 / 坐姿托腮\n\n✦ 设计：骨白 / 石墨黑 / 绯红，粗斜体标题 GROK。',
    schemecolor: '0.7725490196078432 0.2196078431372549 0.2901960784313726',
    tags: ['Anime', 'Technology']
  },
  themes: {
    light: {
      name: 'LIGHT',
      bg: '#F2EFEA',
      ink: '#141010',
      primary: '#6E1F26',
      mid: '#B98A8A',
      soft: '#E8D9D4',
      accent: '#C5384A',
      accentAlt: '#3A1216',
      stone: '#E5DCD3',
      hairline: 'rgba(20, 16, 16, 0.22)',
      gridLine: 'rgba(20, 16, 16, 0.065)',
      circleFill: '#6E1F26',
      circleRing: '#141010',
      slabFill: '#141010',
      sidebarBg: '#6E1F26',
      sidebarText: '#F2EFEA',
      cornerBg: '#F2EFEA',
      cornerText: '#141010',
      titlePrimary: '#141010',
      titleSecondary: '#6E1F26',
      titleAccent: '#C5384A',
      subText: '#4D2A2A',
      microText: '#141010',
      fgCutLight: '#F2EFEA',
      fgCutDark: '#141010',
      watermark: 'rgba(110, 31, 38, 0.05)'
    },
    dark: {
      name: 'DARK',
      bg: '#0C0809',
      ink: '#F5EDE8',
      primary: '#8E2B33',
      mid: '#C78F8B',
      soft: '#2A1619',
      accent: '#E05063',
      accentAlt: '#431519',
      stone: '#1A1112',
      hairline: 'rgba(245, 237, 232, 0.20)',
      gridLine: 'rgba(199, 143, 139, 0.07)',
      circleFill: '#F5EDE8',
      circleRing: '#F5EDE8',
      slabFill: '#130B0C',
      sidebarBg: '#2B1215',
      sidebarText: '#F5EDE8',
      cornerBg: '#0C0809',
      cornerText: '#F5EDE8',
      titlePrimary: '#F5EDE8',
      titleSecondary: '#D2A19D',
      titleAccent: '#E05063',
      subText: '#D5B5B0',
      microText: '#EFE0DC',
      fgCutLight: '#F5EDE8',
      fgCutDark: '#170D0E',
      watermark: 'rgba(199, 143, 139, 0.05)'
    }
  },

  // typography — heavy italic, tight tracking, acid accent
  titleMode: 'text',
  titleText: 'GROK',
  titleFont: 'italic 900 196px InterLocal, Arial, sans-serif',
  titleLetterSpacing: -6,
  titleH: 148,
  titleTop: 432,
  titleGap: 64,
  titleSplit: 0.3,
  titleTick: false,
  wordmark: 'GROK',
  eyebrow: 'B  L  A  C  K     S  U  N     O  B  S  E  R  V  A  T  O  R  Y',
  cn: '逆  光  观  测',
  cnSize: 52,
  subtitle: 'O  B  S  E  R  V  E  .     Q  U  E  S  T  I  O  N  .     B  E  Y  O  N  D  .',
  archive: 'GROK ARCHIVE',
  modelLabel: 'MODEL // GROK',
  tagline: 'REBEL. PROBE. BEYOND.',
  sidebar: '—   B  L  A  C  K     S  U  N   —',
  sidebarFontSize: 20,
  cornerTop: '0 5',
  cornerBottom: 'G R O K',
  watermark: 'BEYOND',
  watermarkSize: 300,
  ruleW: 560,

  // Big disc: black sun / event horizon with X reticle
  circleMotif(g, c) {
    const s = c.r;
    const col = c.isDark ? '#111111' : '#F2F0EB';
    const acc = c.isDark ? '#E05063' : '#C5384A';
    g.save();
    g.translate(c.cx, c.cy);
    // eclipse corona
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(0, 0, s * (0.62 + i * 0.12), 0, TAU);
      g.strokeStyle = hexA(col, 0.35 - i * 0.09);
      g.lineWidth = 2.5;
      g.stroke();
    }
    // dark disc
    g.beginPath();
    g.arc(0, 0, s * 0.55, 0, TAU);
    g.fillStyle = hexA(col, 0.95);
    g.fill();
    // accretion arcs
    g.save();
    g.rotate(TAU * c.p * 0.25);
    g.strokeStyle = acc;
    g.lineWidth = 6;
    g.beginPath();
    g.arc(0, 0, s * 0.64, -0.9, 0.35);
    g.stroke();
    g.beginPath();
    g.arc(0, 0, s * 0.64, Math.PI - 0.9, Math.PI + 0.35);
    g.stroke();
    g.restore();
    // big X
    g.strokeStyle = hexA(col, 0.85);
    g.lineWidth = 12;
    g.lineCap = 'square';
    const k = s * 0.34;
    g.beginPath();
    g.moveTo(-k, -k); g.lineTo(k, k);
    g.moveTo(k, -k); g.lineTo(-k, k);
    g.stroke();
    g.fillStyle = acc;
    g.beginPath();
    g.arc(0, 0, s * 0.06, 0, TAU);
    g.fill();
    g.restore();
  },

  drawCrest(g, cx, cy, s, cMain, cAccent) {
    g.save();
    g.translate(cx, cy);
    g.strokeStyle = cMain;
    g.lineWidth = Math.max(2, s * 0.2);
    g.lineCap = 'square';
    g.beginPath();
    g.moveTo(-s * 0.8, -s * 0.8); g.lineTo(s * 0.8, s * 0.8);
    g.moveTo(s * 0.8, -s * 0.8); g.lineTo(-s * 0.8, s * 0.8);
    g.stroke();
    g.fillStyle = cAccent;
    g.beginPath();
    g.arc(0, 0, s * 0.18, 0, TAU);
    g.fill();
    g.restore();
  },

  // scanlines + glitch bars + lime sparks
  backdropExtras(g, e) {
    g.save();
    g.globalAlpha = e.isDark ? 0.5 : 0.35;
    g.strokeStyle = hexA(e.theme.ink, 0.12);
    g.lineWidth = 1;
    for (let y = 60; y < e.VH; y += 7) {
      g.beginPath();
      g.moveTo(0, y); g.lineTo(e.VW - 212, y);
      g.stroke();
    }
    g.globalAlpha = 1;
    // glitch bars drifting
    for (let i = 0; i < 5; i++) {
      const ph = (e.p + i * 0.19) % 1;
      const y = 220 + i * 190 + Math.sin(TAU * ph) * 20;
      const w = 160 + (i % 3) * 90;
      g.fillStyle = hexA(e.theme.accent, 0.5 - ph * 0.3);
      g.fillRect(520 + ((i * 173) % 300), y, w, 3);
    }
    // X marks
    const xs = [[640, 420, 0.1], [880, 760, 0.45], [740, 980, 0.7], [1540, 300, 0.25], [600, 820, 0.9]];
    for (const [x, y, off] of xs) {
      const a = Math.sin(Math.PI * ((e.p + off) % 1)) * (e.isDark ? 0.75 : 0.5);
      g.strokeStyle = hexA(e.theme.accent, a);
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(x - 9, y - 9); g.lineTo(x + 9, y + 9);
      g.moveTo(x + 9, y - 9); g.lineTo(x - 9, y + 9);
      g.stroke();
    }
    g.restore();
  }
};
