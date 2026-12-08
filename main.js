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

/* ---------------- 3D 粒子背景（随滚动变形） ---------------- */
(function particles() {
  const cvs = $("#bg"), ctx = cvs.getContext("2d");
  const N = innerWidth < 700 ? 900 : 1800;
  let W, H, DPR;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  // 预计算几种形状：球体 / 环面 / 波浪 / 螺旋
  const shapes = [[], [], [], []];
  for (let i = 0; i < N; i++) {
    const t = i / N;
    // 球（斐波那契分布）
    const phi = Math.acos(1 - 2 * t), th = Math.PI * (1 + Math.sqrt(5)) * i;
    shapes[0].push([Math.sin(phi) * Math.cos(th), Math.sin(phi) * Math.sin(th), Math.cos(phi)]);
    // 环面
    const u = t * Math.PI * 2 * 1, v = (i * 0.618 * Math.PI * 2) % (Math.PI * 2);
    const R = 0.85, r = 0.35;
    shapes[1].push([(R + r * Math.cos(v)) * Math.cos(u * 1), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]);
    // 波浪平面
    const gx = (i % 45) / 22 - 1, gz = Math.floor(i / 45) / (N / 45 / 2) - 1;
    shapes[2].push([gx * 1.4, Math.sin(gx * 4) * Math.cos(gz * 4) * 0.2, gz * 1.4]);
    // 双螺旋
    const a = t * Math.PI * 16, side = i % 2 ? 1 : -1;
    shapes[3].push([Math.cos(a) * 0.5 * side, (t - 0.5) * 2.4, Math.sin(a) * 0.5 * side]);
  }
  const pts = shapes[0].map((p) => [...p]);
  const hue = Array.from({ length: N }, (_, i) => i / N);

  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = cvs.width = innerWidth * DPR;
    H = cvs.height = innerHeight * DPR;
    cvs.style.width = innerWidth + "px";
    cvs.style.height = innerHeight + "px";
  }
  resize();
  addEventListener("resize", resize);
  addEventListener("pointermove", (e) => {
    mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
  });

  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);
  const C1 = [124, 249, 255], C2 = [164, 107, 255], C3 = [255, 95, 162];
  const mix = (t) => {
    const [a, b, k] = t < 0.5 ? [C1, C2, t * 2] : [C2, C3, (t - 0.5) * 2];
    return a.map((v, i) => Math.round(lerp(v, b[i], k)));
  };
  const colors = hue.map((h) => mix(h));

  let time = 0;
  function frame() {
    time += 0.004;
    mouse.x = lerp(mouse.x, mouse.tx, 0.05);
    mouse.y = lerp(mouse.y, mouse.ty, 0.05);

    // 根据滚动进度在形状之间插值
    const max = document.documentElement.scrollHeight - innerHeight || 1;
    const prog = (scrollY / max) * (shapes.length - 1);
    const si = Math.min(shapes.length - 2, Math.floor(prog));
    const k = ease(Math.min(1, prog - si));
    const A = shapes[si], B = shapes[si + 1];

    ctx.clearRect(0, 0, W, H);
    const ry = time + mouse.x * 0.6, rx = 0.3 + mouse.y * 0.4 + Math.sin(time * 0.7) * 0.1;
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const scale = Math.min(W, H) * 0.36;
    const ox = W * (innerWidth > 900 ? 0.68 : 0.5), oy = H * 0.5;
    ctx.globalCompositeOperation = "lighter";

    for (let i = 0; i < N; i++) {
      const p = pts[i];
      const tx = lerp(A[i][0], B[i][0], k), tz = lerp(A[i][2], B[i][2], k);
      let ty = lerp(A[i][1], B[i][1], k);
      if (si === 1 || si === 2) ty += Math.sin(tx * 3 + time * 6) * 0.05 * (si === 2 ? 1 - k : k);
      p[0] = lerp(p[0], tx, 0.08); p[1] = lerp(p[1], ty, 0.08); p[2] = lerp(p[2], tz, 0.08);

      // 旋转
      let x = p[0] * cy - p[2] * sy;
      let z = p[0] * sy + p[2] * cy;
      let y = p[1] * cx - z * sx;
      z = p[1] * sx + z * cx;

      const persp = 2.6 / (2.6 + z);
      const X = ox + x * scale * persp, Y = oy + y * scale * persp;
      const size = Math.max(0.4, persp * 1.6 * DPR);
      const alpha = Math.max(0.08, Math.min(1, (1.4 - z) * 0.5));
      const c = colors[i];
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
      ctx.fillRect(X, Y, size, size);
    }
    ctx.globalCompositeOperation = "source-over";
    if (!reduced) requestAnimationFrame(frame);
  }
  frame();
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
