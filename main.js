/* ================================================================
 *  Content — edit here. Every text has an English (en) and Chinese (zh) version.
 *  内容配置 —— 改这里。每段文字都有英文 (en) 和中文 (zh) 两个版本。
 * ================================================================ */
const DEFAULT_LANG = "en"; // used only if the device language cannot be read

const CONFIG = {
  name: "Yang Li",
  skills: ["Java", "Python", "C++", "C#", "JavaScript", "React", "Node.js", "SQL", "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Jenkins", "Power BI"],
  // link is optional — leave it out and the card has no arrow / is not clickable
  projects: [
    { metric: "99.9%", metricLabel: { en: "uptime", zh: "可用性" },
      title: { en: "Cloud Microservices Platform", zh: "云端微服务平台" },
      desc: { en: "Designed and deployed a scalable microservices architecture on AWS, keeping 99.9% uptime while cutting operational costs by 10%.", zh: "在 AWS 上设计并部署可扩展的微服务架构，保持 99.9% 可用性，同时降低 10% 运维成本。" },
      tags: ["AWS", "Microservices", "Docker"] },
    { metric: "95%", metricLabel: { en: "accuracy", zh: "准确率" },
      title: { en: "Cat & Dog Image Classifier", zh: "猫狗图像分类器" },
      desc: { en: "A TensorFlow deep learning model deployed on AWS SageMaker with a web interface for real-time predictions. GPU acceleration cut latency by 20%.", zh: "基于 TensorFlow 的深度学习模型，部署在 AWS SageMaker 上，配有实时预测的网页界面；GPU 加速让延迟降低 20%。" },
      tags: ["TensorFlow", "SageMaker", "GPU"] },
    { metric: "+15%", metricLabel: { en: "transmission efficiency", zh: "传输效率" },
      title: { en: "Real-Time API for High-Speed Cameras", zh: "高速相机实时 API" },
      desc: { en: "RESTful APIs that process high-speed image data, with a back end optimized for real-time processing and high availability.", zh: "处理高速图像数据的 RESTful API，后端针对实时处理和高可用做了优化。" },
      tags: ["Python", "REST", "Docker"] },
    { metric: "−20%", metricLabel: { en: "API response time", zh: "API 响应时间" },
      title: { en: "Full-Stack Web Application", zh: "全栈 Web 应用" },
      desc: { en: "React front end, Node.js back end and PostgreSQL, with query optimization and caching, shipped through Jenkins CI/CD pipelines.", zh: "React 前端 + Node.js 后端 + PostgreSQL，通过查询优化和缓存提速，用 Jenkins CI/CD 持续交付。" },
      tags: ["React", "Node.js", "PostgreSQL", "Jenkins"] },
    { metric: "+15%", metricLabel: { en: "processing speed", zh: "处理速度" },
      title: { en: "Real-Time Image Processing", zh: "实时图像处理算法" },
      desc: { en: "Designed and optimized real-time image processing algorithms for high-speed camera systems, working closely with hardware engineers.", zh: "为高速相机系统设计并优化实时图像处理算法，与硬件工程师紧密配合解决系统集成问题。" },
      tags: ["Python", "Computer Vision", "Performance"] },
    { metric: "−30%", metricLabel: { en: "ticket resolution time", zh: "工单处理时间" },
      title: { en: "Workflow Automation", zh: "工作流自动化" },
      desc: { en: "Automated data analysis workflows with Python and Power BI, and tuned PostgreSQL indexes to make database queries 25% faster.", zh: "用 Python 和 Power BI 自动化数据分析流程，并优化 PostgreSQL 索引，让数据库查询提速 25%。" },
      tags: ["Python", "Power BI", "PostgreSQL"] },
  ],
  timeline: [
    { time: { en: "Aug 2023 — Present", zh: "2023.08 — 至今" }, title: { en: "Full Stack Engineer · MK Bear Present LTD", zh: "全栈工程师 · MK Bear Present LTD" },
      desc: { en: "Los Angeles. AWS microservices at 99.9% uptime, a React + Node.js web app that raised user engagement by 20%, and PostgreSQL tuning for 25% faster queries.", zh: "洛杉矶。AWS 微服务保持 99.9% 可用性；React + Node.js 网页应用让用户参与度提升 20%；PostgreSQL 调优让查询提速 25%。" } },
    { time: { en: "Dec 2021 — Aug 2023", zh: "2021.12 — 2023.08" }, title: { en: "Software Developer · Jin Hui Technology Smart Co., Ltd", zh: "软件开发工程师 · Jin Hui Technology Smart Co., Ltd" },
      desc: { en: "Remote. Real-time image processing for high-speed camera systems (+15% speed), performance testing, latency optimization and technical documentation.", zh: "远程。为高速相机系统开发实时图像处理（速度提升 15%），负责性能测试、延迟优化和技术文档。" } },
    { time: { en: "Sep 2021 — Nov 2021", zh: "2021.09 — 2021.11" }, title: { en: "Software Developer Intern · Jin Hui Technology", zh: "软件开发实习生 · Jin Hui Technology" },
      desc: { en: "Integrated AI models into data pipelines (+20% prediction accuracy) and automated preprocessing, cutting manual work by 25%.", zh: "把 AI 模型接入数据管道（预测准确率提升 20%），自动化数据预处理，减少 25% 人工工作量。" } },
    { time: { en: "Oct 2019 — Aug 2021", zh: "2019.10 — 2021.08" }, title: { en: "Hardware & Software Technician · Self-Employed", zh: "软硬件技术支持 · 自由职业" },
      desc: { en: "Handled 50+ client requests a day and built Python diagnostic tools that cut troubleshooting time by 40%.", zh: "每天处理 50+ 客户请求，开发 Python 诊断工具，让排障时间缩短 40%。" } },
    { time: { en: "2023", zh: "2023" }, title: { en: "Associate's, Software Engineering · Centennial College", zh: "软件工程副学士 · Centennial College" }, desc: { en: "", zh: "" } },
    { time: { en: "2020", zh: "2020" }, title: { en: "Bachelor's, Computer Science · Dalhousie University", zh: "计算机科学学士 · Dalhousie University" }, desc: { en: "", zh: "" } },
  ],
  // Visitor stats (GoatCounter, free & cookie-free). Put your site code here, e.g. "yangli"
  // after signing up at https://www.goatcounter.com — leave empty to disable.
  analytics: { goatcounter: "markli" },
  contact: {
    github: "https://github.com/MARKYangL",
    linkedin: "https://www.linkedin.com/in/yang-li-836444268/",
  },
};

