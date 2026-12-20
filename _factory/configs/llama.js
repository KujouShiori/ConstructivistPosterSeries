// Llama — OPEN HERD / 开源牧星
// Typography: rounded heavy lowercase sans ("llama") with soft tracking and a cobalt accent slice.
// Palette: porcelain white, Meta cobalt, sky blue, deep navy ink.

function infinityPath(g, cx, cy, s, lineW, color) {
  g.save();
  g.translate(cx, cy);
  g.strokeStyle = color;
  g.lineWidth = lineW;
  g.lineCap = 'round';
  g.beginPath();
  // two mirrored loops forming an infinity symbol
  g.moveTo(0, 0);
  g.bezierCurveTo(-s * 0.35, -s * 0.62, -s * 1.0, -s * 0.5, -s * 1.0, 0);
  g.bezierCurveTo(-s * 1.0, s * 0.5, -s * 0.35, s * 0.62, 0, 0);
  g.bezierCurveTo(s * 0.35, -s * 0.62, s * 1.0, -s * 0.5, s * 1.0, 0);
  g.bezierCurveTo(s * 1.0, s * 0.5, s * 0.35, s * 0.62, 0, 0);
  g.stroke();
  g.restore();
}

function cloudPuff(g, cx, cy, s, color) {
  g.save();
  g.translate(cx, cy);
  g.fillStyle = color;
  g.beginPath();
  g.arc(-s * 0.55, s * 0.1, s * 0.42, 0, TAU);
  g.arc(0, -s * 0.12, s * 0.55, 0, TAU);
  g.arc(s * 0.58, s * 0.12, s * 0.4, 0, TAU);
  g.rect(-s * 0.55, s * 0.1, s * 1.13, s * 0.42);
  g.fill();
  g.restore();
}

