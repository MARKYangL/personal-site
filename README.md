# Yang Li · Personal Site

Live: https://markyangl.github.io/personal-site/

一个零依赖、纯静态的个人主页，中英双语（默认英文）。

A zero-dependency static personal site, bilingual (English by default, Chinese available).

## 特性

- 中英双语：按访客设备语言自动选择（系统是中文就显示中文，其他显示英文）；导航栏的 `EN | 中` 分段控件一键切换并记住选择；`?lang=zh` / `?lang=en` 直接打开指定语言
- iOS 风格的视觉：系统色（强调色 `#007AFF`）、浅灰分组背景 `#F2F2F7` 上的白色圆角卡片（圆角 20 px）、半透明导航栏（`blur(20px) saturate(180%)`），跟随系统自动切换浅色 / 深色
- 动效用弹簧曲线：SwiftUI 的 `.smooth` / `.snappy` / `.bouncy`（时长 0.5 s，bounce 0 / 0.15 / 0.3）换算成 CSS `linear()`；按钮按下缩到 0.96，松手回弹
- 不打包字体，直接用系统字体（苹果设备上是 San Francisco，中文用系统中文字体）
- 终端彩蛋：按 `/` 或点页脚的 Terminal 打开（`help`、`whoami`、`projects`、`contact`、`neofetch`、`matrix`、`exit`），`Esc` 关闭
- 分享预览图（`og.png`），链接发到微信 / LinkedIn / X 时会显示卡片
- 自定义 404 页面，以及 `robots.txt`、`sitemap.xml` 和给搜索引擎看的个人信息结构化数据
- 响应式，支持 `prefers-reduced-motion`（位移动画改为 150 ms 淡入淡出）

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
