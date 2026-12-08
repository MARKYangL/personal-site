# Yang · Personal Site

一个零依赖、纯静态的个人主页。

## 特性

- 3D 粒子背景：球体 → 环面 → 波浪 → 双螺旋，随滚动实时变形，随鼠标转动
- 开场加载动画 + 文字乱码解码 + 打字机效果
- 自定义光标、磁吸按钮、3D 倾斜卡片与跟随光斑
- 可交互终端（按 `/` 打开，支持 `help`、`neofetch`、`matrix`、Tab 补全、历史记录）
- 彩蛋：Konami Code（↑↑↓↓←→←→BA）
- 响应式，支持 `prefers-reduced-motion`

## 自定义

所有文字内容都在 `main.js` 顶部的 `CONFIG` 里：标语、技能、作品、经历、联系方式。改完刷新即可。

## 本地预览

直接用浏览器打开 `index.html`，或：

```bash
python3 -m http.server 8000
```

## 部署到 GitHub Pages

仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支选 `main` / `root`，保存即可。