/* UI strings — 界面文字 */
const I18N = {
  en: {
    "nav.about": "About", "nav.work": "Highlights", "nav.lab": "Projects", "nav.journey": "Journey", "nav.contact": "Contact",
    "nav.openTerm": "<kbd>/</kbd> Terminal",
    "hero.tag": "Full-Stack Software Engineer · Los Angeles", "hero.hello": "Hi, I'm", "hero.cta": "See highlights",
    "hero.sub": "I build scalable cloud systems — from AWS microservices to real-time image pipelines.", "hero.scroll": "SCROLL",
    "hero.hint": "✦ Sweep across the name · click anywhere for a shockwave",
    "hero.hintTouch": "✦ Drag across the name · tap for a shockwave",
    "about.title": "About",
    "about.lead": "I build <em>scalable systems</em> that <em>stay fast</em>.",
    "about.p1": "Full-stack software engineer with 4 years of experience designing and shipping cloud-based solutions — from distributed microservices on AWS to real-time image processing for high-speed camera systems.",
    "about.p2": "I care about operational excellence and performance: fewer outages, faster queries, less manual work. I work fluently in both English and Chinese.",
    "stats.years": "years of experience", "stats.yearsDetail": "Full-stack · Cloud", "stats.clouds": "cloud platforms", "stats.langs": "core languages", "stats.spoken": "working languages",
    "work.title": "Highlights", "work.sub": "Selected team projects I've contributed to.", "journey.title": "Journey", "contact.title": "Contact",
    "contact.linkedin": "Connect on LinkedIn",
    "lab.title": "Side Projects", "lab.sub": "Things I design and build on my own.",
    "lab.lens": "Real-time image processing and computer vision on the GPU, in the browser. Stack filters on your camera, or watch a highway enforcement camera at work on simulated and real traffic.",
    "lab.p1": "11 shader filters, including 5-pass Canny edge detection, Kuwahara oil paint and a bilateral cartoon effect",
    "lab.p2": "A traffic camera built from scratch: GPU background subtraction, vehicle tracking, calibrated speed measurement, lane-violation detection and licence plate reading (100% of plates and under 1% speed error against ground truth), also running on real freeway footage calibrated from its lane markings",
    "lab.p3": "GPU output verified pixel by pixel against a JavaScript reference, with a built-in CPU vs GPU benchmark",
    "lab.demo": "Live demo ↗", "lab.traffic": "Traffic camera ↗", "lab.code": "Source code",
    "contact.big": "Let's build<br /><span class=\"gradient\">something great.</span>",
    clock: "Los Angeles", locale: "en-US",
    title: "Yang Li · Full-Stack Software Engineer",
    meta: "Yang Li — full-stack software engineer in Los Angeles. Scalable cloud systems, AWS, Java, Python, React.",
  },
  zh: {
    "nav.about": "关于", "nav.work": "亮点", "nav.lab": "个人项目", "nav.journey": "经历", "nav.contact": "联系",
    "nav.openTerm": "<kbd>/</kbd> 终端",
    "hero.tag": "全栈软件工程师 · 洛杉矶", "hero.hello": "你好，我是", "hero.cta": "查看项目亮点",
    "hero.sub": "我做可扩展的云端系统——从 AWS 微服务到实时图像处理管道。", "hero.scroll": "向下滚动",
    "hero.hint": "✦ 用鼠标扫过名字 · 点击任意处释放冲击波",
    "hero.hintTouch": "✦ 手指划过名字 · 轻触释放冲击波",
    "about.title": "关于我",
    "about.lead": "我做 <em>可扩展</em>、<em>跑得快</em> 的系统。",
    "about.p1": "4 年经验的全栈软件工程师，设计并交付云端解决方案——从 AWS 上的分布式微服务，到高速相机系统的实时图像处理。",
    "about.p2": "我在意稳定性和性能：更少的故障、更快的查询、更少的重复劳动。中英文都能流利工作。",
    "stats.years": "年开发经验", "stats.yearsDetail": "全栈 · 云端", "stats.clouds": "个云平台", "stats.langs": "种主力编程语言", "stats.spoken": "种工作语言",
    "work.title": "项目亮点", "work.sub": "我参与过的部分团队项目。", "journey.title": "经历", "contact.title": "联系",
    "contact.linkedin": "在 LinkedIn 上联系我",
    "lab.title": "个人项目", "lab.sub": "我自己设计和开发的作品。",
    "lab.lens": "在浏览器里用 GPU 做实时图像处理和计算机视觉：可以给摄像头画面叠加滤镜，也可以看一个高速违章抓拍摄像头在模拟车流和真实录像上如何工作。",
    "lab.p1": "11 个着色器滤镜，包括 5 个 pass 的 Canny 边缘检测、Kuwahara 油画和双边滤波卡通效果",
    "lab.p2": "从零实现的交通摄像头：GPU 背景建模、车辆跟踪、基于标定的测速、压线检测和车牌识别（与真实值对比，车牌识别正确率 100%，测速误差 1% 以内），并能在用车道标线标定的真实高速录像上运行",
    "lab.p3": "GPU 结果与 JavaScript 参考实现逐像素比对验证，并内置 CPU 对比 GPU 的性能测试",
    "lab.demo": "在线体验 ↗", "lab.traffic": "交通摄像头 ↗", "lab.code": "源代码",
    "contact.big": "一起<br /><span class=\"gradient\">做点了不起的事。</span>",
    clock: "洛杉矶时间", locale: "zh-CN",
    title: "Yang Li · 全栈软件工程师",
    meta: "Yang Li —— 洛杉矶的全栈软件工程师，专注可扩展云系统、AWS、Java、Python、React。",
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
  // no saved choice: follow the visitor's device language (any Chinese variant → zh, anything else → en)
  const dev = ((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
  if (dev) return dev.startsWith("zh") ? "zh" : "en";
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
  <${p.link ? `a href="${p.link}" target="_blank" rel="noopener"` : "div"} class="card reveal" data-tilt>
    <div>
      <div class="num">0${i + 1}</div>
      ${p.link ? '<span class="arrow">↗</span>' : ""}
      <div class="metric"><b class="gradient">${p.metric}</b><span data-proj-metric="${i}"></span></div>
      <h3 data-proj-title="${i}"></h3>
      <p data-proj="${i}"></p>
    </div>
    <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
  </${p.link ? "a" : "div"}>`
  )
  .join("");
$("#timeline").innerHTML = CONFIG.timeline
  .map((_, i) => `<li class="reveal" data-tl="${i}"><time></time><h3></h3><p></p></li>`)
  .join("");
$("#year").textContent = new Date().getFullYear();

function applyLang() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = t("title");
  $('meta[name="description"]').content = t("meta");
  $$("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  if (!fine) $(".stage-hint").innerHTML = t("hero.hintTouch");
  $("#hello").dataset.text = t("hero.hello");
  $$("[data-proj]").forEach((el) => (el.textContent = L(CONFIG.projects[el.dataset.proj].desc)));
  $$("[data-proj-title]").forEach((el) => (el.textContent = L(CONFIG.projects[el.dataset.projTitle].title)));
  $$("[data-proj-metric]").forEach((el) => (el.textContent = L(CONFIG.projects[el.dataset.projMetric].metricLabel)));
  $$("[data-tl]").forEach((li) => {
    const it = CONFIG.timeline[li.dataset.tl];
    li.querySelector("time").textContent = L(it.time);
    li.querySelector("h3").textContent = L(it.title);
    li.querySelector("p").textContent = L(it.desc);
    li.querySelector("p").hidden = !L(it.desc);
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

let particles = null;
function start() {
  $$(".hero .reveal").forEach((el) => el.classList.add("in"));
  $$(".scramble").forEach((el, i) => setTimeout(() => scramble(el), i * 250));
  // let the text paint first, then spin up the particle engine
  requestAnimationFrame(() => setTimeout(() => {
    try { particles = initParticles(); } catch (e) { console.warn(e); }
    if (particles) particles.start();
    else document.documentElement.classList.add("no-webgl");
  }, 0));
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

/* ================================================================
 *  WebGL particle engine
 *  - Hero: the name "YANG" made of particles (sweep to scatter, click for a shockwave)
 *  - Scroll: morphs galaxy → sphere → DNA helix → torus knot
 *  - Depth of field, noise flow, additive glow
 * ================================================================ */
function initParticles() {
  const cvs = $("#bg");
  const gl = cvs.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!gl) return null;
  document.documentElement.classList.add("webgl");

  const mobile = innerWidth < 700 || matchMedia("(pointer: coarse)").matches;
  const N = mobile ? 18000 : 42000;
  const NAME_LINES = ["YANG LI"], NAME_LINES_NARROW = ["YANG", "LI"];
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

  const shapeFns = [];
  // galaxy
  shapeFns.push(() => {
    if (rnd() < 0.15) return [gauss() * 0.12, gauss() * 0.05, gauss() * 0.12];
    const arm = (rnd() * 3) | 0, r = Math.pow(rnd(), 0.7) * 1.1 + 0.04;
    const ang = r * 3.4 + arm * 2.0944 + gauss() * 0.22 / (r + 0.4);
    return [Math.cos(ang) * r + gauss() * 0.03, gauss() * 0.05 * (1.2 - r), Math.sin(ang) * r + gauss() * 0.03];
  });
  // sphere (fibonacci shell)
  shapeFns.push((i) => {
    const t = (i + 0.5) / N, phi = Math.acos(1 - 2 * t), th = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 0.95 + gauss() * 0.015;
    return [Math.sin(phi) * Math.cos(th) * r, Math.cos(phi) * r, Math.sin(phi) * Math.sin(th) * r];
  });
  // DNA double helix
  shapeFns.push(() => {
    const y = (rnd() - 0.5) * 2.4, a = y * 4.2;
    if (rnd() < 0.18) {
      const yq = Math.round(y * 8) / 8, aq = yq * 4.2, s = rnd() * 2 - 1;
      return [Math.cos(aq) * 0.38 * s, yq + gauss() * 0.006, Math.sin(aq) * 0.38 * s];
    }
    const side = rnd() < 0.5 ? 0 : Math.PI;
    return [Math.cos(a + side) * 0.38 + gauss() * 0.02, y, Math.sin(a + side) * 0.38 + gauss() * 0.02];
  });
  // torus knot (2,3)
  shapeFns.push(() => {
    const t = rnd() * Math.PI * 2, p = 2, q = 3, r = Math.cos(q * t) + 2;
    const s = 0.28, tube = 0.07 * Math.sqrt(rnd());
    const ang = rnd() * Math.PI * 2;
    return [r * Math.cos(p * t) * s + Math.cos(ang) * tube, -Math.sin(q * t) * s + Math.sin(ang) * tube, r * Math.sin(p * t) * s + gauss() * tube * 0.5];
  });

  // particle text
  const textBuf = new Float32Array(N * 3);
  let textHalfW = 1;
  const sampleCache = new Map();
  function sampleText() {
    const lines = aspect < 0.9 ? NAME_LINES_NARROW : NAME_LINES;
    const key = lines.join("|");
    if (sampleCache.has(key)) return sampleCache.get(key);
    const fs = 220, lh = fs * 1.02;
    const font = `700 ${fs}px "Space Grotesk", system-ui, sans-serif`;
    const c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true });
    x.font = font;
    const w = Math.ceil(Math.max(...lines.map((l) => x.measureText(l).width))) + 40;
    const h = Math.ceil(lh * lines.length + fs * 0.4);
    c.width = w; c.height = h;
    x.font = font; x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#fff";
    lines.forEach((l, k) => x.fillText(l, w / 2, fs * 0.2 + lh * (k + 0.5)));
    const d = x.getImageData(0, 0, w, h).data;
    const px = [];
    let x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (let yy = 0; yy < h; yy++)
      for (let xx = 0; xx < w; xx++)
        if (d[(yy * w + xx) * 4 + 3] > 128) {
          px.push(xx, yy);
          if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy;
        }
    const res = { px, x0, x1, y0, y1, ratio: (y1 - y0) / (x1 - x0) };
    sampleCache.set(key, res);
    return res;
  }
  function buildText(S, worldW) {
    const { px, x0, x1, y0, y1 } = S;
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
  const blank = new Float32Array(N * 3);
  const shapeGL = ["aS1", "aS2", "aS3", "aS4"].map((n) => attr(n, blank, 3));
  attr("aR", rand, 4);
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
  // the sphere also gives the intro its fly-in directions, so it is needed right away
  gl.bindBuffer(gl.ARRAY_BUFFER, shapeGL[1]);
  gl.bufferData(gl.ARRAY_BUFFER, build(shapeFns[1]), gl.STATIC_DRAW);
  shapeFns.forEach((fn, k) => k !== 1 && idle(() => {
    gl.bindBuffer(gl.ARRAY_BUFFER, shapeGL[k]);
    gl.bufferData(gl.ARRAY_BUFFER, build(fn), gl.STATIC_DRAW);
  }, { timeout: 1500 + k * 300 }));

  const U = {};
  ["uW0","uW1","uW2","uW3","uW4","uTime","uAspect","uDPR","uSizeK","uForce","uHover","uIntro","uFlow","uShapeScale","uTextHalfW","uRot","uMouse","uTrail","uTilt","uTextOffset","uShapeOffset","uClick"]
    .forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE); // additive glow
  gl.clearColor(0, 0, 0, 0);

  /* ---------- layout ---------- */
  const stage = $("#stage");
  let aspect = 1, dpr = 1;
  const anchors = [".hero", "#about", "#work", "#journey", "#contact"].map((s) => $(s));
  let tops = [0, 0, 0, 0, 0], stageBox = { cx: 0, cy: 0, w: 1, h: 1 };
  function measure() {
    tops = anchors.map((el, i) => (i === 0 ? 0 : el.getBoundingClientRect().top + scrollY));
    const r = stage.getBoundingClientRect();
    stageBox = { cx: r.left + r.width / 2, cy: r.top + scrollY + r.height / 2, w: r.width, h: r.height };
  }
  measure();
  if (window.ResizeObserver) new ResizeObserver(measure).observe(document.body);
  langListeners.push(() => requestAnimationFrame(measure));
  function layoutText() {
    measure();
    const u = 2 / innerHeight; // px → world units
    const S = sampleText();
    const worldW = Math.min(stageBox.w * u * 0.92, (stageBox.h * u * 0.9) / S.ratio, aspect * 1.9);
    buildText(S, worldW);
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
  if (document.fonts) document.fonts.ready.then(() => { sampleCache.clear(); layoutText(); });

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
  addEventListener("click", (e) => {
    if (e.target.closest("a, button, input, .term-overlay")) return;
    const [x, y] = toWorld(e.clientX, e.clientY);
    click = [x, y, time];
  });
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    [m.x, m.y] = toWorld(e.clientX, e.clientY);
    m.sx = m.tx = m.px = m.x; m.sy = m.ty = m.py = m.y; m.in = true;
  });

  /* ---------- scroll → shape ---------- */
  let lastScroll = scrollY, scrollVel = 0;
  function weights() {
    const mid = scrollY + innerHeight * 0.5;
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

  // Adaptive quality: if the device can't keep up, draw fewer particles (never below 30%);
  // if it has plenty of headroom for a while, slowly bring them back.
  const MIN_COUNT = Math.floor(N * 0.3);
  let drawCount = N, perfAcc = 0, perfFrames = 0, goodWindows = 0;
  function adapt(rawDt) {
    if (!started || intro < 1 || rawDt > 0.25) return; // skip intro & tab switches
    perfAcc += rawDt;
    if (++perfFrames < 45) return;
    const avg = perfAcc / perfFrames;
    perfAcc = 0; perfFrames = 0;
    if (avg > 1 / 40 && drawCount > MIN_COUNT) { drawCount = Math.max(MIN_COUNT, Math.floor(drawCount * 0.75)); goodWindows = 0; }
    else if (avg < 1 / 56) { if (++goodWindows >= 4 && drawCount < N) { drawCount = Math.min(N, Math.floor(drawCount * 1.15)); goodWindows = 0; } }
    else goodWindows = 0;
  }

  function frame(now) {
    const rawDt = (now - last) / 1000;
    const dt = Math.min(0.05, rawDt);
    last = now;
    adapt(rawDt);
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
    const [sx, sy] = toWorld(stageBox.cx, stageBox.cy - scrollY);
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
    gl.drawArrays(gl.POINTS, 0, drawCount);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return { start: () => (started = true), stats: () => ({ drawCount, N }) };
}

/* ---------------- Tilt cards (desktop only) ---------------- */
if (fine) {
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
  const end = +el.dataset.count, suf = el.dataset.suffix || "", dec = +(el.dataset.decimals || 0);
  if (suf === "∞") { el.textContent = "∞"; return; }
  const t0 = performance.now(), dur = 1600;
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 4));
    el.textContent = (p === 1 ? end : v).toFixed(dec) + (p === 1 ? suf : "");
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
const tickClock = () => ($("#clock").textContent = new Date().toLocaleTimeString(t("locale"), { hour12: false, timeZone: "America/Los_Angeles" }) + " · " + t("clock"));
tickClock();
setInterval(tickClock, 1000);
langListeners.push(tickClock);

/* ---------------- Interactive terminal ---------------- */
(function terminal() {
  const out = $("#term-out"), input = $("#term-in"), body = $("#term-body");
  const history = [];
  let hi = 0;
  const print = (html) => { const d = document.createElement("div"); d.className = "o"; d.innerHTML = html; out.appendChild(d); if (!$("#term-overlay").hidden) body.scrollTop = body.scrollHeight; };
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const TXT = {
    en: {
      welcome: `Welcome to <b>yang@universe</b> 👋  Type <b>help</b> to see commands.`,
      help: [["whoami", "who am I"], ["skills", "tech stack"], ["projects", "list projects"], ["contact", "get in touch"], ["github", "open GitHub"], ["neofetch", "system info"], ["date", "current time"], ["lang", "switch language (lang en / lang zh)"], ["matrix", "???"], ["clear", "clear screen"]],
      helpHead: "Available commands:",
      whoami: "Yang Li — full-stack software engineer in Los Angeles. 4 years of scalable cloud systems.",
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
      whoami: "Yang Li —— 洛杉矶的全栈软件工程师，4 年可扩展云系统经验。",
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
    projects: () => CONFIG.projects.map((p, i) => `<b>[${i + 1}]</b> ${L(p.title)} <span class="p">${p.metric} ${L(p.metricLabel)}</span>`).join("\n"),
    contact: () => `LinkedIn: <b>${CONFIG.contact.linkedin}</b>\nGitHub:   <b>${CONFIG.contact.github}</b>`,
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

  const overlay = $("#term-overlay");
  let lastFocus = null;
  const openTerm = () => {
    if (!overlay.hidden) return;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    input.focus({ preventScroll: true });
  };
  const closeTerm = () => {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };
  $("#open-term").addEventListener("click", openTerm);
  $("#term-close").addEventListener("click", closeTerm);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeTerm(); });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeTerm();
    else if (e.key === "/" && overlay.hidden && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); openTerm(); }
  });
  cmds.exit = () => { setTimeout(closeTerm, 150); return "bye 👋"; };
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

start();

/* ---------------- Visitor stats (only when configured, only on the real site) ---------------- */
if (CONFIG.analytics.goatcounter && /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname)) {
  const s = document.createElement("script");
  s.async = true;
  s.dataset.goatcounter = `https://${CONFIG.analytics.goatcounter}.goatcounter.com/count`;
  s.src = "https://gc.zgo.at/count.js";
  document.head.appendChild(s);
}
