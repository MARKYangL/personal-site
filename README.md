# Yang Li · Personal Site

Live: https://markyangl.github.io/personal-site/

一个零依赖、纯静态的个人主页，中英双语（默认英文）。

A zero-dependency static personal site, bilingual (English by default, Chinese available).

## 特性

- 中英双语：按访客设备语言自动选择（系统是中文就显示中文，其他显示英文）；导航栏 `EN / 中` 一键切换并记住选择；`?lang=zh` / `?lang=en` 直接打开指定语言
- WebGL 粒子引擎（桌面约 4.2 万、手机约 1.8 万个粒子）：发光叠加、景深虚化、噪声流动
- 粒子名字：首屏的 "YANG LI" 由粒子组成（窄屏自动分两行），打开页面时从四面八方汇聚；鼠标/手指扫过会吹散粒子，点击释放冲击波
- 滚动变形：名字 → 星系 → 球体 → DNA 双螺旋 → 环面结
- 终端彩蛋：按 `/` 弹出（`help`、`whoami`、`projects`、`contact`、`neofetch`、`matrix`、`exit`），`Esc` 关闭
- 字体放在仓库里自带，不依赖 Google Fonts，国内也能正常加载；中文使用系统自带字体
- 分享预览图（`og.png`），链接发到微信 / LinkedIn / X 时会显示卡片
- 自适应画质：设备跑不动时自动减少粒子（最低 30%），流畅时再慢慢加回来
- 自定义 404 页面（可互动的粒子 "404"），以及 `robots.txt`、`sitemap.xml` 和给搜索引擎看的个人信息结构化数据
- 响应式，支持 `prefers-reduced-motion`；不支持 WebGL 时自动回退为普通文字

## 自定义

所有文字都在 `main.js` 顶部：

- `CONFIG`：技能、项目亮点、经历、联系方式，每段文字都有 `en` / `zh` 两个版本
- `I18N`：导航、标题、段落等界面文字
- `DEFAULT_LANG`：读不到设备语言时用的默认语言（`"en"` 或 `"zh"`）

改完刷新即可。如果改了 `style.css` 或 `main.js`，把 `index.html` 里的 `?v=` 版本号加 1，访客就不会拿到旧缓存。

## 访问统计（可选）

1. 在 https://www.goatcounter.com 免费注册，选一个站点代码（例如 `yangli`）
2. 把 `main.js` 里的 `analytics: { goatcounter: "" }` 改成 `analytics: { goatcounter: "yangli" }`
3. 推送后，在 `https://yangli.goatcounter.com` 查看访问量。不使用 Cookie，也不收集个人信息

## 本地预览

```bash
python3 -m http.server 8000
```

然后打开 http://localhost:8000

## 字体

`fonts/` 里是 [Space Grotesk](https://github.com/floriankarsten/space-grotesk) 和 [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) 的拉丁字符子集，均为 SIL Open Font License 1.1 授权。
