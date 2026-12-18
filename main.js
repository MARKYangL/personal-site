/* ================================================================
 *  Content. Every text has an English (en) and a Chinese (zh) version.
 * ================================================================ */
const DEFAULT_LANG = "en"; // used only if the device language cannot be read

const CONFIG = {
  name: "Yang Li",
  skills: ["Java", "Python", "JavaScript", "React", "Node.js", "SQL", "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Jenkins", "Power BI", "TypeScript", "WebGL2", "Cloudflare Workers", "Gemini API"],
  // link is optional — leave it out and the card has no arrow / is not clickable
  projects: [
    { metric: "99.9%", metricLabel: { en: "uptime", zh: "可用性" },
      title: { en: "Cloud Microservices Platform", zh: "云端微服务平台" },
      desc: { en: "Designed and deployed a scalable microservices architecture on AWS, keeping 99.9% uptime while cutting operational costs by 10%.", zh: "在 AWS 上设计并部署可扩展的微服务架构，保持 99.9% 可用性，同时降低 10% 运维成本。" },
      tags: ["AWS", "Microservices", "Docker"] },
    { metric: "−20%", metricLabel: { en: "API response time", zh: "API 响应时间" },
      title: { en: "Full-Stack Web Application", zh: "全栈 Web 应用" },
      desc: { en: "React front end, Node.js back end and PostgreSQL, with query optimization and caching, shipped through Jenkins CI/CD pipelines.", zh: "基于 React、Node.js 和 PostgreSQL，通过查询优化和缓存缩短响应时间，并用 Jenkins 搭建 CI/CD 持续交付。" },
      tags: ["React", "Node.js", "PostgreSQL", "Jenkins"] },
    { metric: "+15%", metricLabel: { en: "processing speed", zh: "处理速度" },
      title: { en: "Real-Time Imaging for High-Speed Cameras", zh: "高速相机实时图像处理" },
      desc: { en: "Designed and optimized real-time image processing algorithms and the RESTful APIs that carry high-speed camera data, working closely with hardware engineers.", zh: "为高速相机系统设计并优化实时图像处理算法和图像数据传输的 RESTful API，与硬件工程师紧密协作。" },
      tags: ["Python", "Computer Vision", "REST"] },
    { metric: "+20%", metricLabel: { en: "prediction accuracy", zh: "预测准确率" },
      title: { en: "AI Data Pipeline", zh: "AI 数据管道" },
      desc: { en: "Integrated AI models into data pipelines, raising prediction accuracy by 20%, and automated data preprocessing to cut manual work by 25%.", zh: "将 AI 模型接入数据管道，预测准确率提升 20%；实现数据预处理自动化，人工工作量减少 25%。" },
      tags: ["Machine Learning", "Data Pipelines", "Automation"] },
    { metric: "−30%", metricLabel: { en: "ticket resolution time", zh: "工单处理时间" },
      title: { en: "Workflow Automation", zh: "工作流自动化" },
      desc: { en: "Automated data analysis workflows with Python and Power BI, so support tickets were resolved 30% faster.", zh: "用 Python 和 Power BI 实现数据分析流程自动化，工单处理时间缩短 30%。" },
      tags: ["Python", "Power BI", "Automation"] },
  ],
  // side projects, listed by the terminal's "projects" command (the cards are in index.html)
  side: [
    { name: "Lens", url: "https://markyangl.github.io/lens/", what: { en: "GPU computer vision in the browser", zh: "浏览器里的 GPU 计算机视觉" } },
    { name: "Traffic Watch", url: "https://markyangl.github.io/traffic-watch/", what: { en: "hourly freeway speed dashboard", zh: "每小时更新的高速车速看板" } },
    { name: "Traffic Insights", url: "https://markyangl.github.io/traffic-insights/", what: { en: "weekly traffic reports in Python", zh: "用 Python 生成的每周车流报告" } },
    { name: "Traffic Ask", url: "https://markyangl.github.io/traffic-ask/", what: { en: "ask traffic data in plain language", zh: "用自然语言问车流数据" } },
  ],
  timeline: [
    { time: { en: "Aug 2023 — Present", zh: "2023.08 — 至今" }, title: { en: "Full Stack Engineer · MK Bear Present LTD", zh: "全栈工程师 · MK Bear Present LTD" },
      desc: { en: "AWS microservices at 99.9% uptime, a React + Node.js web app that raised user engagement by 20%, and PostgreSQL tuning for 25% faster queries.", zh: "负责 AWS 微服务（可用性 99.9%）；开发 React + Node.js Web 应用，用户参与度提升 20%；PostgreSQL 调优使查询提速 25%。" } },
    { time: { en: "Dec 2021 — Aug 2023", zh: "2021.12 — 2023.08" }, title: { en: "Software Developer · Jin Hui Technology Smart Co., Ltd", zh: "软件开发工程师 · Jin Hui Technology Smart Co., Ltd" },
      desc: { en: "Remote. Real-time image processing for high-speed camera systems (+15% speed), performance testing, latency optimization and technical documentation.", zh: "远程工作。为高速相机系统开发实时图像处理（处理速度提升 15%），并负责性能测试、延迟优化和技术文档。" } },
    { time: { en: "Sep 2021 — Nov 2021", zh: "2021.09 — 2021.11" }, title: { en: "Software Developer Intern · Jin Hui Technology", zh: "软件开发实习生 · Jin Hui Technology" },
      desc: { en: "Integrated AI models into data pipelines (+20% prediction accuracy) and automated preprocessing, cutting manual work by 25%.", zh: "将 AI 模型接入数据管道（预测准确率提升 20%），并实现数据预处理自动化，人工工作量减少 25%。" } },
    { time: { en: "Oct 2019 — Aug 2021", zh: "2019.10 — 2021.08" }, title: { en: "Hardware & Software Technician · Self-Employed", zh: "软硬件技术支持 · 自由职业" },
      desc: { en: "Handled 50+ client requests a day and built Python diagnostic tools that cut troubleshooting time by 40%.", zh: "每天处理 50 多个客户请求；开发 Python 诊断工具，排障时间缩短 40%。" } },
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
    "hero.sub": "I build scalable cloud systems — from AWS microservices and real-time image pipelines to AI apps.",
    "about.title": "About",
    "about.lead": "I build <em>scalable systems</em> that <em>stay fast</em>.",
    "about.p1": "Full-stack software engineer with 4 years of experience designing and shipping cloud-based solutions — from distributed microservices on AWS to real-time image processing for high-speed camera systems.",
    "about.p2": "I care about operational excellence and performance: fewer outages, faster queries, less manual work. On my own I build computer vision on the GPU and AI apps that answer only from real data. I work fluently in both English and Chinese.",
    "stats.years": "years of experience", "stats.yearsDetail": "Full-stack · Cloud", "stats.langs": "core languages",
    "work.title": "Highlights", "work.sub": "Selected team projects I've contributed to.", "journey.title": "Journey", "contact.title": "Contact",
    "contact.linkedin": "Connect on LinkedIn", "resume": "Résumé (PDF)",
    "lab.title": "Side Projects", "lab.sub": "Things I design and build on my own.",
    "lab.lens": "Real-time image processing and computer vision on the GPU, in the browser: camera filters, and a highway camera that tracks, times and reads cars.",
    "lab.p2": "Tracking, calibrated speed and plate reading, scored against simulator ground truth: 100% of plates, under 1% speed error",
    "lab.p4": "A YOLOX-Tiny network on the same WebGL2 engine, with no inference library, finds cars in real footage at night and in stopped traffic",
    "lab.demo": "Live demo ↗", "lab.traffic": "Traffic camera ↗", "tw.desc": "Speed and volume from live freeway cameras, measured by Lens on a schedule and published to a public dashboard.", "tw.p1": "An hourly GitHub Actions job runs Lens in headless Chrome on public Caltrans cameras; only numbers are kept, never video or plates", "tw.p2": "When an operator turns a camera, Lens calibrates the new view by itself and measures only if its self-checks pass; a Python job (pandas, matplotlib, pytest) publishes a weekly report", "tw.dash": "Dashboard ↗", "tw.weekly": "Weekly report ↗", "ta.desc": "Ask about freeway traffic in English or Chinese; an AI model answers with a chart, using only typed data queries.", "ta.p1": "Gemini calls six validated data tools; every query is shown under the answer, and charts are drawn from the data", "ta.p2": "Cloudflare Workers and D1 on the free plan, statistics in SQL; a weekly evaluation of 23 questions against the real model scores 21 to 23", "lab.code": "Source code",
    "contact.big": "Open to full-stack and cloud engineering roles.", "contact.note": "LinkedIn is the quickest way to reach me.",
    locale: "en-US",
    title: "Yang Li · Full-Stack Software Engineer",
    meta: "Yang Li — full-stack software engineer: cloud systems on AWS, real-time computer vision, and AI apps. Projects: Lens, Traffic Watch, Traffic Ask.",
  },
  zh: {
    "nav.about": "关于", "nav.work": "亮点", "nav.lab": "个人项目", "nav.journey": "经历", "nav.contact": "联系",
    "nav.openTerm": "终端",
    "hero.tag": "全栈软件工程师", "hero.cta": "查看个人项目",
    "hero.sub": "专注可扩展的云端系统，涵盖 AWS 微服务、实时图像处理和 AI 应用。",
    "about.title": "关于我",
    "about.lead": "专注打造<em>可扩展</em>、<em>高性能</em>的系统。",
    "about.p1": "全栈软件工程师，4 年工作经验，主要负责云端系统的设计与落地：从 AWS 上的分布式微服务，到高速相机的实时图像处理。",
    "about.p2": "我重视系统的稳定性和性能，追求故障更少、查询更快、人工操作更少。工作之外，我也在做自己的项目：在浏览器里用 GPU 跑计算机视觉，以及一个只依据真实数据作答的 AI 问答应用。中英文均可作为工作语言。",
    "stats.years": "年开发经验", "stats.yearsDetail": "全栈 · 云端", "stats.langs": "种主力编程语言",
    "work.title": "项目亮点", "work.sub": "我参与过的部分团队项目。", "journey.title": "经历", "contact.title": "联系",
    "contact.linkedin": "在 LinkedIn 上联系我", "resume": "简历 (PDF)",
    "lab.title": "个人项目", "lab.sub": "独立设计并开发的项目。",
    "lab.lens": "在浏览器中用 GPU 做实时图像处理和计算机视觉：既有摄像头滤镜，也有一套能跟踪车辆、测速和识别车牌的高速公路摄像头系统。",
    "lab.p2": "车辆跟踪、基于标定的测速和车牌识别，以模拟器真值为基准评估：车牌识别准确率 100%，测速误差低于 1%",
    "lab.p4": "YOLOX-Tiny 神经网络运行在同一个 WebGL2 引擎上，不依赖任何推理库；在真实路况录像中，夜间和拥堵时也能稳定检出车辆",
    "lab.demo": "在线体验 ↗", "lab.traffic": "交通摄像头 ↗", "tw.desc": "基于 Lens 定时测量公开高速摄像头的车速与车流量，结果发布在公开看板上。", "tw.p1": "GitHub Actions 每小时在无头 Chrome 中运行 Lens，分析 Caltrans 公开摄像头；只保存统计数字，不保存视频，也不识别车牌", "tw.p2": "摄像头被操作员转动后，Lens 会自动标定新视角，自检通过才测量；另有 Python 任务（pandas、matplotlib、pytest）每周根据数据发布报告", "tw.dash": "在线看板 ↗", "tw.weekly": "每周报告 ↗", "ta.desc": "用中文或英文提问高速公路的车流情况，AI 以图表作答；所有数字都来自固定的数据查询。", "ta.p1": "Gemini 只能调用六个经过参数校验的数据工具；每次查询都会列在回答下方，图表直接由数据生成", "ta.p2": "基于 Cloudflare Workers + D1 免费套餐，统计在 SQL 中完成；每周用 23 道题评测真实模型，通过 21–23 道", "lab.code": "源代码",
    "contact.big": "正在寻找全栈开发和云计算方向的工作机会。", "contact.note": "在 LinkedIn 上联系我最快。",
    locale: "zh-CN",
    title: "Yang Li · 全栈软件工程师",
    meta: "Yang Li —— 全栈软件工程师：AWS 云系统、实时计算机视觉和 AI 应用。个人项目：Lens、Traffic Watch、Traffic Ask。",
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
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const clipIO = new IntersectionObserver((entries) => entries.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { threshold: 0.25 });
  $$(".demo-video").forEach((v) => clipIO.observe(v));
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

const navLinks = $$(".bar nav a");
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
      sideHead: "Side projects:", teamHead: "Team highlights:",
      help: [["whoami", "who am I"], ["skills", "tech stack"], ["projects", "list projects"], ["contact", "get in touch"], ["github", "open GitHub"], ["neofetch", "system info"], ["date", "current time"], ["lang", "switch language (lang en / lang zh)"], ["matrix", "???"], ["clear", "clear screen"]],
      helpHead: "Available commands:",
      whoami: "Yang Li — full-stack software engineer. 4 years of scalable cloud systems, plus computer vision and AI side projects.",
      opening: "Opening GitHub…", neo: "Wake up, Neo…",
      sudo: `<span class="p">Permission denied.</span> But we love the curiosity 😎`,
      secret: "🤫 The secret: write more code, attend fewer meetings.",
      nf: (c) => `command not found: ${c}  — try <b>help</b>`,
      uptime: "never goes down", langOk: "Language switched to English.",
    },
    zh: {
      welcome: `欢迎来到 <b>yang@universe</b> 👋  输入 <b>help</b> 查看命令。`,
      sideHead: "个人项目：", teamHead: "团队项目亮点：",
      help: [["whoami", "我是谁"], ["skills", "技能栈"], ["projects", "作品列表"], ["contact", "联系方式"], ["github", "打开 GitHub"], ["neofetch", "系统信息"], ["date", "当前时间"], ["lang", "切换语言（lang en / lang zh）"], ["matrix", "？？？"], ["clear", "清屏"]],
      helpHead: "可用命令：",
      whoami: "Yang Li —— 全栈软件工程师，4 年可扩展云系统经验；个人项目涉及计算机视觉和 AI 应用。",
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
    projects: () => [
      T().sideHead,
      ...CONFIG.side.map((p) => `  <b>${p.name.padEnd(17)}</b> ${L(p.what)}  <a href="${p.url}" target="_blank" rel="noopener">${p.url.replace("https://", "")}</a>`),
      T().teamHead,
      ...CONFIG.projects.map((p, i) => `  <b>[${i + 1}]</b> ${L(p.title)} <span class="p">${p.metric} ${L(p.metricLabel)}</span>`),
    ].join("\n"),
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
