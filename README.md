# Yang · Personal Site

一个零依赖、纯静态的个人主页，中英双语（默认英文）。

A zero-dependency static personal site, bilingual (English by default, Chinese available).

## 特性

- 中英双语：导航栏 `EN / 中` 一键切换，自动记住选择；`?lang=zh` 直接打开中文版；终端里输入 `lang` 也能切换
- WebGL 粒子引擎（桌面约 4.2 万、手机约 1.8 万个粒子）：发光叠加、景深虚化、噪声流动
- 粒子名字：首屏的 "YANG" 由粒子组成，开场从四面八方汇聚；鼠标扫过会吹散粒子，点击释放冲击波
- 滚动变形：名字 → 星系 → 球体 → DNA 双螺旋 → 环面结，滚得越快扰动越强
- 开场加载动画 + 文字乱码解码 + 打字机效果
- 自定义光标、磁吸按钮、3D 倾斜卡片与跟随光斑
- 可交互终端（按 `/` 打开，支持 `help`、`neofetch`、`matrix`、Tab 补全、历史记录）
- 彩蛋：Konami Code（↑↑↓↓←→←→BA）
- 响应式，支持 `prefers-reduced-motion`

## 自定义

所有文字都在 `main.js` 顶部：

- `CONFIG`：标语、技能、作品、经历、联系方式，每段文字都有 `en` / `zh` 两个版本
- `I18N`：导航、标题、段落等界面文字
- `DEFAULT_LANG`：默认语言（`"en"` 或 `"zh"`）

改完刷新即可。

## 本地预览

直接用浏览器打开 `index.html`，或：

```bash
python3 -m http.server 8000
```

## 部署到 GitHub Pages

仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支选 `main` / `root`，保存即可。
