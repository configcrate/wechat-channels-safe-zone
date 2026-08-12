(function () {
  "use strict";

  const ZONES = Object.freeze({
    width: 1080,
    height: 1920,
    safe: { x: 120, y: 240, width: 840, height: 1162 },
    top: { x: 0, y: 0, width: 1080, height: 180 },
    right: { x: 896, y: 595, width: 184, height: 826 },
    bottom: { x: 0, y: 1430, width: 1080, height: 490 }
  });

  const translations = {
    zh: {
      brand: "视频号安全区检查器", localBadge: "仅本地处理", eyebrow: "发布之前，先看一眼",
      headline: "别让视频号界面<br><span>挡住你的重点。</span>",
      intro: "拖入视频或封面，立即预览昵称、文案和操作按钮可能覆盖的位置。无需上传，文件不会离开你的设备。",
      pointOne: "拖入素材", pointTwo: "检查遮挡", pointThree: "放心发布", previewKicker: "实时预览",
      previewTitle: "微信视频号播放界面", sampleText: "把重要标题放在这里", safeArea: "重要内容安全区",
      channels: "视频号", favorite: "收藏", share: "分享", mockCaption: "一个简单好用的小工具，发布前先检查画面遮挡…",
      mockMusic: "♫ 原声 · ConfigCrate", writeComment: "写评论", dropTitle: "把视频或封面拖到这里",
      dropTypes: "MP4、WebM、MOV、JPG、PNG、WebP", chooseFile: "选择文件",
      previewNote: "预览采用保守安全区。微信版本、手机屏幕和文案长度可能让实际覆盖范围发生变化。",
      controlsKicker: "检查设置", controlsTitle: "看清每一处遮挡", overlayLegend: "显示内容",
      uiLabel: "视频号界面", uiHelp: "昵称、文案和操作按钮", dangerLabel: "危险区域",
      dangerHelp: "可能被覆盖或裁切的位置", safeLabel: "安全区边框", safeHelp: "字幕、人脸和 CTA 建议放在框内",
      fitLegend: "素材适配", fill: "铺满", fit: "完整显示", dangerKey: "红色：危险区域",
      dangerKeyHelp: "避免放标题、字幕、人脸和二维码", safeKey: "绿色：建议安全区",
      safeKeyHelp: "把重要内容完整保留在边框内", downloadTitle: "下载透明安全区 PNG",
      downloadHelp: "可直接叠加到剪映、PR、AE 等编辑器", privacy: "图片和视频只由你的浏览器读取，不会上传到任何服务器。",
      howKicker: "只做一件事", howTitle: "发布前，避免一次返工。", stepOneTitle: "拖入成片",
      stepOneBody: "支持视频和封面图片，打开后立即在本地预览。", stepTwoTitle: "播放检查",
      stepTwoBody: "重点查看开头标题、字幕、人物和结尾提示。", stepThreeTitle: "回去调整",
      stepThreeBody: "下载透明蒙版，放进你的剪辑软件作为参考图层。", builtBy: "由", builtEnd: "制作。",
      disclaimer: "非微信官方产品，也不隶属于腾讯。界面覆盖范围仅供发布前检查参考。"
    },
    en: {
      brand: "Channels Safe Zone", localBadge: "Processed locally", eyebrow: "Check before you publish",
      headline: "Keep WeChat Channels UI<br><span>off your key content.</span>",
      intro: "Drop in a video or cover and preview where the profile, caption and controls may appear. Nothing is uploaded; your media stays on your device.",
      pointOne: "Drop media", pointTwo: "Check overlays", pointThree: "Publish safely", previewKicker: "Live preview",
      previewTitle: "WeChat Channels player", sampleText: "Keep important titles here", safeArea: "KEY CONTENT SAFE AREA",
      channels: "Channels", favorite: "Save", share: "Share", mockCaption: "A small, useful tool. Check your layout before publishing…",
      mockMusic: "♫ Original audio · ConfigCrate", writeComment: "Write a comment", dropTitle: "Drop a video or cover here",
      dropTypes: "MP4, WebM, MOV, JPG, PNG, WebP", chooseFile: "Choose a file",
      previewNote: "This is a conservative guide. WeChat versions, screen sizes and caption length can change the actual coverage.",
      controlsKicker: "Check settings", controlsTitle: "See every possible obstruction", overlayLegend: "Show",
      uiLabel: "Channels interface", uiHelp: "Profile, caption and action buttons", dangerLabel: "Danger zones",
      dangerHelp: "Areas that may be covered or cropped", safeLabel: "Safe-area border", safeHelp: "Keep captions, faces and CTAs inside",
      fitLegend: "Media fit", fill: "Fill", fit: "Fit", dangerKey: "Red: danger zone",
      dangerKeyHelp: "Avoid titles, captions, faces and QR codes", safeKey: "Green: suggested safe area",
      safeKeyHelp: "Keep important content fully inside the border", downloadTitle: "Download transparent overlay PNG",
      downloadHelp: "Drop it into CapCut, Premiere, After Effects and more", privacy: "Images and videos are read only by your browser and never uploaded.",
      howKicker: "One focused job", howTitle: "Avoid one more re-export.", stepOneTitle: "Drop your export",
      stepOneBody: "Preview a video or cover image immediately in your browser.", stepTwoTitle: "Play and inspect",
      stepTwoBody: "Check opening titles, captions, faces and the closing call to action.", stepThreeTitle: "Adjust once",
      stepThreeBody: "Download the transparent guide and use it as a reference layer in your editor.", builtBy: "Built by", builtEnd: "",
      disclaimer: "Unofficial and not affiliated with WeChat or Tencent. Overlay positions are a pre-publish guide only."
    }
  };

  function bytesToSize(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    const value = bytes / Math.pow(1024, index);
    return `${value >= 10 || index === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[index]}`;
  }

  function isSupportedFile(file) {
    if (!file || typeof file.type !== "string") return false;
    return /^(image\/(jpeg|png|webp)|video\/(mp4|webm|quicktime))$/.test(file.type);
  }

  function drawOverlay(canvas, options = {}) {
    const ctx = canvas.getContext("2d");
    const showDanger = options.showDanger !== false;
    const showSafe = options.showSafe !== false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (showDanger) {
      ctx.fillStyle = "rgba(255, 82, 76, 0.18)";
      ctx.strokeStyle = "rgba(255, 82, 76, 0.95)";
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      [ZONES.top, ZONES.right, ZONES.bottom].forEach((zone) => {
        ctx.fillRect(zone.x, zone.y, zone.width, zone.height);
        ctx.strokeRect(zone.x + 1.5, zone.y + 1.5, zone.width - 3, zone.height - 3);
      });
    }

    if (showSafe) {
      const zone = ZONES.safe;
      ctx.strokeStyle = "rgba(71, 231, 169, 1)";
      ctx.fillStyle = "rgba(5, 35, 25, 0.82)";
      ctx.lineWidth = 4;
      ctx.setLineDash([18, 12]);
      ctx.strokeRect(zone.x, zone.y, zone.width, zone.height);
      ctx.setLineDash([]);
      ctx.fillRect(zone.x + 14, zone.y + 14, 260, 48);
      ctx.fillStyle = "#5ee7b1";
      ctx.font = "700 22px Arial, sans-serif";
      ctx.fillText(options.label || "KEY CONTENT SAFE AREA", zone.x + 28, zone.y + 47);
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { ZONES, bytesToSize, isSupportedFile };
    return;
  }

  const $ = (selector) => document.querySelector(selector);
  const mediaStage = $("#mediaStage");
  const fileInput = $("#fileInput");
  const dropPrompt = $("#dropPrompt");
  const imagePreview = $("#imagePreview");
  const videoPreview = $("#videoPreview");
  const sampleMedia = $("#sampleMedia");
  const fileSummary = $("#fileSummary");
  let objectUrl = "";
  let language = localStorage.getItem("channels-safe-zone-language") || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");

  function applyLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = language === "zh" ? "视频号安全区检查器" : "WeChat Channels Safe Zone Checker";
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = translations[language][element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    const button = $("#languageButton");
    button.textContent = language === "zh" ? "EN" : "中文";
    button.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到中文");
    localStorage.setItem("channels-safe-zone-language", language);
  }

  function clearMedia() {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = "";
    imagePreview.removeAttribute("src");
    videoPreview.pause();
    videoPreview.removeAttribute("src");
    imagePreview.hidden = true;
    videoPreview.hidden = true;
    sampleMedia.hidden = false;
    fileSummary.hidden = true;
    dropPrompt.classList.remove("is-hidden");
    fileInput.value = "";
  }

  function loadFile(file) {
    if (!isSupportedFile(file)) {
      window.alert(language === "zh" ? "暂不支持这个文件格式。请选择 MP4、WebM、MOV、JPG、PNG 或 WebP。" : "Unsupported file type. Choose MP4, WebM, MOV, JPG, PNG or WebP.");
      return;
    }
    clearMedia();
    objectUrl = URL.createObjectURL(file);
    sampleMedia.hidden = true;
    dropPrompt.classList.add("is-hidden");
    if (file.type.startsWith("image/")) {
      imagePreview.src = objectUrl;
      imagePreview.hidden = false;
    } else {
      videoPreview.src = objectUrl;
      videoPreview.hidden = false;
    }
    $("#fileName").textContent = file.name;
    $("#fileMeta").textContent = `${file.type.replace("image/", "").replace("video/", "").toUpperCase()} · ${bytesToSize(file.size)}`;
    fileSummary.hidden = false;
  }

  fileInput.addEventListener("change", () => loadFile(fileInput.files[0]));
  $("#removeFile").addEventListener("click", clearMedia);
  $("#languageButton").addEventListener("click", () => applyLanguage(language === "zh" ? "en" : "zh"));

  ["dragenter", "dragover"].forEach((eventName) => mediaStage.addEventListener(eventName, (event) => {
    event.preventDefault();
    mediaStage.classList.add("is-dragging");
  }));
  ["dragleave", "drop"].forEach((eventName) => mediaStage.addEventListener(eventName, (event) => {
    event.preventDefault();
    mediaStage.classList.remove("is-dragging");
  }));
  mediaStage.addEventListener("drop", (event) => loadFile(event.dataTransfer.files[0]));

  const toggleMap = [
    ["#uiToggle", "#wechatUi"],
    ["#dangerToggle", "#dangerLayer"],
    ["#safeToggle", "#safeOutline"]
  ];
  toggleMap.forEach(([inputSelector, layerSelector]) => {
    $(inputSelector).addEventListener("change", (event) => $(layerSelector).classList.toggle("is-hidden-layer", !event.target.checked));
  });

  document.querySelectorAll("[data-fit]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("[data-fit]").forEach((item) => item.classList.toggle("is-active", item === button));
    imagePreview.style.objectFit = button.dataset.fit;
    videoPreview.style.objectFit = button.dataset.fit;
  }));

  $("#downloadOverlay").addEventListener("click", () => {
    const canvas = $("#exportCanvas");
    drawOverlay(canvas, {
      showDanger: $("#dangerToggle").checked,
      showSafe: $("#safeToggle").checked,
      label: language === "zh" ? "重要内容安全区 / SAFE AREA" : "KEY CONTENT SAFE AREA"
    });
    const link = document.createElement("a");
    link.download = "wechat-channels-safe-zone-1080x1920.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  applyLanguage(language);
})();
