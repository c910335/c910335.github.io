/* ==========================================================================
   tatsujin.moe — Progressive Enhancement Script
   1. Two-state smart color-scheme toggle (syncs across tabs, respects OS)
   2. Multilingual English / 正體中文 / 日本語 toggle
   3. Anti-scraper email hydration & one-click clipboard copy
   ========================================================================== */

const COLOR_SCHEME_KEY = "color-scheme";
const LANG_KEY = "site-lang";
const LANG_ORDER = ["en", "zh-Hant", "ja"];
const THEME_COLORS = {
  light: "#f6f8f7",
  dark: "#0b0f14",
};
const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
const metaThemeLight = document.querySelector('meta[name="theme-color"][media*="light"]');
const metaThemeDark = document.querySelector('meta[name="theme-color"][media*="dark"]');
const darkSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemScheme() {
  return darkSchemeQuery.matches ? "dark" : "light";
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem(COLOR_SCHEME_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function getAppliedScheme() {
  const val = metaColorScheme?.content;
  return val === "light" || val === "dark" ? val : null;
}

function applyScheme(scheme) {
  const isOverride = scheme === "light" || scheme === "dark";
  if (metaColorScheme) {
    metaColorScheme.content = isOverride ? scheme : "light dark";
  }
  if (metaThemeLight) {
    metaThemeLight.content = isOverride ? THEME_COLORS[scheme] : THEME_COLORS.light;
  }
  if (metaThemeDark) {
    metaThemeDark.content = isOverride ? THEME_COLORS[scheme] : THEME_COLORS.dark;
  }
}

function toggleColorScheme() {
  const rendered = getStoredScheme() ?? getAppliedScheme() ?? getSystemScheme();
  const target = rendered === "dark" ? "light" : "dark";
  const system = getSystemScheme();
  const nextOverride = target === system ? null : target;

  try {
    if (nextOverride === null) {
      localStorage.removeItem(COLOR_SCHEME_KEY);
    } else {
      localStorage.setItem(COLOR_SCHEME_KEY, nextOverride);
    }
  } catch {
    // Ignore storage errors; still apply theme for the current session
  }
  applyScheme(nextOverride);
}

const themeToggleBtn = document.getElementById("theme-toggle");
if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", toggleColorScheme);
}

window.addEventListener("storage", (event) => {
  if (event.key === null || event.key === COLOR_SCHEME_KEY) {
    applyScheme(getStoredScheme());
  }
  if (event.key === null || event.key === LANG_KEY) {
    applyLanguage(getPreferredLang());
  }
});

/* ==========================================================================
   Multilingual Copy (English / Traditional Chinese / Japanese)
   ========================================================================== */

const TRANSLATIONS = {
  en: {
    pageTitle: "Tatsujin Chin — tatsujin.moe",
    notFoundPageTitle: "404 — Page Not Found | tatsujin.moe",
    langToggleText: "English",
    langToggleAria: "Language: English — switch to Traditional Chinese",
    brandAria: "Tatsujin Moe home",
    navAria: "Primary navigation",
    tagsAria: "Project technologies",
    avatarAlt: "Tatsujin Chin's pixel-art avatar",
    projGamesAlt: "Preview of Games Archive showing Ember Knight 3D boss battle",
    projGamesWebp: "./assets/project-games-en.webp",
    projGamesJpg: "./assets/project-games-en.jpg",
    projMemeAlt: "Preview of Taiwan Meme Map showing interactive dark map pins across Taiwan",
    projPttAlt: "Screenshot of PTT Auto Login Chrome extension popup over PTT BBS",
    skipLink: "Skip to main content",
    navProjects: "Projects",
    navLinks: "Social",
    navContact: "Contact",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    heroLocation: "Taiwan",
    heroBioLead:
      "Good morning, I'm Tatsujin (達人) — a polyglot software developer from Taiwan with a fondness for algorithms, computational complexity theory, open-source tooling, and playful side projects.",
    heroBioDetailBefore:
      "Over the years I've worked with Crystal, Ruby, Python, and JavaScript to build Chrome extensions, Discord/Telegram bots, and side projects like ",
    heroBioDetailAfter:
      "; lately I've been tinkering with AI-assisted 3D browser games and interactive Taiwanese meme maps.",
    heroPaperLabel: "Published paper: ",
    heroTopicsAria: "Areas of interest",
    heroTopicComplexity: "Complexity Theory",
    heroTopicGames: "3D Web Games",
    heroTopicMaps: "Interactive Maps",
    heroTopicBots: "Bots",
    heroTopicExtensions: "Chrome Extensions",
    heroCtaProjects: "View Projects",
    heroCtaContact: "Get in Touch",
    projectsKicker: "Featured Work",
    projectsTitle: "Recent Projects",
    projectsAllRepos: "All repositories",
    tagGames1: "3D Web Games",
    tagGames3: "Gamepad & Touch",
    projGamesTitle: "Games Archive",
    projGamesSubtitle: "網頁遊戲倉庫",
    projGamesDesc:
      "Instant-play original 3D browser games supporting keyboard, mouse, gamepad, and mobile touch — featuring the Soulslike boss-rush action game Ember Knight and miniature city folding puzzle Cityseam.",
    projGamesCta: "Play in Browser",
    tagMeme1: "Interactive Map",
    projMemeTitle: "Taiwan Meme Map",
    projMemeSubtitle: "台灣迷因地圖",
    projMemeDesc:
      "An interactive pilgrimage map cataloging verified real-world locations of iconic Taiwanese internet memes — complete with classic quotes, background lore, and one-tap Google Maps navigation.",
    projMemeCta: "Explore Map",
    tagPtt1: "Chrome",
    tagPtt3: "Credential API",
    projPttTitle: "PTT Auto Login",
    projPttSubtitle: "PTT 自動登入",
    projPttDesc:
      "A Chrome extension automating login for PTT (term.ptt.cc) via Chrome's native Credential Management API — zero custom storage, managed right in Chrome Password Manager.",
    projPttCta: "Install Extension",
    viewSource: "Source",
    sourceGamesSr: " for Games Archive",
    sourceMemeSr: " for Taiwan Meme Map",
    sourcePttSr: " for PTT Auto Login",
    linksKicker: "Elsewhere",
    linksTitle: "Find Me Online",
    socialGithubDesc: "Code, side projects & open source",
    socialPlurkDesc: "Daily updates & casual chatter",
    socialIgDesc: "Photos & visual snapshots",
    socialThreadsDesc: "Short posts & conversations",
    contactKicker: "Contact",
    contactTitle: "Say Hello",
    contactDesc:
      "Have a question about one of my projects or just want to connect? Drop an email, DM me on any of the social platforms above, or send an anonymous question via Marshmallow.",
    contactCopy: "Copy Email",
    contactCopied: "Email address copied to clipboard.",
    contactCopyFailed: "Could not copy automatically — please use the email link.",
    contactMarshmallow: "Marshmallow",
    contactMarshmallowNote:
      "Tip: When asking via Marshmallow, please mention which social platform (e.g. Plurk or Threads) you'd like me to reply on.",
    marshmallowHref: "https://marshmallow-qa.com/pfgcruefiq1wl1v?hl=en",
    footerGames: "Games",
    footerMemeMap: "Meme Map",
    footerPtt: "PTT Auto Login",
    backToTop: "Back to top ↑",
    notFoundTitle: "Page Not Found",
    notFoundDesc:
      "The page you are looking for doesn't exist or may have moved. Head back home or jump straight into one of the projects below.",
    notFoundHome: "Back to Home",
  },
  "zh-Hant": {
    pageTitle: "Tatsujin Chin — tatsujin.moe",
    notFoundPageTitle: "404 — 找不到頁面 | tatsujin.moe",
    langToggleText: "正體中文",
    langToggleAria: "語言：正體中文 — 切換至日本語",
    brandAria: "Tatsujin Moe 首頁",
    navAria: "主導覽列",
    tagsAria: "專案技術標籤",
    avatarAlt: "Tatsujin Chin 的像素藝術頭像",
    projGamesAlt: "網頁遊戲倉庫預覽，展示 3D 動作遊戲《餘燼騎士》Boss 戰畫面",
    projGamesWebp: "./assets/project-games-zh.webp",
    projGamesJpg: "./assets/project-games-zh.jpg",
    projMemeAlt: "台灣迷因地圖預覽，展示全台經典迷因地標的互動式深色地圖",
    projPttAlt: "PTT 自動登入 Chrome 擴充功能彈出視窗截圖，顯示帳號密碼與自動登入選項",
    skipLink: "跳至主要內容",
    navProjects: "作品",
    navLinks: "社群",
    navContact: "聯絡",
    themeToDark: "切換至深色模式",
    themeToLight: "切換至淺色模式",
    heroLocation: "台灣",
    heroBioLead:
      "早安，我是達人（Tatsujin）——來自台灣的軟體開發者，喜歡演算法、計算複雜度理論、開源工具，以及各種有趣好玩的 side projects。",
    heroBioDetailBefore:
      "過去在 Crystal、Ruby、Python 與 JavaScript 之間遊走，做過 PTT 瀏覽器擴充功能、Discord／Telegram 通知機器人，以及 ",
    heroBioDetailAfter:
      " 等 side projects；近期則熱衷於製作 AI 協作的 3D 網頁小遊戲與台灣迷因地圖。",
    heroPaperLabel: "發表論文：",
    heroTopicsAria: "專長與興趣",
    heroTopicComplexity: "計算複雜度理論",
    heroTopicGames: "3D 網頁遊戲",
    heroTopicMaps: "互動地圖",
    heroTopicBots: "Bot",
    heroTopicExtensions: "Chrome 擴充功能",
    heroCtaProjects: "瀏覽作品",
    heroCtaContact: "聯絡我",
    projectsKicker: "精選作品",
    projectsTitle: "近期專案",
    projectsAllRepos: "檢視所有專案",
    tagGames1: "3D 網頁遊戲",
    tagGames3: "手把與觸控",
    projGamesTitle: "網頁遊戲倉庫",
    projGamesSubtitle: "Games Archive",
    projGamesDesc:
      "收錄於瀏覽器即開即玩的原創 3D 小遊戲，支援鍵盤滑鼠、手把與手機觸控，包含類魂 Boss 戰《餘燼騎士 Ember Knight》與微縮城市摺疊解謎《城市縫合 Cityseam》。",
    projGamesCta: "立即遊玩",
    tagMeme1: "互動地圖",
    projMemeTitle: "台灣迷因地圖",
    projMemeSubtitle: "Taiwan Meme Map",
    projMemeDesc:
      "收錄全台各地經考證的實體經典迷因發生地，整理名言金句、歷史淵源、朝聖指南與 Google Maps 快速導航。",
    projMemeCta: "探索地圖",
    tagPtt1: "Chrome 擴充",
    tagPtt3: "密碼管理員",
    projPttTitle: "PTT 自動登入",
    projPttSubtitle: "PTT Auto Login",
    projPttDesc:
      "自動化登入批踢踢（term.ptt.cc）的 Chrome 擴充功能，透過瀏覽器原生的 Credential Management API 存取帳密，直接整合 Chrome 密碼管理員安全管理。",
    projPttCta: "安裝擴充功能",
    viewSource: "原始碼",
    sourceGamesSr: "（網頁遊戲倉庫）",
    sourceMemeSr: "（台灣迷因地圖）",
    sourcePttSr: "（PTT 自動登入）",
    linksKicker: "社群連結",
    linksTitle: "在這裡找到我",
    socialGithubDesc: "開源專案與程式",
    socialPlurkDesc: "日常動態與碎念",
    socialIgDesc: "生活照片與紀錄",
    socialThreadsDesc: "隨筆想法與交流",
    contactKicker: "聯絡方式",
    contactTitle: "打聲招呼",
    contactDesc:
      "如果對任何專案有想法、建議，或單純想交流聊聊，歡迎隨時寄信、透過上方社群平台私訊我，或到棉花糖匿名提問。",
    contactCopy: "複製信箱",
    contactCopied: "已複製電子郵件地址到剪貼簿。",
    contactCopyFailed: "無法自動複製，請直接點選信箱連結。",
    contactMarshmallow: "棉花糖提問箱",
    contactMarshmallowNote:
      "小提醒：透過棉花糖匿名提問時，請註明希望我在哪個社群平台（如 Plurk 或 Threads）回覆喔。",
    marshmallowHref: "https://marshmallow-qa.com/pfgcruefiq1wl1v?hl=zh-TW",
    footerGames: "網頁遊戲倉庫",
    footerMemeMap: "台灣迷因地圖",
    footerPtt: "PTT 自動登入",
    backToTop: "回到頂端 ↑",
    notFoundTitle: "找不到頁面",
    notFoundDesc:
      "你造訪的頁面不存在或已移動。可以回到首頁，或直接前往下方精選專案。",
    notFoundHome: "回到首頁",
  },
  ja: {
    pageTitle: "Tatsujin Chin — tatsujin.moe",
    notFoundPageTitle: "404 — ページが見つかりません | tatsujin.moe",
    langToggleText: "日本語",
    langToggleAria: "言語：日本語 — English に切替",
    brandAria: "Tatsujin Moe ホーム",
    navAria: "メインナビゲーション",
    tagsAria: "使用技術タグ",
    avatarAlt: "Tatsujin Chin のピクセルアートアバター",
    projGamesAlt: "ブラウザゲーム倉庫のプレビュー：3Dアクション『余燼の騎士』のボス戦画面",
    projGamesWebp: "./assets/project-games-ja.webp",
    projGamesJpg: "./assets/project-games-ja.jpg",
    projMemeAlt: "台湾ミームマップのプレビュー：台湾各地のミーム聖地を示すダークテーマ地図",
    projPttAlt: "PTT 自動ログイン Chrome 拡張機能のポップアップ画面スクリーンショット",
    skipLink: "メインコンテンツへ移動",
    navProjects: "作品",
    navLinks: "SNS",
    navContact: "連絡先",
    themeToDark: "ダークテーマに切替",
    themeToLight: "ライトテーマに切替",
    heroLocation: "台湾",
    heroBioLead:
      "おはようございます、台湾出身のソフトウェア開発者・達人（Tatsujin）です。アルゴリズムや計算複雑性理論、OSS ツール、遊び心のある個人開発が好きです。",
    heroBioDetailBefore:
      "これまで Crystal、Ruby、Python、JavaScript で Chrome 拡張や Discord／Telegram ボット、",
    heroBioDetailAfter:
      " などの個人制作を手がけてきました。最近は AI を活用した 3D ブラウザゲームや台湾ミームマップづくりを楽しんでいます。",
    heroPaperLabel: "論文：",
    heroTopicsAria: "得意分野・関心領域",
    heroTopicComplexity: "計算複雑性理論",
    heroTopicGames: "3D Web ゲーム",
    heroTopicMaps: "インタラクティブ地図",
    heroTopicBots: "Bot",
    heroTopicExtensions: "Chrome 拡張機能",
    heroCtaProjects: "作品を見る",
    heroCtaContact: "お問い合わせ",
    projectsKicker: "注目作品",
    projectsTitle: "最近のプロジェクト",
    projectsAllRepos: "すべてのリポジトリ",
    tagGames1: "3D ブラウザゲーム",
    tagGames3: "パッド・スマホ対応",
    projGamesTitle: "ブラウザゲーム倉庫",
    projGamesSubtitle: "Games Archive",
    projGamesDesc:
      "ブラウザですぐに遊べるオリジナル 3D ゲーム集。キーボード・マウス・コントローラー・スマホに対応し、ソウルライク『余燼の騎士 Ember Knight』やミニチュア都市折りパズル『街縫い Cityseam』を収録。",
    projGamesCta: "ブラウザで遊ぶ",
    tagMeme1: "インタラクティブ地図",
    projMemeTitle: "台湾ミームマップ",
    projMemeSubtitle: "Taiwan Meme Map",
    projMemeDesc:
      "台湾各地に実在する有名ネットミームの聖地をまとめた巡礼マップ。名言や由来、巡礼ガイドに加え、Google マップでのワンタップ経路案内に対応しています。",
    projMemeCta: "マップを見る",
    tagPtt1: "Chrome 拡張",
    tagPtt3: "Credential API",
    projPttTitle: "PTT 自動ログイン",
    projPttSubtitle: "PTT Auto Login",
    projPttDesc:
      "台湾の老舗掲示板 PTT（term.ptt.cc）へのログインを自動化する Chrome 拡張機能。ブラウザ標準の Credential Management API で Chrome パスワードマネージャーと安全に連携します。",
    projPttCta: "ストアで見る",
    viewSource: "ソース",
    sourceGamesSr: "（ブラウザゲーム倉庫）",
    sourceMemeSr: "（台湾ミームマップ）",
    sourcePttSr: "（PTT 自動ログイン）",
    linksKicker: "SNS・リンク",
    linksTitle: "各種プロフィール",
    socialGithubDesc: "コードと OSS",
    socialPlurkDesc: "日々のつぶやき",
    socialIgDesc: "写真とスナップ",
    socialThreadsDesc: "短文と日々の投稿",
    contactKicker: "お問い合わせ",
    contactTitle: "お気軽にどうぞ",
    contactDesc:
      "プロジェクトに関するご質問やご感想、交流のご連絡など、メールや上記の SNS の DM、またはマシュマロからお気軽にどうぞ。",
    contactCopy: "メールをコピー",
    contactCopied: "メールアドレスをクリップボードにコピーしました。",
    contactCopyFailed: "自動コピーできませんでした。メールリンクをご利用ください。",
    contactMarshmallow: "マシュマロ",
    contactMarshmallowNote:
      "メモ：マシュマロで匿名質問を送る際は、返信先の SNS（Plurk や Threads など）を書き添えてください。",
    marshmallowHref: "https://marshmallow-qa.com/pfgcruefiq1wl1v?hl=ja",
    footerGames: "ゲーム倉庫",
    footerMemeMap: "ミームマップ",
    footerPtt: "PTT 自動ログイン",
    backToTop: "トップへ戻る ↑",
    notFoundTitle: "ページが見つかりません",
    notFoundDesc:
      "お探しのページは存在しないか、移動した可能性があります。ホームに戻るか、以下のプロジェクトをご覧ください。",
    notFoundHome: "ホームに戻る",
  },
};

let currentLang = "en";
const copyStatus = document.getElementById("copy-status");
let clearStatusTimer = null;

function clearCopyStatus() {
  if (clearStatusTimer) {
    clearTimeout(clearStatusTimer);
    clearStatusTimer = null;
  }
  if (copyStatus) {
    copyStatus.textContent = "";
  }
}

function getPreferredLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && saved in TRANSLATIONS) return saved;
  } catch {
    // Ignore storage errors
  }

  const nav = (navigator.language || navigator.languages?.[0] || "").toLowerCase();
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("zh")) return "zh-Hant";
  return "en";
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
  currentLang = lang in TRANSLATIONS ? lang : "en";
  document.documentElement.lang = currentLang;
  const is404 = document.body?.dataset.page === "404";
  document.title = is404 ? dict.notFoundPageTitle : dict.pageTitle;

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (key && key in dict) {
      el.textContent = dict[key];
    }
  }

  for (const el of document.querySelectorAll("[data-i18n-aria-label]")) {
    const key = el.getAttribute("data-i18n-aria-label");
    if (key && key in dict) {
      el.setAttribute("aria-label", dict[key]);
    }
  }

  for (const el of document.querySelectorAll("[data-i18n-alt]")) {
    const key = el.getAttribute("data-i18n-alt");
    if (key && key in dict) {
      el.setAttribute("alt", dict[key]);
    }
  }

  for (const el of document.querySelectorAll("[data-i18n-href]")) {
    const key = el.getAttribute("data-i18n-href");
    if (key && key in dict) {
      el.setAttribute("href", dict[key]);
    }
  }

  for (const el of document.querySelectorAll("[data-i18n-srcset]")) {
    const key = el.getAttribute("data-i18n-srcset");
    if (key && key in dict) {
      el.setAttribute("srcset", dict[key]);
    }
  }

  for (const el of document.querySelectorAll("[data-i18n-src]")) {
    const key = el.getAttribute("data-i18n-src");
    if (key && key in dict) {
      el.setAttribute("src", dict[key]);
    }
  }

  const langBtn = document.getElementById("lang-toggle");
  const langLabel = document.getElementById("lang-label");
  if (langLabel) langLabel.textContent = dict.langToggleText;
  if (langBtn) langBtn.setAttribute("aria-label", dict.langToggleAria);
  clearCopyStatus();
}

