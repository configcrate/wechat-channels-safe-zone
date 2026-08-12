# WeChat Channels Safe Zone Checker

Preview where the WeChat Channels interface may cover a vertical video or cover image before you publish it.

![WeChat Channels Safe Zone Checker](assets/social-card.svg)

![Desktop preview](assets/screenshot.png)

## Try it

**Web app:** https://configcrate.github.io/wechat-channels-safe-zone/

No installation, account, API key, or upload is required. Images and videos are read locally by the browser and never leave the device.

## What it does

- Accepts vertical videos and cover images by file picker or drag and drop.
- Places a conservative WeChat Channels interface preview over the media.
- Marks top navigation, right-side actions, captions, and bottom controls as danger zones.
- Shows a suggested safe area for titles, captions, faces, calls to action, and QR codes.
- Plays local videos so the full timeline can be inspected.
- Switches between fill and fit previews.
- Exports a transparent 1080 × 1920 PNG overlay for CapCut, Premiere Pro, After Effects, and other editors.
- Automatically uses Chinese or English and includes a manual language switch.

## Why this is a guide, not an exact template

WeChat does not publish one universal creator-safe-area specification for every Channels viewing surface. The visible interface can also change with:

- WeChat version and operating system;
- screen size, aspect ratio, and display zoom;
- caption length and expanded text;
- whether comments or other panels are open;
- future interface updates.

The checker therefore uses deliberately conservative boundaries. It helps catch obvious layout problems before publishing, but it does not guarantee pixel-identical placement on every phone.

The safe-zone numbers live in one `ZONES` object at the top of [`app.js`](app.js), so they can be recalibrated without rebuilding the interface.

## Privacy

The project is a dependency-free static site. Media is loaded with a temporary browser object URL. There is no backend, analytics, account, cookie, telemetry, or upload endpoint.

## Development

```bash
npm test
python -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.

## 中文说明

微信视频号安全区检查器用来解决一个很具体的问题：剪辑时看起来正常的字幕、标题、人物或二维码，发布后可能被视频号昵称、文案、点赞评论按钮和底部操作栏挡住。

使用方法：

1. 把 MP4、WebM、MOV、JPG、PNG 或 WebP 拖入网页。
2. 播放视频，检查开头标题、逐段字幕、人物和结尾提示。
3. 红色区域尽量不要放重要内容，绿色框内是建议安全区。
4. 需要在剪映、Premiere Pro 或 After Effects 中长期使用时，可下载透明的 1080 × 1920 PNG 蒙版。

图片和视频只在浏览器本地读取，不会上传到服务器。工具采用保守范围，不声称与每一台手机的微信界面像素级一致。

---

Built by [ConfigCrate](https://configcrate.com/).

This is an unofficial project and is not affiliated with, endorsed by, or sponsored by Tencent or WeChat. WeChat and Weixin are trademarks of Tencent.
