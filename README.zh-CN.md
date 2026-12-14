# Yang Li · 个人主页

[English](README.md) | 简体中文

网址：https://markyangl.github.io/personal-site/

纯静态的个人主页，没有任何依赖，也没有构建步骤，中英双语。

## 特性

- **双语。** 按访客设备的语言自动选择（系统是中文就显示中文，否则显示英文）。导航栏的 `EN | 中` 可以切换并记住选择，`?lang=en` / `?lang=zh` 直接打开对应语言。
- **iOS 风格的设计。** 系统色，只有一个蓝色强调色（`#0066CC`，是把 iOS 蓝调深后的颜色，让文字和按钮达到 WCAG AA 4.5:1 的对比度）；`#F2F2F7` 浅灰分组背景上放 20 px 圆角的白色卡片；导航栏半透明。浅色 / 深色跟随系统。
- **弹簧动效。** SwiftUI 的 `.smooth`、`.snappy`、`.bouncy` 弹簧（时长 0.5 s，bounce 0 / 0.15 / 0.3）写成 CSS `linear()` 曲线。按钮按下缩到 0.96，松手回弹。
- **系统字体。** 不打包任何网页字体。
- **终端。** 按 `/` 或点页脚的 Terminal 打开，可以试试 `help`，`Esc` 关闭。
- **简历。** `resume.pdf` 是一页英文简历，不含电话、邮箱和城市，联系方式只留 LinkedIn。
- 分享预览图、404 页面、`robots.txt`、`sitemap.xml`，以及给搜索引擎看的结构化数据。
- **演示短片。** Lens 卡片会循环播放一段 9 秒的交通摄像头画面，用的是模拟车流（不含任何真实录像），只在出现在屏幕上时播放。
- **项目截图。** 宽屏上 Traffic Watch 和 Traffic Ask 并排显示，各配一张在线页面的截图（车速热力图；一个已回答的问题及其图表和查询）。
- 响应式。系统开启「减弱动态效果」时，位移动画改为 150 ms 的淡入淡出，演示短片不自动播放。

## 本地运行

```bash
python3 -m http.server 8000
```

## 简历

简历写在 `resume/resume.html` 里，用 Playwright 打印成 PDF：

```bash
node resume/build.js
```

它会生成 `resume.pdf`，也就是网站链接的公开版（只有 LinkedIn、网站和 GitHub）。如果存在 `resume/contact.private.txt`（一行：电话 | 邮箱 | 城市），还会生成投递用的 `resume/Yang_Li_Resume.pdf`。这两个文件都不会提交到仓库。字体用的是 Carlito，它是和 Calibri 等宽的 TrueType 字体，简历筛选系统能准确读出文字。
