/* ================================================================
 *  Content. Every text has an English (en) and a Chinese (zh) version.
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
    { metric: "−20%", metricLabel: { en: "API response time", zh: "API 响应时间" },
      title: { en: "Full-Stack Web Application", zh: "全栈 Web 应用" },
      desc: { en: "React front end, Node.js back end and PostgreSQL, with query optimization and caching, shipped through Jenkins CI/CD pipelines.", zh: "React 前端 + Node.js 后端 + PostgreSQL，通过查询优化和缓存提速，用 Jenkins CI/CD 持续交付。" },
      tags: ["React", "Node.js", "PostgreSQL", "Jenkins"] },
    { metric: "+15%", metricLabel: { en: "processing speed", zh: "处理速度" },
      title: { en: "Real-Time Imaging for High-Speed Cameras", zh: "高速相机实时图像处理" },
      desc: { en: "Designed and optimized real-time image processing algorithms and the RESTful APIs that carry high-speed camera data, working closely with hardware engineers.", zh: "为高速相机系统设计并优化实时图像处理算法，以及传输图像数据的 RESTful API，与硬件工程师紧密配合。" },
      tags: ["Python", "Computer Vision", "REST"] },
    { metric: "+20%", metricLabel: { en: "prediction accuracy", zh: "预测准确率" },
      title: { en: "AI Data Pipeline", zh: "AI 数据管道" },
      desc: { en: "Integrated AI models into data pipelines, raising prediction accuracy by 20%, and automated data preprocessing to cut manual work by 25%.", zh: "把 AI 模型接入数据管道，预测准确率提升 20%；自动化数据预处理，减少 25% 人工工作量。" },
      tags: ["Machine Learning", "Data Pipelines", "Automation"] },
    { metric: "−30%", metricLabel: { en: "ticket resolution time", zh: "工单处理时间" },
      title: { en: "Workflow Automation", zh: "工作流自动化" },
      desc: { en: "Automated data analysis workflows with Python and Power BI, and tuned PostgreSQL indexes to make database queries 25% faster.", zh: "用 Python 和 Power BI 自动化数据分析流程，并优化 PostgreSQL 索引，让数据库查询提速 25%。" },
      tags: ["Python", "Power BI", "PostgreSQL"] },
  ],
  timeline: [
    { time: { en: "Aug 2023 — Present", zh: "2023.08 — 至今" }, title: { en: "Full Stack Engineer · MK Bear Present LTD", zh: "全栈工程师 · MK Bear Present LTD" },
      desc: { en: "AWS microservices at 99.9% uptime, a React + Node.js web app that raised user engagement by 20%, and PostgreSQL tuning for 25% faster queries.", zh: "AWS 微服务保持 99.9% 可用性；React + Node.js 网页应用让用户参与度提升 20%；PostgreSQL 调优让查询提速 25%。" } },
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

/* UI strings */
const I18N = {
  en: {
    "nav.about": "About", "nav.work": "Highlights", "nav.lab": "Projects", "nav.journey": "Journey", "nav.contact": "Contact",
    "nav.openTerm": "Terminal",
    "hero.tag": "Full-Stack Software Engineer", "hero.cta": "See projects",
    "hero.sub": "I build scalable cloud systems — from AWS microservices to real-time image pipelines.",
    "about.title": "About",
    "about.lead": "I build <em>scalable systems</em> that <em>stay fast</em>.",
    "about.p1": "Full-stack software engineer with 4 years of experience designing and shipping cloud-based solutions — from distributed microservices on AWS to real-time image processing for high-speed camera systems.",
    "about.p2": "I care about operational excellence and performance: fewer outages, faster queries, less manual work. I work fluently in both English and Chinese.",
    "stats.years": "years of experience", "stats.yearsDetail": "Full-stack · Cloud", "stats.langs": "core languages",
    "work.title": "Highlights", "work.sub": "Selected team projects I've contributed to.", "journey.title": "Journey", "contact.title": "Contact",
    "contact.linkedin": "Connect on LinkedIn",
    "lab.title": "Side Projects", "lab.sub": "Things I design and build on my own.",
    "lab.lens": "Real-time image processing and computer vision on the GPU, in the browser. Stack filters on your camera, or watch a highway enforcement camera at work on simulated and real traffic.",
    "lab.p1": "11 shader filters, including 5-pass Canny edge detection, Kuwahara oil paint and a bilateral cartoon effect",
    "lab.p2": "A traffic camera built from scratch: vehicle tracking, calibrated speed measurement, lane-violation detection and licence plate reading, scored against simulator ground truth (100% of plates, under 1% speed error)",
    "lab.p4": "On real freeway footage and public Caltrans cameras, a YOLOX-Tiny neural network runs on the same WebGL2 engine with no inference library, so it still sees cars at night and in stopped traffic",
    "lab.p3": "GPU output verified pixel by pixel against a JavaScript reference, with a built-in CPU vs GPU benchmark",
    "lab.demo": "Live demo ↗", "lab.traffic": "Traffic camera ↗", "tw.desc": "Speed and volume from live freeway cameras, measured by Lens on a schedule and published to a public dashboard.", "tw.p1": "A GitHub Actions job records a few minutes of each public Caltrans camera about every hour and runs it through Lens in headless Chrome", "tw.p2": "Only numbers are kept: no video is stored and plates are never read. When an operator turns a camera, Lens calibrates the new view by itself from the lane markings and the traffic; a window it cannot measure is recorded with its reason", "tw.p3": "React and TypeScript dashboard on GitHub Pages: hourly speed percentiles, a weekday × hour heatmap and availability, in English and Chinese", "tw.dash": "Dashboard ↗", "ta.desc": "Ask about freeway traffic in English or Chinese; an AI model answers with a chart, using only typed data queries.", "ta.p1": "Gemini calls six validated data tools and answers only from their results; every query is listed under the answer, and the chart is drawn from the data, not the model's text", "ta.p2": "Serverless on Cloudflare's free plan: a Worker with D1 (SQLite), statistics computed in SQL to fit 10 ms of CPU per request, deployed by GitHub Actions, at no cost", "ta.p3": "An automatic evaluation of 23 questions in English and Chinese, including refusals and date ranges asked at midnight: 21 of 23 on the first run", "lab.code": "Source code",
    "contact.big": "Open to full-stack and cloud engineering roles.", "contact.note": "LinkedIn is the quickest way to reach me.",
    locale: "en-US",
    title: "Yang Li · Full-Stack Software Engineer",
    meta: "Yang Li — full-stack software engineer. Scalable cloud systems, AWS, Java, Python, React.",
  },
  zh: {
    "nav.about": "关于", "nav.work": "亮点", "nav.lab": "个人项目", "nav.journey": "经历", "nav.contact": "联系",
    "nav.openTerm": "终端",
    "hero.tag": "全栈软件工程师", "hero.cta": "查看个人项目",
    "hero.sub": "我做可扩展的云端系统——从 AWS 微服务到实时图像处理管道。",
    "about.title": "关于我",
    "about.lead": "我做 <em>可扩展</em>、<em>跑得快</em> 的系统。",
    "about.p1": "4 年经验的全栈软件工程师，设计并交付云端解决方案——从 AWS 上的分布式微服务，到高速相机系统的实时图像处理。",
    "about.p2": "我在意稳定性和性能：更少的故障、更快的查询、更少的重复劳动。中英文都能流利工作。",
    "stats.years": "年开发经验", "stats.yearsDetail": "全栈 · 云端", "stats.langs": "种主力编程语言",
    "work.title": "项目亮点", "work.sub": "我参与过的部分团队项目。", "journey.title": "经历", "contact.title": "联系",
    "contact.linkedin": "在 LinkedIn 上联系我",
    "lab.title": "个人项目", "lab.sub": "我自己设计和开发的作品。",
    "lab.lens": "在浏览器里用 GPU 做实时图像处理和计算机视觉：可以给摄像头画面叠加滤镜，也可以看一个高速违章抓拍摄像头在模拟车流和真实录像上如何工作。",
    "lab.p1": "11 个着色器滤镜，包括 5 个 pass 的 Canny 边缘检测、Kuwahara 油画和双边滤波卡通效果",
    "lab.p2": "从零实现的交通摄像头：车辆跟踪、基于标定的测速、压线检测和车牌识别，并用模拟器的真实值评分（车牌识别正确率 100%，测速误差 1% 以内）",
    "lab.p4": "在真实高速录像和公开的 Caltrans 摄像头上，YOLOX-Tiny 神经网络运行在同一个 WebGL2 引擎上，不依赖任何推理库，夜间和拥堵停车时也能识别车辆",
    "lab.p3": "GPU 结果与 JavaScript 参考实现逐像素比对验证，并内置 CPU 对比 GPU 的性能测试",
    "lab.demo": "在线体验 ↗", "lab.traffic": "交通摄像头 ↗", "tw.desc": "用 Lens 定时测量公开高速摄像头的车速和车流量，并发布到公开看板。", "tw.p1": "GitHub Actions 定时任务大约每小时把每个 Caltrans 公开摄像头录几分钟，在无头 Chrome 里交给 Lens 分析", "tw.p2": "只保留数字：不保存任何视频，从不识别车牌。调度员转动摄像头后，Lens 会根据车道线和车流自己标定新视角；测不了的时段也会记录原因", "tw.p3": "React + TypeScript 看板部署在 GitHub Pages：每小时车速分位数、星期 × 小时热力图和可用率，支持中英文", "tw.dash": "在线看板 ↗", "ta.desc": "用中文或英文问高速公路车流，AI 模型给出带图表的回答，数字只能来自固定的数据查询。", "ta.p1": "Gemini 只能调用六个带参数校验的数据工具，只根据查询结果回答；每次查询都列在回答下面，图表直接用数据画，不用模型的文字", "ta.p2": "运行在 Cloudflare 免费计划上的无服务器后端：Worker 加 D1（SQLite），统计放在 SQL 里算，满足每次请求 10 毫秒 CPU 的限制，GitHub Actions 自动部署，零成本", "ta.p3": "自动评测 23 道中英文题目，包括该拒绝的问题和半夜提问的日期范围：第一次运行通过 21 道", "lab.code": "源代码",
    "contact.big": "正在寻找全栈和云方向的工作机会。", "contact.note": "在 LinkedIn 上联系我最快。",
    locale: "zh-CN",
    title: "Yang Li · 全栈软件工程师",
    meta: "Yang Li —— 全栈软件工程师，专注可扩展云系统、AWS、Java、Python、React。",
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
$("#cards").innerHTML = CONFIG.projects
  .map(
    (p, i) => `
  <${p.link ? `a href="${p.link}" target="_blank" rel="noopener"` : "div"} class="card reveal">
    <div class="metric"><b>${p.metric}</b><span data-proj-metric="${i}"></span></div>
    <h3 data-proj-title="${i}"></h3>
    <p data-proj="${i}"></p>
    <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
  </${p.link ? "a" : "div"}>`
  )
  .join("");
$("#timeline").innerHTML = CONFIG.timeline
  .map((_, i) => `<li data-tl="${i}"><time></time><h3></h3><p></p></li>`)
  .join("");
$("#year").textContent = new Date().getFullYear();

function applyLang() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = t("title");
  $('meta[name="description"]').content = t("meta");
  $$("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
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
  $$("#lang-toggle [data-l]").forEach((s) => { s.classList.toggle("on", s.dataset.l === lang); s.setAttribute("aria-pressed", s.dataset.l === lang); });
  $("#lang-toggle").dataset.on = lang;
  langListeners.forEach((fn) => fn());
}
applyLang();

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
    document.documentElement.classList.remove("switching");
  }, reduced ? 0 : 250);
}
$$("#lang-toggle [data-l]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.l)));

function start() {
  $$(".hero .reveal").forEach((el) => el.classList.add("in"));
}

/* ---------------- Demo video: plays only while visible, never with reduced motion ---------------- */
const demo = $(".demo-video");
if (demo && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  new IntersectionObserver(([e]) => (e.isIntersecting ? demo.play().catch(() => {}) : demo.pause()), { threshold: 0.25 }).observe(demo);
}

/* ---------------- Scroll: reveal / nav highlight ---------------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = Math.min(4, Math.max(0, siblings.indexOf(el))) * 60 + "ms";
    el.classList.add("in");
    io.unobserve(el);
  }),
  { threshold: 0.15 }
);
$$(".reveal").forEach((el) => { if (!el.closest(".hero")) io.observe(el); });

const navLinks = $$(".nav nav a");
const navIO = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }),
  { rootMargin: "-50% 0px -50% 0px" }
);
$$("section[id]").forEach((s) => navIO.observe(s));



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
      whoami: "Yang Li — full-stack software engineer. 4 years of scalable cloud systems.",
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
      whoami: "Yang Li —— 全栈软件工程师，4 年可扩展云系统经验。",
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
      print(`<span class="prompt">yang@universe:~$</span> ${esc(raw)}`);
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

/* ---------------- Easter egg: matrix rain ---------------- */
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
    x.fillStyle = "#3dff9a"; x.font = "15px ui-monospace, Menlo, monospace";
    drops.forEach((d, i) => {
      x.fillText(chars[(Math.random() * chars.length) | 0], i * 16, d * 16);
      drops[i] = d * 16 > c.height && Math.random() > 0.975 ? 0 : d + 1;
    });
    if (n++ < 240) requestAnimationFrame(draw);
    else { c.style.opacity = 0; setTimeout(() => c.remove(), 1000); }
  })();
}

/* ---------------- Easter egg: Konami code ---------------- */
(() => {
  const seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  let i = 0;
  addEventListener("keydown", (e) => {
    i = e.key === seq[i] ? i + 1 : 0;
    if (i === seq.length) { i = 0; document.documentElement.style.filter = "hue-rotate(180deg)"; setTimeout(() => (document.documentElement.style.filter = ""), 4000); }
  });
})();

console.log("%c Hi there 👋 ", "background:#007AFF;color:#fff;font-size:20px;font-weight:600;padding:6px 12px;border-radius:8px");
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
