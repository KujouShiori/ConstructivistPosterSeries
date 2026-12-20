// Gemini — TWIN STAR / 双子星序
// Typography: ultra-light, wide-tracked geometric sans, lowercase "gemini" + accent dot.
// Palette: porcelain white, periwinkle, violet, aurora pink, deep indigo ink.

function sparkle(g, cx, cy, s, color, thin) {
  g.save();
  g.translate(cx, cy);
  g.fillStyle = color;
  const k = thin ?? 0.2;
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
  id: 'gemini',
  folder: 'Gemini',
  portraits: [
    { file: 'portrait_a.png', label: '人物 01 · 轻提裙摆', reticle: { enabled: false } },
    { file: 'portrait_b.png', label: '人物 02 · 抱膝托腮', reticle: { enabled: false } }
  ],
  art: { x: 635, y: 286, w: 2060, h: 1159 },
  meta: {
    title: 'GEMINI // TWIN STAR — Constructivist Dynamic Poster (2K 60fps)',
    description: '【纯代码实时渲染】Gemini 双子星序 · 构成主义动态海报壁纸 (2K 60fps)\n原生 HTML5 Canvas 2D 渲染，人物立绘为静态 PNG（两位人物可在壁纸属性中切换，使用参考图角色）。\n\n✦ 核心特性：\n• 多屏零裁切自适应：兼容 16:9 / 16:10 / 21:9\n• 45° 昼夜扫屏切换：随真实时间 / 15s 自动循环 / 常驻昼、夜\n• 全背景系统音频响应 + 鼠标视差 + 点击几何涟漪\n• 双子主题：双星、双圆轨道、极光渐变、星屑\n• 人物立绘切换：轻提裙摆 / 抱膝托腮\n\n✦ 设计：瓷白 / 长春花蓝 / 极光粉紫，极细宽字距标题 gemini。',
    schemecolor: '0.35294117647058826 0.4470588235294118 0.9098039215686274',
    tags: ['Anime', 'Technology']
  },
  themes: {
    light: {
      name: 'LIGHT',
      bg: '#F6F7FB',
      ink: '#101731',
      primary: '#5A63E8',
      mid: '#A3AAFA',
      soft: '#DEE2FC',
      accent: '#7B7CFF',
      accentAlt: '#B15CE8',
      stone: '#E5E8F7',
      hairline: 'rgba(16, 23, 49, 0.20)',
      gridLine: 'rgba(16, 23, 49, 0.055)',
      circleFill: '#5A63E8',
      circleRing: '#101731',
      slabFill: '#101731',
      sidebarBg: '#5A63E8',
      sidebarText: '#F6F7FB',
      cornerBg: '#F6F7FB',
      cornerText: '#101731',
      titlePrimary: '#101731',
      titleSecondary: '#5A63E8',
      titleAccent: '#B15CE8',
      subText: '#3C4380',
      microText: '#101731',
      fgCutLight: '#F6F7FB',
      fgCutDark: '#101731',
      watermark: 'rgba(90, 99, 232, 0.05)'
    },
    dark: {
      name: 'DARK',
      bg: '#080B1E',
      ink: '#F1F3FF',
      primary: '#5E6AE8',
      mid: '#9BA2F0',
      soft: '#1B2048',
      accent: '#8B8CFF',
      accentAlt: '#C46BF0',
      stone: '#121736',
      hairline: 'rgba(241, 243, 255, 0.20)',
      gridLine: 'rgba(155, 162, 240, 0.07)',
      circleFill: '#F1F3FF',
      circleRing: '#F1F3FF',
      slabFill: '#0C1132',
      sidebarBg: '#1C2356',
      sidebarText: '#F1F3FF',
      cornerBg: '#080B1E',
      cornerText: '#F1F3FF',
      titlePrimary: '#F1F3FF',
      titleSecondary: '#A9AFFF',
      titleAccent: '#D18BFF',
      subText: '#C0C4F2',
      microText: '#E3E6FF',
      fgCutLight: '#F1F3FF',
      fgCutDark: '#0B1030',
      watermark: 'rgba(155, 162, 240, 0.05)'
    }
  },

  // typography — thin wide sans, lowercase, aurora accent slice
  titleMode: 'text',
  titleText: 'gemini',
  titleFont: '200 186px InterLocal, Arial, sans-serif',
  titleLetterSpacing: 16,
  titleH: 138,
  titleTop: 440,
  titleGap: 60,
  titleSplit: 0.28,
  titleTick: false,
  wordmark: 'GEMINI',
  eyebrow: 'T  W  I  N     S  T  A  R     A  R  C  H  I  V  E',
  cn: '双  子  星  序',
  cnSize: 50,
  subtitle: 'A  U  R  O  R  A     T  W  I  N  S',
  archive: 'GEMINI ARCHIVE',
  modelLabel: 'MODEL // GEMINI',
  tagline: 'CURIOUS. BRIGHT. IN TANDEM.',
  sidebar: '—   T  W  I  N     S  T  A  R   —',
  sidebarFontSize: 22,
  cornerTop: '0 4',
  cornerBottom: 'G E M I N I',
  watermark: 'AURORA',
  watermarkSize: 320,
  ruleW: 600,

  // Big disc: twin overlapping star halos
  circleMotif(g, c) {
    const s = c.r;
    const col = c.isDark ? '#1A2050' : '#F6F7FB';
    const col2 = c.isDark ? '#5E6AE8' : '#C7C9FF';
    g.save();
    g.translate(c.cx, c.cy);
    // twin orbital arcs
    g.save();
    g.rotate(Math.sin(TAU * c.p) * 0.08 - 0.3);
    g.strokeStyle = hexA(col, 0.55);
    g.lineWidth = 6;
    g.beginPath(); g.ellipse(0, 0, s * 0.86, s * 0.34, 0, 0, TAU); g.stroke();
    g.strokeStyle = hexA(col, 0.3);
    g.lineWidth = 3;
    g.beginPath(); g.ellipse(0, 0, s * 0.62, s * 0.86, 0.6, 0, TAU); g.stroke();
    g.restore();
    // two large sparkles (the twins)
    g.save();
    g.translate(-s * 0.24 + Math.sin(TAU * c.p) * 6, -s * 0.08);
    g.rotate(TAU * c.p * 0.15);
    sparkle(g, 0, 0, s * 0.5, col, 0.16);
    g.restore();
    g.save();
    g.translate(s * 0.28, s * 0.14 + Math.cos(TAU * c.p) * 6);
    g.rotate(-TAU * c.p * 0.12);
    sparkle(g, 0, 0, s * 0.42, col2, 0.16);
    g.restore();
    // small satellites
    for (let i = 0; i < 5; i++) {
      const a = TAU * (i / 5) + TAU * c.p * 0.2;
      sparkle(g, Math.cos(a) * s * 0.68, Math.sin(a) * s * 0.68, 8 + (i % 2) * 4, hexA(col, 0.8), 0.2);
    }
    g.restore();
  },

  drawCrest(g, cx, cy, s, cMain, cAccent) {
    sparkle(g, cx - s * 0.22, cy - s * 0.08, s * 0.95, cMain, 0.2);
    sparkle(g, cx + s * 0.36, cy + s * 0.28, s * 0.66, cAccent, 0.2);
  },

  // aurora ribbons + twin orbits behind the muse
  backdropExtras(g, e) {
    g.save();
    for (let k = 0; k < 3; k++) {
      g.beginPath();
      const y0 = 300 + k * 90;
      g.moveTo(420, y0);
      g.bezierCurveTo(720, y0 - 150 + k * 40, 900, y0 + 160, 1180, y0 - 20);
      g.strokeStyle = hexA(k === 1 ? e.theme.accentAlt : e.theme.accent, e.isDark ? 0.28 : 0.18);
      g.lineWidth = 60 - k * 14;
      g.lineCap = 'round';
      g.stroke();
    }
    // floating star dust
    const stars = [
      [640, 520, 0.0, 12], [820, 760, 0.4, 9], [700, 940, 0.7, 7], [980, 330, 0.55, 10],
      [1550, 260, 0.2, 14], [560, 380, 0.85, 8], [880, 1080, 0.6, 9]
    ];
    for (const [x, y, off, sz] of stars) {
      const ph = (e.p + off) % 1;
      const a = Math.sin(Math.PI * ph) * (e.isDark ? 0.85 : 0.6);
      sparkle(g, x, y - ph * 40, sz, hexA(e.theme.accentAlt, a), 0.18);
    }
    g.restore();
  }
};
