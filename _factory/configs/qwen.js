// Qwen — CLOUD QUERY / 千问云章
// Typography: Chinese calligraphic brush title (KaiTi) — the only CJK hero title of the series.
// Palette: warm porcelain, wisteria violet, cloud blue, deep indigo.

function cloudCurl(g, cx, cy, s, color, width) {
  g.save();
  g.translate(cx, cy);
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(0, 0, s, Math.PI * 0.1, Math.PI * 1.35);
  g.arc(-s * 0.15, s * 0.05, s * 0.42, Math.PI * 0.35, Math.PI * 1.5);
  g.stroke();
  g.beginPath();
  g.arc(0, 0, s * 1.5, Math.PI * 1.0, Math.PI * 1.45);
  g.stroke();
  g.restore();
}

module.exports = {
  id: 'qwen',
  folder: 'Qwen',
  portraits: [
    { file: 'portrait_a.png', label: '人物 01 · 轻提裙摆', reticle: { enabled: false } },
    { file: 'portrait_b.png', label: '人物 02 · 抱膝托腮', reticle: { enabled: false } }
  ],
  art: { x: 635, y: 286, w: 2060, h: 1159 },
  meta: {
    title: 'QWEN // CLOUD QUERY — Constructivist Dynamic Poster (2K 60fps)',
    description: '【纯代码实时渲染】Qwen 千问云章 · 构成主义动态海报壁纸 (2K 60fps)\n原生 HTML5 Canvas 2D 渲染，人物立绘为静态 PNG（两位人物可在壁纸属性中切换，使用参考图角色）。\n\n✦ 核心特性：\n• 多屏零裁切自适应：兼容 16:9 / 16:10 / 21:9\n• 45° 昼夜扫屏切换：随真实时间 / 15s 自动循环 / 常驻昼、夜\n• 全背景系统音频响应 + 鼠标视差 + 点击几何涟漪\n• 千问主题：Q 形旋环、祥云卷纹、星点；中文书法体主标题「通义千问」\n• 人物立绘切换：轻提裙摆 / 抱膝托腮\n\n✦ 设计：瓷白 / 紫藤 / 云蓝，书法体中文标题，英文小字标注。',
    schemecolor: '0.3843137254901961 0.30196078431372547 0.8588235294117647',
    tags: ['Anime', 'Technology']
  },
  themes: {
    light: {
      name: 'LIGHT',
      bg: '#F6F3FD',
      ink: '#161233',
      primary: '#5B4CDB',
      mid: '#A99FF0',
      soft: '#E3DEF9',
      accent: '#7C5CFF',
      accentAlt: '#2A1B7A',
      stone: '#E9E5F8',
      hairline: 'rgba(22, 18, 51, 0.20)',
      gridLine: 'rgba(22, 18, 51, 0.06)',
      circleFill: '#5B4CDB',
      circleRing: '#161233',
      slabFill: '#161233',
      sidebarBg: '#5B4CDB',
      sidebarText: '#F6F3FD',
      cornerBg: '#F6F3FD',
      cornerText: '#161233',
      titlePrimary: '#161233',
      titleSecondary: '#5B4CDB',
      titleAccent: '#7C5CFF',
      subText: '#3C2E83',
      microText: '#161233',
      fgCutLight: '#F6F3FD',
      fgCutDark: '#161233',
      watermark: 'rgba(91, 76, 219, 0.05)'
    },
    dark: {
      name: 'DARK',
      bg: '#0B0920',
      ink: '#F2EFFF',
      primary: '#6A59E8',
      mid: '#AFA4F4',
      soft: '#1E1848',
      accent: '#9B7CFF',
      accentAlt: '#2E207A',
      stone: '#120F30',
      hairline: 'rgba(242, 239, 255, 0.20)',
      gridLine: 'rgba(175, 164, 244, 0.07)',
      circleFill: '#F2EFFF',
      circleRing: '#F2EFFF',
      slabFill: '#080619',
      sidebarBg: '#1F1857',
      sidebarText: '#F2EFFF',
      cornerBg: '#0B0920',
      cornerText: '#F2EFFF',
      titlePrimary: '#F2EFFF',
      titleSecondary: '#B5A8FF',
      titleAccent: '#B18CFF',
      subText: '#C7BEEF',
      microText: '#E5DFFF',
      fgCutLight: '#F2EFFF',
      fgCutDark: '#0D0A26',
      watermark: 'rgba(175, 164, 244, 0.05)'
    }
  },

  // typography — Chinese calligraphic hero title, with Latin micro-labels
  titleMode: 'text',
  titleText: '通义千问',
  titleFont: '600 168px "STKaiti", "KaiTi", "Kaiti SC", "Microsoft YaHei", serif',
  titleLetterSpacing: 10,
  titleH: 164,
  titleTop: 436,
  titleGap: 66,
  titleSplit: 0.3,
  titleTick: false,
  wordmark: 'QWEN',
  eyebrow: 'Q  W  E  N     A  R  C  H  I  V  E',
  cn: '千  问  云  章',
  cnSize: 50,
  subtitle: 'T  H  O  U  S  A  N  D     Q  U  E  S  T  I  O  N  S',
  archive: 'QWEN ARCHIVE',
  modelLabel: 'MODEL // QWEN',
  tagline: 'ASK. REASON. CREATE.',
  sidebar: '—   T  H  O  U  S  A  N  D     Q  U  E  S  T  I  O  N  S   —',
  sidebarFontSize: 17,
  cornerTop: '0 7',
  cornerBottom: 'Q W E N',
  watermark: 'QWEN',
  watermarkSize: 320,
  ruleW: 640,

  // Big disc: Q-shaped swirl + cloud scrolls
  circleMotif(g, c) {
    const s = c.r;
    const col = c.isDark ? '#2B1E7C' : '#F6F3FD';
    const col2 = c.isDark ? '#6A59E8' : '#C9BFFF';
    g.save();
    g.translate(c.cx, c.cy);
    // orbit hairlines
    g.strokeStyle = hexA(col, 0.28);
    g.lineWidth = 2.5;
    g.beginPath(); g.arc(0, 0, s * 0.88, 0, TAU); g.stroke();
    g.save();
    g.rotate(TAU * c.p * 0.1);
    g.strokeStyle = hexA(col, 0.5);
    g.lineWidth = 4;
    g.beginPath(); g.arc(0, 0, s * 0.94, -0.6, 0.25); g.stroke();
    g.beginPath(); g.arc(0, 0, s * 0.94, Math.PI - 0.6, Math.PI + 0.25); g.stroke();
    g.restore();
    // Q ring with a gap at the lower right
    g.strokeStyle = col;
    g.lineWidth = s * 0.15;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(0, -s * 0.03, s * 0.56, -Math.PI * 0.08, Math.PI * 0.78, true);
    g.stroke();
    // inner echo ring
    g.strokeStyle = col2;
    g.lineWidth = s * 0.06;
    g.beginPath();
    g.arc(0, -s * 0.03, s * 0.38, Math.PI * 0.25, Math.PI * 1.1, true);
    g.stroke();
    // Q tail
    g.strokeStyle = col;
    g.lineWidth = s * 0.14;
    const tailSwing = Math.sin(TAU * c.p) * 0.03;
    g.beginPath();
    g.moveTo(s * (0.3 + tailSwing), s * (0.28 + tailSwing));
    g.lineTo(s * (0.68 + tailSwing), s * (0.66 + tailSwing));
    g.stroke();
    // core dot + swirl center
    g.fillStyle = col2;
    g.beginPath();
    g.arc(0, -s * 0.03, s * 0.07, 0, TAU);
    g.fill();
    // cloud scrolls
    cloudCurl(g, -s * 0.56, s * 0.5, s * 0.12, hexA(col, 0.7), 4);
    cloudCurl(g, s * 0.58, -s * 0.45, s * 0.1, hexA(col2, 0.9), 3.5);
    g.restore();
  },

  drawCrest(g, cx, cy, s, cMain, cAccent) {
    g.save();
    g.translate(cx, cy);
    g.strokeStyle = cMain;
    g.lineWidth = Math.max(2, s * 0.22);
    g.lineCap = 'round';
    g.beginPath();
    g.arc(0, 0, s * 0.72, -Math.PI * 0.1, Math.PI * 0.86, true);
    g.stroke();
    g.beginPath();
    g.moveTo(s * 0.38, s * 0.36);
    g.lineTo(s * 0.9, s * 0.86);
    g.stroke();
    g.fillStyle = cAccent;
    g.beginPath();
    g.arc(0, 0, s * 0.16, 0, TAU);
    g.fill();
    g.restore();
  },

  // drifting cloud curls + star embers
  backdropExtras(g, e) {
    g.save();
    cloudCurl(g, 610, 590 + Math.sin(TAU * e.p) * 8, 42, hexA(e.theme.primary, e.isDark ? 0.28 : 0.22), 3);
    cloudCurl(g, 790, 900 + Math.cos(TAU * e.p) * 8, 30, hexA(e.theme.accent, e.isDark ? 0.3 : 0.24), 2.5);
    cloudCurl(g, 1550, 290, 34, hexA(e.theme.primary, e.isDark ? 0.28 : 0.22), 2.5);
    cloudCurl(g, 680, 330, 22, hexA(e.theme.accent, e.isDark ? 0.26 : 0.2), 2);
    const embers = [
      [640, 480, 0.0, 5], [860, 720, 0.3, 4], [730, 1000, 0.6, 6],
      [980, 360, 0.5, 4], [1570, 250, 0.15, 5], [600, 850, 0.8, 4]
    ];
    for (const [x, y, off, sz] of embers) {
      const ph = (e.p + off) % 1;
      const a = Math.sin(Math.PI * ph) * (e.isDark ? 0.8 : 0.55);
      g.save();
      g.translate(x + Math.sin(TAU * (e.p + off)) * 8, y - ph * 48);
      g.rotate(Math.PI * 0.25);
      g.fillStyle = hexA(e.theme.accent, a);
      g.fillRect(-sz, -sz, sz * 2, sz * 2);
      g.restore();
    }
    // two faint large "问" seals in calligraphic watermarks
    g.globalAlpha = e.isDark ? 0.05 : 0.045;
    g.fillStyle = e.theme.primary;
    g.font = '600 420px "STKaiti", "KaiTi", "Microsoft YaHei", serif';
    g.fillText('问', 470, 1310);
    g.font = '600 260px "STKaiti", "KaiTi", "Microsoft YaHei", serif';
    g.fillText('云', 1670, 420);
    g.restore();
  }
};
