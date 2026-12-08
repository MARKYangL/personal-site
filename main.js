/* ================================================================
 *  Content — edit here. Every text has an English (en) and Chinese (zh) version.
 *  内容配置 —— 改这里。每段文字都有英文 (en) 和中文 (zh) 两个版本。
 * ================================================================ */
const DEFAULT_LANG = "en";

const CONFIG = {
  taglines: {
    en: ["Full-Stack Developer", "I turn ideas into products", "Open source enthusiast", "console.log('Hello, World!')"],
    zh: ["全栈开发者 / Full-Stack Developer", "把想法变成产品的人", "热爱开源，热爱折腾", "console.log('Hello, World!')"],
  },
  skills: ["TypeScript", "React", "Node.js", "Python", "Go", "Rust", "Linux", "Docker", "PostgreSQL", "WebGL", "AI / LLM", "Design"],
  projects: [
    { emoji: "🚀", title: "Project Nova", tags: ["TypeScript", "WebSocket", "CRDT"], link: "https://github.com/MARKYangL",
      desc: { en: "A high-performance real-time collaboration platform for thousands of concurrent editors.", zh: "一个高性能的实时协作平台，支持千人同时在线编辑。" } },
    { emoji: "🧠", title: "Mind Engine", tags: ["Python", "LLM", "RAG"], link: "https://github.com/MARKYangL",
      desc: { en: "An LLM-powered personal knowledge base that organizes, searches and links your notes.", zh: "基于大模型的个人知识库，自动整理、检索和关联你的笔记。" } },
    { emoji: "🌌", title: "Stellar UI", tags: ["React", "Motion", "CSS"], link: "https://github.com/MARKYangL",
      desc: { en: "A component library with physics-based motion — every interaction feels tactile.", zh: "一套带物理动效的组件库，让每一次交互都有手感。" } },
    { emoji: "⚡", title: "Bolt CLI", tags: ["Rust", "CLI"], link: "https://github.com/MARKYangL",
      desc: { en: "A blazing-fast command-line tool written in Rust. Starts in under 5ms.", zh: "用 Rust 写的极速命令行工具，启动时间 < 5ms。" } },
    { emoji: "🎮", title: "Pixel Arena", tags: ["Canvas", "Go", "Game"], link: "https://github.com/MARKYangL",
      desc: { en: "A multiplayer pixel battle game in the browser. Born on a weekend.", zh: "浏览器里的多人像素对战小游戏，周末项目的产物。" } },
    { emoji: "📡", title: "Signal", tags: ["Go", "Docker", "Grafana"], link: "https://github.com/MARKYangL",
      desc: { en: "A lightweight service monitoring dashboard. One-line deploy, alerts included.", zh: "轻量级服务监控面板，一行命令部署，支持告警推送。" } },
  ],
  timeline: [
    { time: { en: "2026 — Now", zh: "2026 — 现在" }, title: { en: "Indie Hacker & Open Source", zh: "独立开发 & 开源" },
      desc: { en: "Building the products I want to exist and shipping open-source projects.", zh: "做自己想做的产品，持续输出开源项目。" } },
    { time: { en: "2023 — 2026", zh: "2023 — 2026" }, title: { en: "Senior Engineer @ Tech Company", zh: "高级工程师 @ 某科技公司" },
      desc: { en: "Owned core system architecture and led the team through several key launches.", zh: "负责核心系统架构，带领团队交付多个关键项目。" } },
    { time: { en: "2021 — 2023", zh: "2021 — 2023" }, title: { en: "Full-Stack Engineer @ Startup", zh: "全栈工程师 @ 某创业公司" },
      desc: { en: "Built the product from zero to one, front end to back end.", zh: "从 0 到 1 搭建产品，前后端一把梭。" } },
    { time: { en: "2017 — 2021", zh: "2017 — 2021" }, title: { en: "B.S. Computer Science @ University", zh: "计算机科学 @ 某大学" },
      desc: { en: "Wrote my first Hello World. Never stopped since.", zh: "写下第一行 Hello World，从此停不下来。" } },
  ],
  contact: { github: "https://github.com/MARKYangL", email: "hello@example.com" },
};

