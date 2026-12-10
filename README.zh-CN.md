# Yang Li · 个人主页

[English](README.md) | 简体中文

网址：https://markyangl.github.io/personal-site/

纯静态的个人主页，没有任何依赖，也没有构建步骤，中英双语。

## 特性

- **双语。** 按访客设备的语言自动选择（系统是中文就显示中文，否则显示英文）。导航栏的 `EN | 中` 可以切换并记住选择，`?lang=en` / `?lang=zh` 直接打开对应语言。
- **iOS 风格的设计。** 系统色，`#007AFF` 是唯一的强调色；`#F2F2F7` 浅灰分组背景上放 20 px 圆角的白色卡片；导航栏半透明。浅色 / 深色跟随系统。
- **弹簧动效。** SwiftUI 的 `.smooth`、`.snappy`、`.bouncy` 弹簧（时长 0.5 s，bounce 0 / 0.15 / 0.3）写成 CSS `linear()` 曲线。按钮按下缩到 0.96，松手回弹。
- **系统字体。** 不打包任何网页字体。
- **终端。** 按 `/` 或点页脚的 Terminal 打开，可以试试 `help`，`Esc` 关闭。
- 分享预览图、404 页面、`robots.txt`、`sitemap.xml`，以及给搜索引擎看的结构化数据。
- 响应式。系统开启「减弱动态效果」时，位移动画改为 150 ms 的淡入淡出。

## 本地运行

```bash
python3 -m http.server 8000
```