const langToggleBtn = document.getElementById("lang-toggle");
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    const idx = LANG_ORDER.indexOf(currentLang);
    const next = LANG_ORDER[(idx + 1) % LANG_ORDER.length];
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore storage errors
    }
    applyLanguage(next);
  });
}

applyLanguage(getPreferredLang());

/* ==========================================================================
   Email Hydration & Copy Button
   ========================================================================== */

const contactActions = document.querySelector(".contact-actions");
const emailLink = document.getElementById("email-link");
const emailDisplay = document.getElementById("email-display");
const copyBtn = document.getElementById("copy-email-btn");

if (contactActions && emailLink && emailDisplay) {
  const user = contactActions.dataset.emailUser;
  const domain = contactActions.dataset.emailDomain;

  if (user && domain) {
    const address = `${user}@${domain}`;
    emailLink.href = `mailto:${address}`;
    emailDisplay.textContent = address;

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        let ok = false;

        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(address);
            ok = true;
          } catch {
            ok = false;
          }
        }

        if (!ok) {
          try {
            const ta = document.createElement("textarea");
            ta.value = address;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            ok = document.execCommand("copy");
            ta.remove();
          } catch {
            ok = false;
          }
        }

        if (copyStatus) {
          const dict = TRANSLATIONS[currentLang] ?? TRANSLATIONS.en;
          copyStatus.textContent = ok ? dict.contactCopied : dict.contactCopyFailed;
          if (clearStatusTimer) clearTimeout(clearStatusTimer);
          clearStatusTimer = setTimeout(() => {
            copyStatus.textContent = "";
            clearStatusTimer = null;
          }, 3500);
        }
      });
    }
  }
}

/* Keep copyright end year current */
const yearEl = document.getElementById("copyright-year");
if (yearEl) {
  const year = new Date().getFullYear();
  if (year >= 2026) {
    yearEl.textContent = String(year);
  }
}