module.exports = {
  id: 'llama',
  folder: 'Llama',
  portraits: [
    { file: 'portrait_a.png', label: '人物 01 · 双手祈愿', reticle: { enabled: false } },
    { file: 'portrait_b.png', label: '人物 02 · 跪姿提裙', reticle: { enabled: false } }
  ],
  art: { x: 635, y: 286, w: 2060, h: 1159 },
  meta: {
    title: 'LLAMA // OPEN HERD — Constructivist Dynamic Poster (2K 60fps)',
    description: '【纯代码实时渲染】Llama 开源牧星 · 构成主义动态海报壁纸 (2K 60fps)\n原生 HTML5 Canvas 2D 渲染，人物立绘为静态 PNG（两位人物可在壁纸属性中切换，按参考画风本地生成）。\n\n✦ 核心特性：\n• 多屏零裁切自适应：兼容 16:9 / 16:10 / 21:9\n• 45° 昼夜扫屏切换：随真实时间 / 15s 自动循环 / 常驻昼、夜\n• 全背景系统音频响应 + 鼠标视差 + 点击几何涟漪\n• 开源主题：无限环、云朵、轨道粒子、钴蓝渐变\n• 人物立绘切换：双手祈愿 / 跪姿提裙\n\n✦ 设计：瓷白 / 钴蓝 / 天青，圆润小写标题 llama。',
    schemecolor: '0.09411764705882353 0.5058823529411764 0.984313725490196',
    tags: ['Anime', 'Technology']
  },
  themes: {
    light: {
      name: 'LIGHT',
      bg: '#F2F6FD',
      ink: '#0B2145',
      primary: '#1A74E8',
      mid: '#8CB9F5',
      soft: '#D7E6FC',
      accent: '#0A88FF',
      accentAlt: '#0A3E8E',
      stone: '#E1EBFA',
      hairline: 'rgba(11, 33, 69, 0.20)',
      gridLine: 'rgba(11, 33, 69, 0.06)',
      circleFill: '#1A74E8',
      circleRing: '#0B2145',
      slabFill: '#0B2145',
      sidebarBg: '#1A74E8',
      sidebarText: '#F2F6FD',
      cornerBg: '#F2F6FD',
      cornerText: '#0B2145',
      titlePrimary: '#0B2145',
      titleSecondary: '#1A74E8',
      titleAccent: '#0A88FF',
      subText: '#1E4278',
      microText: '#0B2145',
      fgCutLight: '#F2F6FD',
      fgCutDark: '#0B2145',
      watermark: 'rgba(26, 116, 232, 0.05)'
    },
    dark: {
      name: 'DARK',
      bg: '#06142B',
      ink: '#EAF3FF',
      primary: '#2379EE',
      mid: '#84B6F7',
      soft: '#102B54',
      accent: '#3D9BFF',
      accentAlt: '#12427F',
      stone: '#0B2043',
      hairline: 'rgba(234, 243, 255, 0.20)',
      gridLine: 'rgba(132, 182, 247, 0.07)',
      circleFill: '#EAF3FF',
      circleRing: '#EAF3FF',
      slabFill: '#071A39',
      sidebarBg: '#0E3470',
      sidebarText: '#EAF3FF',
      cornerBg: '#06142B',
      cornerText: '#EAF3FF',
      titlePrimary: '#EAF3FF',
      titleSecondary: '#8DC0FC',
      titleAccent: '#4DA6FF',
      subText: '#B6D1F5',
      microText: '#D9E8FC',
      fgCutLight: '#EAF3FF',
      fgCutDark: '#08193A',
      watermark: 'rgba(132, 182, 247, 0.05)'
    }
  },

  // typography — rounded heavy lowercase, wide-ish tracking, cobalt accent slice
  titleMode: 'text',
  titleText: 'llama',
  titleFont: '800 196px "Arial Rounded MT Bold", InterLocal, Arial, sans-serif',
  titleLetterSpacing: 2,
  titleH: 148,
  titleTop: 432,
  titleGap: 64,
  titleSplit: 0.3,
  titleTick: false,
  wordmark: 'LLAMA',
  eyebrow: 'O  P  E  N     H  E  R  D     A  R  C  H  I  V  E',
  cn: '开  源  牧  星',
  cnSize: 52,
  subtitle: 'O  P  E  N     W  E  I  G  H  T  S     F  O  R     A  L  L',
  archive: 'LLAMA ARCHIVE',
  modelLabel: 'MODEL // LLAMA',
  tagline: 'OPEN. LOCAL. COMMUNITY.',
  sidebar: '—   O  P  E  N     H  E  R  D   —',
  sidebarFontSize: 22,
  cornerTop: '0 6',
  cornerBottom: 'L L A M A',
  watermark: 'OPEN',
  watermarkSize: 320,
  ruleW: 620,

  // Big disc: infinity ring + orbiting cloud puffs
  circleMotif(g, c) {
    const s = c.r;
    const col = c.isDark ? '#0E356F' : '#F2F6FD';
    const col2 = c.isDark ? '#3D9BFF' : '#B7D8FF';
    g.save();
    g.translate(c.cx, c.cy);
    // orbit rings
    g.save();
    g.rotate(Math.sin(TAU * c.p) * 0.12 - 0.25);
    g.strokeStyle = hexA(col, 0.32);
    g.lineWidth = 2.5;
    g.beginPath(); g.ellipse(0, 0, s * 0.86, s * 0.28, 0, 0, TAU); g.stroke();
    g.restore();
    g.save();
    g.rotate(Math.cos(TAU * c.p) * 0.12 + 0.9);
    g.strokeStyle = hexA(col, 0.24);
    g.lineWidth = 2;
    g.beginPath(); g.ellipse(0, 0, s * 0.62, s * 0.9, 0, 0, TAU); g.stroke();
    g.restore();
    // cloud puffs
    cloudPuff(g, -s * 0.44 + Math.sin(TAU * c.p) * 4, s * 0.42, s * 0.2, hexA(col, 0.55));
    cloudPuff(g, s * 0.46, -s * 0.5 + Math.cos(TAU * c.p) * 4, s * 0.15, hexA(col, 0.4));
    // infinity ring
    const glow = 1 + c.bassBoost * 0.05;
    infinityPath(g, 0, 0, s * 0.6 * glow, s * 0.12, col);
    infinityPath(g, 0, 0, s * 0.6 * glow, s * 0.045, col2);
    // orbit dots
    for (let i = 0; i < 3; i++) {
      const a = TAU * (i / 3) + TAU * c.p * 0.2;
      g.beginPath();
      g.arc(Math.cos(a) * s * 0.76, Math.sin(a) * s * 0.76, 6 + i * 2, 0, TAU);
      g.fillStyle = hexA(col, 0.75);
      g.fill();
    }
    g.restore();
  },

  drawCrest(g, cx, cy, s, cMain, cAccent) {
    infinityPath(g, cx, cy, s * 0.78, Math.max(2, s * 0.2), cMain);
    g.fillStyle = cAccent;
    g.beginPath();
    g.arc(cx + s * 0.56, cy - s * 0.42, s * 0.15, 0, TAU);
    g.fill();
  },

  // fluffy cloud watermarks + orbiting dots
  backdropExtras(g, e) {
    g.save();
    cloudPuff(g, 600 + Math.sin(TAU * e.p) * 10, 560, 52, hexA(e.theme.ink, e.isDark ? 0.05 : 0.045));
    cloudPuff(g, 760, 900 + Math.cos(TAU * e.p) * 8, 38, hexA(e.theme.ink, e.isDark ? 0.05 : 0.045));
    cloudPuff(g, 1560, 280, 46, hexA(e.theme.ink, e.isDark ? 0.06 : 0.05));
    cloudPuff(g, 880, 300, 30, hexA(e.theme.accent, e.isDark ? 0.12 : 0.1));
    const dots = [[640, 420, 0.0], [880, 760, 0.3], [720, 1000, 0.6], [980, 640, 0.45], [1560, 380, 0.2], [840, 960, 0.8]];
    for (const [x, y, off] of dots) {
      const ph = (e.p + off) % 1;
      const a = Math.sin(Math.PI * ph) * (e.isDark ? 0.7 : 0.5);
      g.beginPath();
      g.arc(x + Math.sin(TAU * (e.p + off)) * 10, y - ph * 44, 5 + (1 - ph) * 5, 0, TAU);
      g.fillStyle = hexA(e.theme.accent, a);
      g.fill();
    }
    g.restore();
  }
};