/* UI strings — 界面文字 */
const I18N = {
  en: {
    "nav.about": "About", "nav.work": "Work", "nav.journey": "Journey", "nav.terminal": "Terminal", "nav.contact": "Contact",
    "nav.openTerm": "<kbd>/</kbd> Open terminal",
    "hero.tag": "Currently building something cool", "hero.hello": "Hi, I'm", "hero.cta": "See my work", "hero.scroll": "SCROLL",
    "hero.hint": "✦ Sweep across the name · click anywhere for a shockwave",
    "hero.hintTouch": "✦ Drag across the name · tap for a shockwave",
    "about.title": "About",
    "about.lead": "I turn <em>ideas</em> into <em>things that run</em>.",
    "about.p1": "I write code, build products and tinker with new tech. Great work lives where engineering meets taste — it should be fast, and it should feel good.",
    "about.p2": "When I'm not coding, I'm probably reading, listening to music, or naming my next side project.",
    "stats.repos": "repositories", "stats.commits": "commits", "stats.coffee": "cups of coffee", "stats.curiosity": "curiosity",
    "work.title": "Selected Work", "journey.title": "Journey", "terminal.title": "Terminal", "contact.title": "Contact",
    "contact.big": "Let's build<br /><span class=\"gradient\">something epic.</span>",
    clock: "Beijing Time", locale: "en-US",
    boot: ["[ok] Initializing universe…", "[ok] Loading particle engine…", "[ok] Injecting caffeine…", "[ok] Calibrating curiosity…", "[ok] All systems go ✦"],
    meta: "Yang — developer, maker, explorer.",
  },
  zh: {
    "nav.about": "关于", "nav.work": "作品", "nav.journey": "经历", "nav.terminal": "终端", "nav.contact": "联系",
    "nav.openTerm": "<kbd>/</kbd> 打开终端",
    "hero.tag": "正在构建一些很酷的东西", "hero.hello": "你好，我是", "hero.cta": "看看作品", "hero.scroll": "向下滚动",
    "hero.hint": "✦ 用鼠标扫过名字 · 点击任意处释放冲击波",
    "hero.hintTouch": "✦ 手指划过名字 · 轻触释放冲击波",
    "about.title": "关于我",
    "about.lead": "我喜欢把 <em>想法</em> 变成 <em>能跑的东西</em>。",
    "about.p1": "写代码、做产品、折腾新技术。相信好的作品是工程与审美的交集——既要跑得快，也要看着爽。",
    "about.p2": "不写代码的时候，大概在读书、听歌、或者在想下一个 side project 叫什么名字。",
    "stats.repos": "个仓库", "stats.commits": "次提交", "stats.coffee": "杯咖啡", "stats.curiosity": "好奇心",
    "work.title": "精选作品", "journey.title": "经历", "terminal.title": "交互终端", "contact.title": "联系",
    "contact.big": "一起<br /><span class=\"gradient\">做点牛逼的事？</span>",
    clock: "北京时间", locale: "zh-CN",
    boot: ["[ok] 初始化宇宙…", "[ok] 加载粒子引擎…", "[ok] 注入咖啡因…", "[ok] 校准好奇心…", "[ok] 一切就绪 ✦"],
    meta: "Yang 的个人主页 —— 开发者 / 创造者 / 探索者",
  },
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Language ---------------- */
let lang = (() => {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "zh") return q;
  try { const s = localStorage.getItem("lang"); if (s === "en" || s === "zh") return s; } catch {}
  return DEFAULT_LANG;
})();
const t = (k) => I18N[lang][k] ?? I18N.en[k] ?? k;
const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en : v);
const langListeners = [];

/* ---------------- Render ---------------- */
$("#marquee").innerHTML = [...CONFIG.skills, ...CONFIG.skills].map((s) => `<span>${s}</span>`).join("");
$("#cards").innerHTML = CONFIG.projects
  .map(
    (p, i) => `
  <a class="card reveal" href="${p.link}" target="_blank" rel="noopener" data-tilt>
    <div>
      <div class="num">0${i + 1}</div>
      <span class="arrow">↗</span>
      <div class="emoji">${p.emoji}</div>
      <h3>${p.title}</h3>
      <p data-proj="${i}"></p>
    </div>
    <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
  </a>`
  )
  .join("");
$("#timeline").innerHTML = CONFIG.timeline
  .map((_, i) => `<li class="reveal" data-tl="${i}"><time></time><h3></h3><p></p></li>`)
  .join("");
$("#year").textContent = new Date().getFullYear();

function applyLang() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  $('meta[name="description"]').content = t("meta");
  $$("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  if (!fine) $(".stage-hint").innerHTML = t("hero.hintTouch");
  $("#hello").dataset.text = t("hero.hello");
  $$("[data-proj]").forEach((el) => (el.textContent = L(CONFIG.projects[el.dataset.proj].desc)));
  $$("[data-tl]").forEach((li) => {
    const it = CONFIG.timeline[li.dataset.tl];
    li.querySelector("time").textContent = L(it.time);
    li.querySelector("h3").textContent = L(it.title);
    li.querySelector("p").textContent = L(it.desc);
  });
  $$("#lang-toggle [data-l]").forEach((s) => s.classList.toggle("on", s.dataset.l === lang));
  langListeners.forEach((fn) => fn());
}
applyLang();
$("#hello").textContent = t("hero.hello");

function setLang(next) {
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem("lang", lang); } catch {}
  const u = new URL(location.href);
  u.searchParams.delete("lang");
  history.replaceState(null, "", u);
  document.documentElement.classList.add("switching");
  setTimeout(() => {
    applyLang();
    scramble($("#hello"));
    document.documentElement.classList.remove("switching");
  }, reduced ? 0 : 250);
}
$("#lang-toggle").addEventListener("click", () => setLang(lang === "en" ? "zh" : "en"));

/* ---------------- Loader ---------------- */
(function boot() {
  let n = 0;
  const num = $("#loader-num"), fill = $("#loader-fill"), log = $("#loader-log");
  const lines = t("boot");
  const tick = () => {
    n = Math.min(100, n + Math.random() * 9 + 3);
    num.textContent = Math.floor(n);
    fill.style.width = n + "%";
    const li = Math.min(lines.length - 1, Math.floor((n / 100) * lines.length));
    log.innerHTML = lines.slice(Math.max(0, li - 2), li + 1).join("<br>");
    if (n < 100) setTimeout(tick, reduced ? 0 : 60);
    else setTimeout(() => { $("#loader").classList.add("done"); start(); }, 300);
  };
  tick();
})();

function start() {
  if (particles) particles.start();
  $$(".scramble").forEach((el, i) => setTimeout(() => scramble(el), i * 250));
  typeLoop();
  setTimeout(() => $$(".hero .reveal").forEach((el) => el.classList.add("in")), 200);
}

/* ---------------- Scramble text ---------------- */
const GLYPHS = "!<>-_\\/[]{}—=+*^?#01アイウエオカキ";
function scramble(el) {
  const target = el.dataset.text;
  const id = (el._sid = (el._sid || 0) + 1);
  let frame = 0;
  const total = 28;
  const run = () => {
    if (el._sid !== id) return;
    el.textContent = [...target]
      .map((c, i) => (frame / total > i / target.length || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join("");
    if (frame++ < total) requestAnimationFrame(run);
    else el.textContent = target;
  };
  run();
}

/* ---------------- Typewriter (restarts on language switch) ---------------- */
let typeGen = 0;
async function typeLoop() {
  const gen = ++typeGen;
  const el = $("#typed");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const alive = () => gen === typeGen;
  for (let i = 0; alive(); i++) {
    const list = L(CONFIG.taglines);
    const s = list[i % list.length];
    for (let k = 1; k <= s.length && alive(); k++) { el.textContent = s.slice(0, k); await wait(55); }
    await wait(1800);
    for (let k = s.length; k >= 0 && alive(); k--) { el.textContent = s.slice(0, k); await wait(25); }
    await wait(300);
  }
}
langListeners.push(() => { if (typeGen) { $("#typed").textContent = ""; typeLoop(); } });

/* ================================================================
 *  WebGL particle engine
 *  - Hero: the name "YANG" made of particles (sweep to scatter, click for a shockwave)
 *  - Scroll: morphs galaxy → sphere → DNA helix → torus knot
 *  - Depth of field, noise flow, additive glow
 * ================================================================ */
const particles = (function () {
  const cvs = $("#bg");
  const gl = cvs.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!gl) return null;
  document.documentElement.classList.add("webgl");

  const mobile = innerWidth < 700 || matchMedia("(pointer: coarse)").matches;
  const N = mobile ? 18000 : 42000;
  const DUST = 0.1; // share of particles floating as background dust

  /* ---------- shaders ---------- */
  const VS = `
  precision highp float;
  attribute vec3 aS0, aS1, aS2, aS3, aS4;
  attribute vec4 aR; // colorT, size, phase, dust
  uniform float uW0, uW1, uW2, uW3, uW4;
  uniform float uTime, uAspect, uDPR, uSizeK, uForce, uHover, uIntro, uFlow, uShapeScale, uTextHalfW;
  uniform vec2 uRot, uMouse, uTrail, uTilt, uTextOffset, uShapeOffset;
  uniform vec3 uClick;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c*p.x + s*p.z, p.y, -s*p.x + c*p.z); }
  vec3 rotX(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, c*p.y - s*p.z, s*p.y + c*p.z); }
  vec3 grad(float t) {
    vec3 c1 = vec3(0.486, 0.976, 1.0), c2 = vec3(0.643, 0.42, 1.0), c3 = vec3(1.0, 0.373, 0.635);
    return t < 0.5 ? mix(c1, c2, t * 2.0) : mix(c2, c3, (t - 0.5) * 2.0);
  }
  vec2 push(vec2 sp, vec2 m, float r2, float k, float swirl) {
    vec2 d = sp - m; float dist = length(d);
    float f = exp(-dist * dist / r2);
    vec2 dir = d / (dist + 1e-4);
    return (dir + vec2(-dir.y, dir.x) * swirl) * f * k;
  }

  void main() {
    float dust = step(0.5, aR.w);
    float tw = uW0;
    vec3 shape = (aS1*uW1 + aS2*uW2 + aS3*uW3 + aS4*uW4) * mix(uShapeScale, 1.0, dust);
    float ph = aR.z * 6.2831;

    // organic flow (stronger when scrolling fast)
    vec3 q = shape * 3.0 + aS0 * 2.0;
    vec3 flow = vec3(
      sin(uTime*0.7 + ph + q.y) + sin(uTime*0.31 + q.z*1.7),
      cos(uTime*0.6 + ph*1.3 + q.x) + sin(uTime*0.27 + q.x*1.3),
      sin(uTime*0.5 + ph*0.7 + q.z) + cos(uTime*0.23 + q.y*1.9)
    ) * uFlow * (1.0 + dust * 2.0);

    vec3 p = rotX(rotY(shape, uRot.x), uRot.y) + vec3(uShapeOffset, 0.0) * (1.0 - tw);
    vec3 t = rotX(rotY(aS0, uTilt.x * 0.12 * (1.0 - dust)), -uTilt.y * 0.08 * (1.0 - dust));
    t.xy += uTextOffset * (1.0 - dust);
    vec3 pos = p + t * tw + flow;

    // intro: particles fly in from far away
    vec3 far = normalize(aS2 + 1e-3) * (2.5 + aR.z * 4.0) + vec3(0.0, 0.0, 1.5);
    float e = 1.0 - pow(1.0 - clamp(uIntro * 1.25 - aR.z * 0.25, 0.0, 1.0), 3.0);
    pos = mix(far, pos, e);

    float D = 3.2;
    float persp = D / max(0.4, D - pos.z);
    vec2 sp = pos.xy * persp;

    // pointer interaction (screen space)
    float k = 0.2 + aR.y * 0.35;
    sp += push(sp, uMouse, 0.05, uForce * k, 0.6);
    sp += push(sp, uTrail, 0.09, uForce * k * 0.6, -0.8);
    sp += push(sp, uMouse, 0.012, 0.035 * uHover, 0.0);
    float age = uTime - uClick.z;
    if (age > 0.0 && age < 2.5) {
      vec2 dc = sp - uClick.xy; float dl = length(dc); float r = age * 1.5;
      float ring = exp(-(dl - r) * (dl - r) / 0.025);
      float fade = 1.0 - age / 2.5;
      sp += dc / (dl + 1e-4) * ring * (0.12 + aR.y * 0.14) * fade;
    }

    gl_Position = vec4(sp.x / uAspect, sp.y, 0.0, 1.0);

    // depth of field: out-of-focus particles get big and faint (bokeh)
    float blur = abs(pos.z) * 1.6;
    gl_PointSize = (1.3 + aR.y * 2.0) * persp * (1.0 + blur * 3.0) * uDPR * uSizeK;
    float a = (0.45 + 0.55 * aR.y) / (1.0 + blur * blur * 9.0);
    a *= mix(1.0, 0.35, dust);
    vAlpha = a * mix(0.75, 1.0, tw) * (0.25 + 0.75 * e);

    float ct = mix(aR.x, clamp(aS0.x / (uTextHalfW * 2.0) + 0.5, 0.0, 1.0), tw * (1.0 - dust));
    vColor = mix(grad(ct), vec3(0.85, 0.9, 1.0), dust * 0.6);
  }`;

  const FS = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = dot(c, c) * 4.0;
    if (r > 1.0) discard;
    float a = (exp(-r * 5.0) * 0.85 + (1.0 - r) * 0.15) * vAlpha;
    gl_FragColor = vec4(vColor * a, a);
  }`;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  /* ---------- shapes ---------- */
  const rnd = Math.random;
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2831853 * rnd());
  const isDust = new Uint8Array(N).map(() => (rnd() < DUST ? 1 : 0));
  const dustPos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    dustPos[i * 3] = (rnd() - 0.5) * 5;
    dustPos[i * 3 + 1] = (rnd() - 0.5) * 2.8;
    dustPos[i * 3 + 2] = -2.2 + rnd() * 3.2;
  }
  const build = (fn) => {
    const a = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const v = isDust[i] ? [dustPos[i * 3], dustPos[i * 3 + 1], dustPos[i * 3 + 2]] : fn(i);
      a.set(v, i * 3);
    }
    return a;
  };

  // galaxy
  const galaxy = build(() => {
    if (rnd() < 0.15) return [gauss() * 0.12, gauss() * 0.05, gauss() * 0.12];
    const arm = (rnd() * 3) | 0, r = Math.pow(rnd(), 0.7) * 1.1 + 0.04;
    const ang = r * 3.4 + arm * 2.0944 + gauss() * 0.22 / (r + 0.4);
    return [Math.cos(ang) * r + gauss() * 0.03, gauss() * 0.05 * (1.2 - r), Math.sin(ang) * r + gauss() * 0.03];
  });
  // sphere (fibonacci shell)
  const sphere = build((i) => {
    const t = (i + 0.5) / N, phi = Math.acos(1 - 2 * t), th = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 0.95 + gauss() * 0.015;
    return [Math.sin(phi) * Math.cos(th) * r, Math.cos(phi) * r, Math.sin(phi) * Math.sin(th) * r];
  });
  // DNA double helix
  const helix = build(() => {
    const y = (rnd() - 0.5) * 2.4, a = y * 4.2;
    if (rnd() < 0.18) {
      const yq = Math.round(y * 8) / 8, aq = yq * 4.2, s = rnd() * 2 - 1;
      return [Math.cos(aq) * 0.38 * s, yq + gauss() * 0.006, Math.sin(aq) * 0.38 * s];
    }
    const side = rnd() < 0.5 ? 0 : Math.PI;
    return [Math.cos(a + side) * 0.38 + gauss() * 0.02, y, Math.sin(a + side) * 0.38 + gauss() * 0.02];
  });
  // torus knot (2,3)
  const knot = build(() => {
    const t = rnd() * Math.PI * 2, p = 2, q = 3, r = Math.cos(q * t) + 2;
    const s = 0.28, tube = 0.07 * Math.sqrt(rnd());
    const ang = rnd() * Math.PI * 2;
    return [r * Math.cos(p * t) * s + Math.cos(ang) * tube, -Math.sin(q * t) * s + Math.sin(ang) * tube, r * Math.sin(p * t) * s + gauss() * tube * 0.5];
  });

  // particle text
  const textBuf = new Float32Array(N * 3);
  let textHalfW = 1;
  function buildText(worldW) {
    const fs = 220;
    const font = `700 ${fs}px "Space Grotesk", "Noto Sans SC", system-ui, sans-serif`;
    const c = document.createElement("canvas"), x = c.getContext("2d");
    x.font = font;
    const w = Math.ceil(x.measureText("YANG").width) + 40, h = Math.ceil(fs * 1.2);
    c.width = w; c.height = h;
    x.font = font; x.textBaseline = "middle"; x.fillStyle = "#fff";
    x.fillText("YANG", 20, h / 2);
    const d = x.getImageData(0, 0, w, h).data;
    const px = [];
    let x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (let yy = 0; yy < h; yy++)
      for (let xx = 0; xx < w; xx++)
        if (d[(yy * w + xx) * 4 + 3] > 128) {
          px.push(xx, yy);
          if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy;
        }
    const scale = worldW / (x1 - x0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const n = px.length / 2;
    for (let i = 0; i < N; i++) {
      if (isDust[i]) { textBuf.set([dustPos[i * 3], dustPos[i * 3 + 1], dustPos[i * 3 + 2]], i * 3); continue; }
      const j = ((rnd() * n) | 0) * 2;
      textBuf[i * 3] = (px[j] + rnd() - cx) * scale;
      textBuf[i * 3 + 1] = -(px[j + 1] + rnd() - cy) * scale;
      textBuf[i * 3 + 2] = gauss() * 0.02;
    }
    textHalfW = worldW / 2;
    return (y1 - y0) / (x1 - x0); // height / width ratio
  }

  const rand = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) rand.set([rnd(), Math.pow(rnd(), 2.2), rnd(), isDust[i]], i * 4);

  const attr = (name, data, size, usage = gl.STATIC_DRAW) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return b;
  };
  const textGL = attr("aS0", textBuf, 3, gl.DYNAMIC_DRAW);
  attr("aS1", galaxy, 3); attr("aS2", sphere, 3); attr("aS3", helix, 3); attr("aS4", knot, 3); attr("aR", rand, 4);

  const U = {};
  ["uW0","uW1","uW2","uW3","uW4","uTime","uAspect","uDPR","uSizeK","uForce","uHover","uIntro","uFlow","uShapeScale","uTextHalfW","uRot","uMouse","uTrail","uTilt","uTextOffset","uShapeOffset","uClick"]
    .forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE); // additive glow
  gl.clearColor(0, 0, 0, 0);

  /* ---------- layout ---------- */
  const stage = $("#stage");
  let aspect = 1, dpr = 1;
  function layoutText() {
    const r = stage.getBoundingClientRect();
    const u = 2 / innerHeight; // px → world units
    const ratio = buildText(1); // probe ratio
    const worldW = Math.min(r.width * u * 0.92, (r.height * u * 0.9) / ratio, aspect * 1.9);
    buildText(worldW);
    gl.bindBuffer(gl.ARRAY_BUFFER, textGL);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, textBuf);
  }
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    cvs.width = innerWidth * dpr;
    cvs.height = innerHeight * dpr;
    cvs.style.width = innerWidth + "px";
    cvs.style.height = innerHeight + "px";
    gl.viewport(0, 0, cvs.width, cvs.height);
    aspect = innerWidth / innerHeight;
    layoutText();
  }
  resize();
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
  if (document.fonts) document.fonts.ready.then(layoutText);

  /* ---------- input ---------- */
  const toWorld = (cx, cy) => [((cx / innerWidth) * 2 - 1) * aspect, 1 - (cy / innerHeight) * 2];
  // 99 = "no pointer" (far off-screen). Tilt uses its own value that eases back to 0, never the 99 placeholder.
  const m = { x: 99, y: 99, sx: 99, sy: 99, tx: 99, ty: 99, px: 99, py: 99, force: 0, hover: 0, in: false, tiltX: 0, tiltY: 0 };
  addEventListener("pointermove", (e) => {
    [m.x, m.y] = toWorld(e.clientX, e.clientY);
    if (!m.in) { m.sx = m.tx = m.px = m.x; m.sy = m.ty = m.py = m.y; m.in = true; }
  });
  document.addEventListener("pointerleave", () => (m.in = false));
  // touch: finger lifted = no pointer (otherwise the last touch point keeps pushing particles)
  const lift = (e) => { if (e.pointerType !== "mouse") m.in = false; };
  addEventListener("pointerup", lift);
  addEventListener("pointercancel", lift);
  addEventListener("blur", () => (m.in = false));
  let click = [0, 0, -99];
  addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button, input, .term")) return;
    const [x, y] = toWorld(e.clientX, e.clientY);
    click = [x, y, time];
  });

  /* ---------- scroll → shape ---------- */
  const anchors = [".hero", "#about", "#work", "#journey", "#terminal"].map((s) => $(s));
  let lastScroll = scrollY, scrollVel = 0;
  function weights() {
    const mid = scrollY + innerHeight * 0.5;
    const tops = anchors.map((el, i) => (i === 0 ? 0 : el.offsetTop));
    let i = 0;
    while (i < tops.length - 1 && mid > tops[i + 1]) i++;
    const w = [0, 0, 0, 0, 0];
    if (i >= tops.length - 1) { w[tops.length - 1] = 1; return w; }
    const span = tops[i + 1] - tops[i];
    const f = Math.min(1, Math.max(0, (mid - tops[i]) / span));
    const k = f < 0.55 ? 0 : f > 1 ? 1 : ((f - 0.55) / 0.45) ** 2 * (3 - 2 * ((f - 0.55) / 0.45));
    w[i] = 1 - k; w[i + 1] = k;
    return w;
  }

  /* ---------- loop ---------- */
  let time = 0, intro = 0, started = false, last = performance.now();
  const lerp = (a, b, t) => a + (b - a) * t;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduced) time += dt;
    if (started) intro = reduced ? 1 : Math.min(1, intro + dt / 2.6);

    // pointer physics
    const tx = m.in ? m.x : 99, ty = m.in ? m.y : 99;
    m.sx = lerp(m.sx, tx, 0.35); m.sy = lerp(m.sy, ty, 0.35);
    m.tx = lerp(m.tx, tx, 0.07); m.ty = lerp(m.ty, ty, 0.07);
    const speed = m.in ? Math.hypot(m.x - m.px, m.y - m.py) / Math.max(dt, 1e-3) : 0;
    m.px = m.x; m.py = m.y;
    const target = Math.min(1.4, speed * 0.35);
    m.force = target > m.force ? lerp(m.force, target, 0.3) : m.force * 0.94;
    m.hover = lerp(m.hover, m.in ? 1 : 0, 0.1);
    m.tiltX = lerp(m.tiltX, m.in ? Math.max(-2, Math.min(2, m.x)) : 0, 0.06);
    m.tiltY = lerp(m.tiltY, m.in ? Math.max(-1, Math.min(1, m.y)) : 0, 0.06);

    // scroll turbulence
    scrollVel = lerp(scrollVel, Math.abs(scrollY - lastScroll) / Math.max(dt, 1e-3) / innerHeight, 0.1);
    lastScroll = scrollY;

    const w = weights();
    const r = stage.getBoundingClientRect();
    const [sx, sy] = toWorld(r.left + r.width / 2, r.top + r.height / 2);
    const wide = innerWidth > 900;

    gl.uniform1f(U.uW0, w[0]); gl.uniform1f(U.uW1, w[1]); gl.uniform1f(U.uW2, w[2]); gl.uniform1f(U.uW3, w[3]); gl.uniform1f(U.uW4, w[4]);
    gl.uniform1f(U.uTime, time);
    gl.uniform1f(U.uAspect, aspect);
    gl.uniform1f(U.uDPR, dpr);
    gl.uniform1f(U.uSizeK, Math.min(1.3, Math.max(0.75, innerHeight / 900)));
    gl.uniform1f(U.uForce, reduced ? 0 : m.force);
    gl.uniform1f(U.uHover, m.hover);
    gl.uniform1f(U.uIntro, intro);
    gl.uniform1f(U.uFlow, reduced ? 0 : 0.012 + Math.min(0.08, scrollVel * 0.04));
    gl.uniform1f(U.uShapeScale, Math.min(0.62, aspect * 0.8));
    gl.uniform1f(U.uTextHalfW, textHalfW);
    gl.uniform2f(U.uRot, time * 0.12 + m.tiltX * 0.25, 0.38 + m.tiltY * 0.15);
    gl.uniform2f(U.uMouse, m.sx, m.sy);
    gl.uniform2f(U.uTilt, m.tiltX, m.tiltY);
    gl.uniform2f(U.uTrail, m.tx, m.ty);
    gl.uniform2f(U.uTextOffset, sx, sy);
    gl.uniform2f(U.uShapeOffset, wide ? aspect * 0.42 : 0, 0);
    gl.uniform3f(U.uClick, click[0], click[1], click[2]);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, N);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return { start: () => (started = true) };
})();

/* ---------------- 自定义光标 & 磁吸 ---------------- */
if (fine) {
  const cur = $("#cursor"), dot = $("#cursor-dot");
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  });
  (function loop() {
    cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
    cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener("pointerover", (e) => {
    if (e.target.closest("a, button, input, [data-magnetic]")) cur.classList.add("hover");
  });
  document.addEventListener("pointerout", (e) => {
    if (e.target.closest("a, button, input, [data-magnetic]")) cur.classList.remove("hover");
  });

  $$("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "";
      setTimeout(() => (el.style.transition = ""), 500);
    });
  });

  /* 3D 倾斜卡片 + 光斑 */
  $$("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", px * 100 + "%");
      el.style.setProperty("--my", py * 100 + "%");
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 10}deg) rotateY(${(px - 0.5) * 12}deg) translateY(-4px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transition = "transform .6s cubic-bezier(.2,.8,.2,1), border-color .3s";
      el.style.transform = "";
      setTimeout(() => (el.style.transition = ""), 600);
    });
  });
}

/* ---------------- 滚动：进度条 / 揭示 / 导航高亮 / 计数 ---------------- */
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (scrollY / max) * 100 + "%";
}, { passive: true });

const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = Math.max(0, siblings.indexOf(el)) * 80 + "ms";
    el.classList.add("in");
    $$("[data-count]", el).concat(el.matches("[data-count]") ? [el] : []).forEach(countUp);
    if (el.querySelector("b[data-count]")) countUp(el.querySelector("b[data-count]"));
    io.unobserve(el);
  }),
  { threshold: 0.15 }
);
$$(".reveal").forEach((el) => { if (!el.closest(".hero")) io.observe(el); });

function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = 1;
  const end = +el.dataset.count, suf = el.dataset.suffix || "";
  if (suf === "∞") { el.textContent = "∞"; return; }
  const t0 = performance.now(), dur = 1600;
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur), v = Math.floor(end * (1 - Math.pow(1 - p, 4)));
    el.textContent = v.toLocaleString() + (p === 1 ? suf : "");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const navLinks = $$(".nav nav a");
const navIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }),
  { rootMargin: "-50% 0px -50% 0px" }
);
$$("section[id]").forEach((s) => navIO.observe(s));


/* ---------------- Clock ---------------- */
const tickClock = () => ($("#clock").textContent = new Date().toLocaleTimeString(t("locale"), { hour12: false, timeZone: "Asia/Shanghai" }) + " · " + t("clock"));
tickClock();
setInterval(tickClock, 1000);
langListeners.push(tickClock);

/* ---------------- Interactive terminal ---------------- */
(function terminal() {
  const out = $("#term-out"), input = $("#term-in"), body = $("#term-body");
  const history = [];
  let hi = 0;
  const print = (html) => { const d = document.createElement("div"); d.className = "o"; d.innerHTML = html; out.appendChild(d); body.scrollTop = body.scrollHeight; };
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const TXT = {
    en: {
      welcome: `Welcome to <b>yang@universe</b> 👋  Type <b>help</b> to see commands.`,
      help: [["whoami", "who am I"], ["skills", "tech stack"], ["projects", "list projects"], ["contact", "get in touch"], ["github", "open GitHub"], ["neofetch", "system info"], ["date", "current time"], ["lang", "switch language (lang en / lang zh)"], ["matrix", "???"], ["clear", "clear screen"]],
      helpHead: "Available commands:",
      whoami: "Yang — developer, maker, lifelong learner.",
      opening: "Opening GitHub…", neo: "Wake up, Neo…",
      sudo: `<span class="p">Permission denied.</span> But we love the curiosity 😎`,
      secret: "🤫 The secret: write more code, attend fewer meetings.",
      nf: (c) => `command not found: ${c}  — try <b>help</b>`,
      uptime: "never goes down", langOk: "Language switched to English.",
    },
    zh: {
      welcome: `欢迎来到 <b>yang@universe</b> 👋  输入 <b>help</b> 查看命令。`,
      help: [["whoami", "我是谁"], ["skills", "技能栈"], ["projects", "作品列表"], ["contact", "联系方式"], ["github", "打开 GitHub"], ["neofetch", "系统信息"], ["date", "当前时间"], ["lang", "切换语言（lang en / lang zh）"], ["matrix", "？？？"], ["clear", "清屏"]],
      helpHead: "可用命令：",
      whoami: "Yang —— 开发者、创造者、永远的学习者。",
      opening: "正在打开 GitHub…", neo: "Wake up, Neo…",
      sudo: `<span class="p">权限不足：</span>但你的好奇心值得表扬 😎`,
      secret: "🤫 秘密是：多写代码，少开会。",
      nf: (c) => `command not found: ${c}  —— 试试 <b>help</b>`,
      uptime: "永不宕机", langOk: "已切换为中文。",
    },
  };
  const T = () => TXT[lang];

  const cmds = {
    help: () => T().helpHead + "\n" + T().help.map(([c, d]) => `  <b>${c.padEnd(10)}</b> ${d}`).join("\n"),
    whoami: () => T().whoami,
    skills: () => CONFIG.skills.map((s) => `<span class="p">▸</span> ${s}`).join("\n"),
    projects: () => CONFIG.projects.map((p, i) => `<b>[${i + 1}]</b> ${p.emoji} ${p.title} — ${L(p.desc)}`).join("\n"),
    contact: () => `GitHub: <b>${CONFIG.contact.github}</b>\nEmail:  <b>${CONFIG.contact.email}</b>`,
    github: () => { open(CONFIG.contact.github, "_blank"); return T().opening; },
    date: () => new Date().toLocaleString(t("locale")),
    neofetch: () => `<b>       ▄▄▄▄▄▄▄       </b>  <span class="p">yang</span>@<span class="p">universe</span>
<b>     ▄█████████▄     </b>  ──────────────
<b>    ███ ▀███▀ ███    </b>  <b>OS</b>: Human v${new Date().getFullYear() - 2000}.0
<b>    ████▄ ▀ ▄████    </b>  <b>Shell</b>: curiosity
<b>     ▀█████████▀     </b>  <b>Uptime</b>: ${T().uptime}
<b>       ▀▀▀▀▀▀▀       </b>  <b>Fuel</b>: ☕ × ∞`,
    lang: (arg) => {
      const next = arg === "en" || arg === "zh" ? arg : lang === "en" ? "zh" : "en";
      setLang(next);
      return TXT[next].langOk;
    },
    matrix: () => { matrixRain(); return T().neo; },
    clear: () => { out.innerHTML = ""; return null; },
    sudo: () => T().sudo,
    ls: () => `about.md  projects/  journey.log  secrets.txt`,
    cat: (arg) => (arg === "secrets.txt" ? T().secret : arg ? `cat: ${esc(arg)}: No such file or directory` : "cat: missing operand"),
  };

  print(T().welcome);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const raw = input.value.trim();
      input.value = "";
      if (!raw) return;
      history.push(raw); hi = history.length;
      print(`<span style="color:#3dff9a">yang@universe:~$</span> ${esc(raw)}`);
      const [name, ...rest] = raw.split(/\s+/);
      const fn = cmds[name.toLowerCase()];
      const res = fn ? fn(rest.join(" ").toLowerCase()) : T().nf(esc(raw));
      if (res) print(res);
    } else if (e.key === "ArrowUp") {
      if (hi > 0) input.value = history[--hi]; e.preventDefault();
    } else if (e.key === "ArrowDown") {
      input.value = hi < history.length - 1 ? history[++hi] : ((hi = history.length), "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(cmds).find((c) => c.startsWith(input.value));
      if (m) input.value = m;
    }
  });
  $("#term").addEventListener("click", () => input.focus({ preventScroll: true }));

  const openTerm = () => { $("#terminal").scrollIntoView({ behavior: "smooth" }); setTimeout(() => input.focus({ preventScroll: true }), 600); };
  $("#open-term").addEventListener("click", openTerm);
  addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== input) { e.preventDefault(); openTerm(); }
  });
})();

/* ---------------- 彩蛋：矩阵雨 ---------------- */
function matrixRain() {
  const c = document.createElement("canvas");
  Object.assign(c.style, { position: "fixed", inset: 0, zIndex: 500, pointerEvents: "none", transition: "opacity 1s" });
  document.body.appendChild(c);
  const x = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const cols = Math.floor(c.width / 16), drops = Array(cols).fill(0).map(() => Math.random() * -50);
  const chars = "アイウエオカキクケコサシスセソ0123456789YANG";
  let n = 0;
  (function draw() {
    x.fillStyle = "rgba(5,6,10,.08)"; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#3dff9a"; x.font = "15px JetBrains Mono";
    drops.forEach((d, i) => {
      x.fillText(chars[(Math.random() * chars.length) | 0], i * 16, d * 16);
      drops[i] = d * 16 > c.height && Math.random() > 0.975 ? 0 : d + 1;
    });
    if (n++ < 240) requestAnimationFrame(draw);
    else { c.style.opacity = 0; setTimeout(() => c.remove(), 1000); }
  })();
}

/* ---------------- 彩蛋：Konami Code ---------------- */
(() => {
  const seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  let i = 0;
  addEventListener("keydown", (e) => {
    i = e.key === seq[i] ? i + 1 : 0;
    if (i === seq.length) { i = 0; document.documentElement.style.filter = "hue-rotate(180deg)"; setTimeout(() => (document.documentElement.style.filter = ""), 4000); }
  });
})();

console.log("%c Hi there 👋 ", "background:linear-gradient(90deg,#7cf9ff,#a46bff,#ff5fa2);color:#05060a;font-size:20px;font-weight:bold;padding:6px 12px;border-radius:6px");
console.log("Found your way here? Press / or try ↑↑↓↓←→←→BA on the page.");
