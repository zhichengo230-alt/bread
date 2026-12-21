// 面包日记 PWA / Bread Journal PWA
const C = window.BAKERY_CONFIG || {};
const DEMO = !C.supabaseUrl || !C.supabaseAnonKey;
const MAX_PHOTOS = 8;
const $ = (id) => document.getElementById(id);

/* ---------- 文案 / Strings ---------- */
const T = {
  zh: {
    newBread: "＋ 发布新面包", editBread: "编辑面包", breads: "款面包", reviewsN: "条评价", avg: "平均评分",
    reviews: "朋友的评价", noReviews: "还没有评价，来写第一条吧。", noReviewsShort: "暂无评价", writeReview: "写评价",
    yourName: "你的名字", yourReview: "说说味道、口感、组织……", submit: "提交评价", rating: "评分",
    login: "管理入口", logout: "退出登录", email: "邮箱", password: "密码", signIn: "登录",
    cancel: "取消", save: "保存", delete: "删除", edit: "编辑",
    nameZh: "中文名", nameEn: "英文名", bakedOn: "出炉日期", tags: "标签（用逗号分隔）",
    photos: "照片", addPhoto: "添加照片", cover: "封面", setCover: "设为封面", removePhoto: "移除",
    photoHint: "最多 8 张，第一张是封面。可以拍外观、切面、制作过程。", tooMany: "最多 8 张照片", converting: "正在转换 HEIC 照片…", photoFail: "有照片读取失败，请换成 JPG 或 PNG 再试",
    intro: "介绍", introHint: "中文和英文分开填写；某一栏只填了一种语言时，另一种语言的界面会显示已填写的那一版。",
    fillZh: "中文", fillEn: "English",
    empty: "还没有面包。登录后发布第一款吧。", thanks: "谢谢你的评价！", needRating: "请先选择星级",
    needName: "请填写名字", reply: "回复", addRvPhoto: "＋ 附照片", rvPhotoHint: "可附最多 3 张照片", rvTooMany: "最多 3 张照片", photoOf: "照片", writeReply: "写下你的回复…", baker: "店主", confirmReply: "确定删除这条回复吗？", replied: "已回复", needReplyBody: "请写点内容", needBreadName: "请至少填写一个名字",
    confirmBread: "确定删除这款面包和它的所有评价吗？", confirmReview: "确定删除这条评价吗？",
    loginFailed: "登录失败，请检查邮箱和密码", saved: "已保存", deleted: "已删除", error: "出错了，请稍后再试",
    loadFailed: "暂时连不上数据库，请稍后刷新。", saving: "保存中…", install: "添加到主屏幕",
    demo: "示例模式：数据只保存在这台设备的浏览器里。按 README 填好 config.js 后即连接正式数据库。",
    demoLogin: "示例模式下，任意邮箱和密码都能登录。", sample: "示例", prev: "上一张", next: "下一张",
  },
  zht: {
    newBread: "＋ 發布新麵包", editBread: "編輯麵包", breads: "款麵包", reviewsN: "條評價", avg: "平均評分",
    reviews: "朋友的評價", noReviews: "還沒有評價，來寫第一條吧。", noReviewsShort: "暫無評價", writeReview: "寫評價",
    yourName: "你的名字", yourReview: "說說味道、口感、組織……", submit: "提交評價", rating: "評分",
    login: "管理入口", logout: "登出", email: "電子郵件", password: "密碼", signIn: "登入",
    cancel: "取消", save: "儲存", delete: "刪除", edit: "編輯",
    nameZh: "中文名", nameEn: "英文名", bakedOn: "出爐日期", tags: "標籤（用逗號分隔）",
    photos: "照片", addPhoto: "新增照片", cover: "封面", setCover: "設為封面", removePhoto: "移除",
    photoHint: "最多 8 張，第一張是封面。可以拍外觀、切面、製作過程。", tooMany: "最多 8 張照片", converting: "正在轉換 HEIC 照片…", photoFail: "有照片讀取失敗，請換成 JPG 或 PNG 再試",
    intro: "介紹", introHint: "中文和英文分開填寫；某一欄只填了一種語言時，另一種語言的介面會顯示已填寫的那一版。",
    fillZh: "中文", fillEn: "English",
    empty: "還沒有麵包。登入後發布第一款吧。", thanks: "謝謝你的評價！", needRating: "請先選擇星級",
    needName: "請填寫名字", reply: "回覆", addRvPhoto: "＋ 附照片", rvPhotoHint: "可附最多 3 張照片", rvTooMany: "最多 3 張照片", photoOf: "照片", writeReply: "寫下你的回覆…", baker: "店主", confirmReply: "確定刪除這則回覆嗎？", replied: "已回覆", needReplyBody: "請寫點內容", needBreadName: "請至少填寫一個名字",
    confirmBread: "確定刪除這款麵包和它的所有評價嗎？", confirmReview: "確定刪除這條評價嗎？",
    loginFailed: "登入失敗，請檢查電子郵件和密碼", saved: "已儲存", deleted: "已刪除", error: "出錯了，請稍後再試",
    loadFailed: "暫時連不上資料庫，請稍後重新整理。", saving: "儲存中…", install: "加入主畫面",
    demo: "範例模式：資料只儲存在這台裝置的瀏覽器裡。按 README 填好 config.js 後即連接正式資料庫。",
    demoLogin: "範例模式下，任意電子郵件和密碼都能登入。", sample: "範例", prev: "上一張", next: "下一張",
  },
  en: {
    newBread: "+ Post a new bake", editBread: "Edit bake", breads: "bakes", reviewsN: "reviews", avg: "avg rating",
    reviews: "Reviews from friends", noReviews: "No reviews yet. Be the first!", noReviewsShort: "No reviews yet", writeReview: "Write a review",
    yourName: "Your name", yourReview: "Taste, texture, crumb…", submit: "Post review", rating: "Rating",
    login: "Manage", logout: "Log out", email: "Email", password: "Password", signIn: "Log in",
    cancel: "Cancel", save: "Save", delete: "Delete", edit: "Edit",
    nameZh: "Chinese name", nameEn: "English name", bakedOn: "Baked on", tags: "Tags (comma separated)",
    photos: "Photos", addPhoto: "Add photos", cover: "Cover", setCover: "Make cover", removePhoto: "Remove",
    photoHint: "Up to 8. The first one is the cover. Try the outside, the crumb, the process.", tooMany: "Up to 8 photos", converting: "Converting HEIC photos…", photoFail: "A photo couldn\u2019t be read. Please try a JPG or PNG.",
    intro: "About this bake", introHint: "Fill Chinese and English separately. If a section has only one language, both views show that version.",
    fillZh: "中文", fillEn: "English",
    empty: "No bakes yet. Log in to post the first one.", thanks: "Thanks for your review!", needRating: "Please pick a star rating",
    needName: "Please enter your name", reply: "Reply", addRvPhoto: "+ Add photos", rvPhotoHint: "Up to 3 photos", rvTooMany: "Up to 3 photos", photoOf: "Photo", writeReply: "Write a reply…", baker: "Baker", confirmReply: "Delete this reply?", replied: "Reply posted", needReplyBody: "Please write something", needBreadName: "Please enter at least one name",
    confirmBread: "Delete this bake and all its reviews?", confirmReview: "Delete this review?",
    loginFailed: "Login failed. Check your email and password.", saved: "Saved", deleted: "Deleted", error: "Something went wrong. Please try again.",
    loadFailed: "Can't reach the database right now. Please refresh later.", saving: "Saving…", install: "Add to home screen",
    demo: "Demo mode: data stays in this browser only. Fill in config.js (see README) to connect the real database.",
    demoLogin: "In demo mode any email and password will work.", sample: "Sample", prev: "Previous", next: "Next",
  },
};

// 分栏介绍 / Intro sections. list: 每行一项显示成列表 (one item per line)
const SECTIONS = [
  { key: "ingredients", list: "ul", zh: "原料", zht: "原料", en: "Ingredients", ph: { zh: "每行一种，例如：高筋面粉 500g", en: "One per line, e.g. bread flour 500 g" } },
  { key: "flavor", zh: "风味与口感", zht: "風味與口感", en: "Flavor & texture", ph: { zh: "外皮、组织、香气……", en: "Crust, crumb, aroma…" } },
  { key: "process", list: "ol", zh: "制作过程", zht: "製作過程", en: "Process", ph: { zh: "每行一步", en: "One step per line" } },
  { key: "serving", zh: "推荐吃法", zht: "推薦吃法", en: "How to enjoy", ph: { zh: "搭配、保存、复烤方法", en: "Pairings, storage, reheating" } },
  { key: "story", zh: "故事与心得", zht: "故事與心得", en: "Story & notes", ph: { zh: "这款面包背后的故事", en: "The story behind this bake" } },
];

let lang = (() => { try { const v = localStorage.getItem("bakery-lang"); if (v === "zh" || v === "zht" || v === "en") return v; } catch {} const n = (navigator.language || "zh").toLowerCase(); return /^zh-(tw|hk|mo|hant)/.test(n) ? "zht" : n.startsWith("zh") ? "zh" : "en"; })();
// 内容语言键：繁体界面读简体内容再自动转换 / content key; Traditional view converts Simplified content
const cl = () => (lang === "en" ? "en" : "zh");
let conv = null;
const cv = (s) => (lang === "zht" && conv && s ? conv(String(s)) : s);
function loadConverter() {
  if (conv || loadConverter.p) return loadConverter.p;
  loadConverter.p = new Promise((res) => {
    const sc = document.createElement("script"); sc.src = "vendor/opencc-cn2t.js";
    sc.onload = () => { try { conv = window.OpenCC.Converter({ from: "cn", to: "tw" }); } catch {} res(); };
    sc.onerror = () => res(); document.head.appendChild(sc);
  });
  return loadConverter.p;
}
const t = (k) => T[lang][k] ?? T.zh[k] ?? k;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const PLACEHOLDER = "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f3e6d6"/><path d="M90 200c-8-60 40-110 110-110s118 50 110 110c-2 14-14 22-28 22H118c-14 0-26-8-28-22z" fill="#c7843f"/><path d="M150 120c10 18 10 40 0 60M200 112c10 20 10 46 0 70M250 120c10 18 10 40 0 60" stroke="#f3d3a3" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`);

// 照片路径列表，兼容旧数据 / photo paths, with the old single-photo field as fallback
const photoPaths = (b) => (Array.isArray(b.photos) && b.photos.length ? b.photos : b.photo_path ? [b.photo_path] : []);
const photoDataPaths = (b) => (Array.isArray(b.photos) && b.photos.length ? b.photos : b.photo_data ? [b.photo_data] : []);

/* ---------- 数据层 / Data layer ---------- */
let sb = null;
async function supaStore() {
  const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/+esm");
  sb = createClient(C.supabaseUrl, C.supabaseAnonKey);
  const bucket = C.bucket || "bread-photos";
  const ok = ({ data, error }) => { if (error) throw error; return data; };
  const removeFiles = async (paths) => { if (paths.length) await sb.storage.from(bucket).remove(paths).catch(() => {}); };
  return {
    async list() {
      const rows = ok(await sb.from("breads").select("*, reviews(rating)")
        .order("baked_on", { ascending: false, nullsFirst: false }).order("created_at", { ascending: false }));
      return rows.map((b) => ({ ...b, nrev: (b.reviews || []).length, ratings: (b.reviews || []).map((r) => r.rating).filter((x) => x != null) }));
    },
    async reviews(id) {
      // 带上回复；回复表还没建好时退回只读评价 / include replies; fall back if the table isn't there yet
      const q = (sel) => sb.from("reviews").select(sel).eq("bread_id", id).order("created_at", { ascending: false });
      const withReplies = await q("*, replies(*)");
      return withReplies.error ? ok(await q("*")) : withReplies.data;
    },
    async addReply(r) { ok(await sb.from("replies").insert(r)); },
    async delReply(id) { ok(await sb.from("replies").delete().eq("id", id)); },
    // 评价可附照片：先传照片，再存评价 / upload review photos first, then save the review
    async addReview(r, blobs = []) {
      const paths = [];
      try {
        for (const b of blobs) {
          const p = `reviews/${crypto.randomUUID()}.jpg`;
          ok(await sb.storage.from(bucket).upload(p, b, { contentType: "image/jpeg", cacheControl: "31536000" }));
          paths.push(p);
        }
        ok(await sb.from("reviews").insert(paths.length ? { ...r, photos: paths } : r));
      } catch (e) { await removeFiles(paths); throw e; }
    },
    async delReview(r) { ok(await sb.from("reviews").delete().eq("id", r.id)); await removeFiles(r.photos || []); },
    // items: [{path}] 已有照片 / existing, [{blob}] 新照片 / new, in display order
    async saveBread(b, items) {
      const final = [], uploaded = [];
      try {
        for (const it of items) {
          if (it.path) { final.push(it.path); continue; }
          const ext = it.blob.type === "image/png" ? "png" : it.blob.type === "image/webp" ? "webp" : "jpg";
          const p = `${crypto.randomUUID()}.${ext}`;
          ok(await sb.storage.from(bucket).upload(p, it.blob, { contentType: it.blob.type || "image/jpeg", cacheControl: "31536000" }));
          uploaded.push(p); final.push(p);
        }
        const row = {
          name_zh: b.name_zh, name_en: b.name_en, baked_on: b.baked_on || null, tags: b.tags,
          details: b.details, photos: final, photo_path: final[0] || null,
        };
        ok(await (b.id ? sb.from("breads").update(row).eq("id", b.id) : sb.from("breads").insert(row)));
      } catch (e) { await removeFiles(uploaded); throw e; }
      await removeFiles(photoPaths(b).filter((p) => !final.includes(p)));
    },
    async delBread(b) {
      ok(await sb.from("breads").delete().eq("id", b.id));
      await removeFiles(photoPaths(b));
    },
    paths: photoPaths,
    url(path) { return sb.storage.from(bucket).getPublicUrl(path).data.publicUrl; },
    async session() { const { data } = await sb.auth.getSession(); return !!data.session; },
    async signIn(email, password) { ok(await sb.auth.signInWithPassword({ email, password })); },
    async signOut() { await sb.auth.signOut(); },
    live(cb) {
      try {
        sb.channel("bakery")
          .on("postgres_changes", { event: "*", schema: "public", table: "reviews" }, cb)
          .on("postgres_changes", { event: "*", schema: "public", table: "breads" }, cb)
          .on("postgres_changes", { event: "*", schema: "public", table: "replies" }, cb)
          .subscribe();
      } catch { /* realtime is optional */ }
    },
  };
}

function demoStore() {
  const K = "bakery-demo-v3";
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2));
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const seed = () => {
    const a = uid();
    return {
      breads: [
        { id: a, name_zh: "黑巧克力漩涡面包", name_en: "Dark Chocolate Swirl Bread", baked_on: "2026-12-08",
          tags: ["巧克力 chocolate", "山核桃 pecan"],
          photos: ["sample/choc-swirl-1.jpg", "sample/choc-swirl-2.jpg", "sample/choc-swirl-3.jpg"],
          created_at: "2026-12-08T20:00:00.000Z",
          details: {
            ingredients: {
              zh: "【巧克力面团，450 g 吐司模一个】\n高筋面粉 250 g\n可可粉 20 g\n奶粉 10 g\n耐高糖即发干酵母 3 g（用新鲜酵母更好，9 g）\n盐 3 g\n细砂糖 40 g\n冷牛奶 160 g\n鸡蛋 50 g\n无盐黄油 25 g\n【巧克力甘纳许内馅】\n72% 黑巧克力豆 180 g\n低筋面粉 23 g\n可可粉 18 g\n细砂糖 18 g\n无盐黄油 48 g\n水 118 g",
              en: "# Chocolate dough (one 450 g loaf pan)\nBread flour 250 g\nCocoa powder 20 g\nMilk powder 10 g\nOsmotolerant instant yeast 3 g (fresh yeast is even better, 9 g)\nSalt 3 g\nGranulated sugar 40 g\nCold milk 160 g\nEgg 50 g\nUnsalted butter 25 g\n# Chocolate ganache\n72% dark chocolate chips 180 g\nCake flour 23 g\nCocoa powder 18 g\nGranulated sugar 18 g\nUnsalted butter 48 g\nWater 118 g",
            },
            flavor: {
              zh: "用的是 72% 黑巧克力，所以巧克力味浓郁，却不甜腻。",
              en: "Made with 72% dark chocolate, so it tastes \u201cchocolatey\u201d without being sweet.",
            },
            process: {
              zh: "隔夜水合。高筋面粉与冷牛奶、鸡蛋拌匀至无干粉，盖好冷藏一夜。\n揉面。加入除黄油和可可粉以外的其余面团材料，揉至面筋中度扩展；再加入软化的黄油和可可粉，继续揉至能拉出薄膜。\n基础发酵。28–30°C 发酵至两倍大，约 1 小时。\n制作甘纳许。除低筋面粉外，所有内馅材料隔热水融化并搅拌均匀；趁热加入低筋面粉拌至顺滑，盖好冷藏至可以涂抹的硬度。\n整形。面团擀成 40 × 20 cm 的长方形，抹上冷藏好的甘纳许，折叠整形，让巧克力层贯穿整条面包。\n最后发酵。放入吐司模，35–38°C 发酵至接近满模。\n烘烤。表面刷蛋液，撒上耐烤巧克力豆和喜欢的坚果，约 170°C 烤 28–38 分钟，视模具而定。",
              en: "Overnight hydration. Mix the bread flour with the cold milk and egg until no dry flour remains, then cover and refrigerate overnight.\nKneading. Add the remaining dough ingredients except the butter and cocoa powder, and knead until the gluten is moderately developed. Add the softened butter and cocoa powder and keep kneading until the dough passes the windowpane test.\nBulk fermentation. Let the dough rise at 28–30°C (82–86°F) until doubled, about 1 hour.\nGanache. Melt all filling ingredients except the cake flour over a hot water bath, stirring until smooth. While still hot, stir in the cake flour, then cover and refrigerate until firm enough to spread.\nShaping. Roll the dough into a 40 × 20 cm rectangle, spread the chilled ganache over it, then fold and shape to build layers of chocolate through the loaf.\nFinal proof. Place in the loaf pan and let rise at 35–38°C (95–100°F) until it nearly fills the pan.\nBaking. Brush with egg wash, sprinkle with bake-stable chocolate chips and any nuts you like, and bake at about 170°C (340°F) for 28–38 minutes, depending on your pan.",
            },
            story: {
              zh: "隔夜水合能让面粉更充分地吸水，揉面时面筋更容易形成。\n可可粉会妨碍面筋形成，所以我等面筋网络初步形成之后才加入。",
              en: "Overnight hydration lets the flour absorb moisture more thoroughly and makes gluten development easier during kneading.\nCocoa powder can interfere with gluten development, so I add it later, once a gluten network has already formed.",
            },
          } },
      ],
      reviews: [
        { id: uid(), bread_id: a, name: "神秘食客 / Mystery Diner", rating: null, created_at: null,
          body: "First of all, THANK YOU for the amazing bread! I had some last night and again this morning\u2014it\u2019s fantastic! I would love the recipe, if you don\u2019t mind sharing. I love how it is \u201cchocolatey\u201d without being sweet\u2014really perfect." },
      ],
    };
  };
  let db; try { db = JSON.parse(localStorage.getItem(K)) || seed(); } catch { db = seed(); }
  const persist = () => { try { localStorage.setItem(K, JSON.stringify(db)); } catch { toast(t("error")); throw new Error("storage full"); } };
  let authed = false;
  const toDataURL = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
  return {
    async list() {
      return [...db.breads]
        .sort((x, y) => (y.baked_on || "").localeCompare(x.baked_on || "") || (y.created_at || "").localeCompare(x.created_at || ""))
        .map((b) => { const rs = db.reviews.filter((r) => r.bread_id === b.id); return { ...b, nrev: rs.length, ratings: rs.map((r) => r.rating).filter((x) => x != null) }; });
    },
    async reviews(id) {
      const reps = db.replies || [];
      return db.reviews.filter((r) => r.bread_id === id).sort((x, y) => (y.created_at || "").localeCompare(x.created_at || ""))
        .map((r) => ({ ...r, replies: reps.filter((p) => p.review_id === r.id) }));
    },
    async addReply(r) { (db.replies ||= []).push({ ...r, id: uid(), by_owner: authed, created_at: new Date().toISOString() }); persist(); },
    async delReply(id) { db.replies = (db.replies || []).filter((p) => p.id !== id); persist(); },
    async addReview(r, blobs = []) {
      const photos = []; for (const b of blobs) photos.push(await toDataURL(b));
      db.reviews.push({ ...r, photos, id: uid(), created_at: new Date().toISOString() }); persist();
    },
    async delReview(r) { db.reviews = db.reviews.filter((x) => x.id !== r.id); persist(); },
    async saveBread(b, items) {
      const photos = [];
      for (const it of items) photos.push(it.path || (await toDataURL(it.blob)));
      const row = { name_zh: b.name_zh, name_en: b.name_en, baked_on: b.baked_on, tags: b.tags, details: b.details, photos };
      if (b.id) Object.assign(db.breads.find((x) => x.id === b.id), row, { sample: false });
      else db.breads.push({ ...row, id: uid(), created_at: new Date().toISOString() });
      persist();
    },
    async delBread(b) { db.breads = db.breads.filter((x) => x.id !== b.id); db.reviews = db.reviews.filter((r) => r.bread_id !== b.id); persist(); },
    paths: photoDataPaths,
    url(path) { return path; },
    async session() { return authed; },
    async signIn() { authed = true; },
    async signOut() { authed = false; },
    live() {},
  };
}

/* ---------- 状态 / State ---------- */
let rvPhotos = [], shownReviews = [];
let replyOpen = null, replyDraft = { name: "", body: "" };
let store, breads = [], owner = false, openId = null, editing = null, editPhotos = [], myRating = 0, edLang = "zh";

/* ---------- 工具 / Helpers ---------- */
function toast(msg) { const el = $("toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove("show"), 2600); }
const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
const starStr = (n) => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
const fmtDate = (s) => {
  if (!s) return "";
  const d = /^\d{4}-\d{2}-\d{2}$/.test(s) ? new Date(s + "T12:00:00") : new Date(s);
  return d.toLocaleDateString(lang === "zh" ? "zh-CN" : lang === "zht" ? "zh-TW" : "en-US", { year: "numeric", month: "short", day: "numeric" });
};
const primary = (b) => cv((cl() === "zh" ? b.name_zh || b.name_en : b.name_en || b.name_zh) || "—");
const secondary = (b) => { const p = primary(b); const s = cv(cl() === "zh" ? b.name_en : b.name_zh); return s && s !== p ? s : ""; };
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
// 评价者名字可写成“中文 / English”，按界面语言显示 / reviewer name "中文 / English" shown per language
const rname = (n) => { const p = String(n || "").split(/\s+\/\s+/); return p.length === 2 ? (lang === "en" ? p[1] : cv(p[0])) : n; };
const cover = (b) => { const p = store.paths(b)[0]; return p ? store.url(p) : PLACEHOLDER; };

// 某栏在当前语言下的文字，缺了就用另一种语言 / section text in current language, else the other one
function sectionText(b, key) {
  const d = b.details?.[key] || {};
  const k = cl(), other = k === "zh" ? "en" : "zh";
  let v = (d[k] || "").trim() || (d[other] || "").trim();
  if (!v && key === "story") v = (b.description || "").trim(); // 旧数据 / legacy field
  return cv(v);
}

function ask(msg) {
  return new Promise((resolve) => {
    const d = $("confirm"); $("confirmMsg").textContent = msg;
    const done = (v) => { d.close(); $("confirmYes").onclick = $("confirmNo").onclick = null; resolve(v); };
    $("confirmYes").onclick = () => done(true); $("confirmNo").onclick = () => done(false);
    d.oncancel = () => resolve(false);
    d.showModal();
  });
}

const isHeic = (f) => /hei[cf]/i.test(f.type || "") || /\.(heic|heif)$/i.test(f.name || "");

// HEIC 转 JPG：只在需要时加载转换库 / load the HEIC converter only when needed
function loadHeic() {
  if (window.heic2any) return Promise.resolve();
  if (loadHeic.p) return loadHeic.p;
  loadHeic.p = new Promise((res, rej) => {
    const sc = document.createElement("script"); sc.src = "vendor/heic2any.min.js";
    sc.onload = () => res(); sc.onerror = () => { loadHeic.p = null; rej(new Error("heic loader")); };
    document.head.appendChild(sc);
  });
  return loadHeic.p;
}

async function decode(file) {
  try { return await createImageBitmap(file); }
  catch (e) {
    if (!isHeic(file)) throw e;
    await loadHeic(); // Chrome 等浏览器读不了 HEIC，先转成 JPG / convert first
    let out = await window.heic2any({ blob: file, toType: "image/jpeg", quality: 0.9 });
    if (Array.isArray(out)) out = out[0];
    return await createImageBitmap(out);
  }
}

// 返回压缩后的 JPG；读不了就返回 null / resized JPEG, or null if unreadable
async function resizeImage(file, max) {
  try {
    const bmp = await decode(file);
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((r) => c.toBlob(r, "image/jpeg", DEMO ? 0.78 : 0.85));
  } catch (e) { console.error(e); return null; }
}

/* ---------- 渲染 / Render ---------- */
function applyLang() {
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang === "zht" ? "zh-Hant" : "en";
  const pick = (o) => o?.[lang] || (lang === "zht" ? cv(o?.zh) : "") || "";
  const title = pick(C.title) || "Congee Bread";
  $("title").textContent = title; document.title = title;
  $("subtitle").textContent = pick(C.subtitle);
  $("tagline").textContent = pick(C.tagline);
  $("tagline").hidden = !pick(C.tagline);
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
  $("newBread").textContent = t("newBread");
  $("loginBtn").textContent = owner ? t("logout") : t("login");
  $("install").textContent = t("install");
  $("demoNote").textContent = t("demo");
  $("demoLoginHint").textContent = t("demoLogin");
  $("nameZh").placeholder = "乡村酸种"; $("nameEn").placeholder = "Country sourdough";
  $("tags").placeholder = lang === "en" ? "sourdough, whole wheat" : lang === "zht" ? "酸種, 全麥" : "酸种, 全麦";
  SECTIONS.forEach((s) => ["zh", "en"].forEach((l) => {
    const lab = document.querySelector(`[data-sec-label="${s.key}-${l}"]`);
    if (lab) lab.textContent = `${s[lang]}${l !== cl() ? ` · ${l === "zh" ? "中文" : "English"}` : ""}`;
  }));
  if ($("editor").open) renderPhotoGrid();
}

function renderStats() {
  const all = breads.flatMap((b) => b.ratings);
  const items = [[breads.length, t("breads")], [breads.reduce((n, b) => n + (b.nrev || 0), 0), t("reviewsN")]];
  if (all.length) items.push([avg(all).toFixed(1), t("avg")]);
  $("stats").innerHTML = items.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");
}

function renderGrid() {
  renderStats();
  $("empty").hidden = breads.length > 0;
  $("empty").textContent = t("empty");
  $("grid").innerHTML = breads.map((b) => {
    const a = avg(b.ratings);
    const n = store.paths(b).length;
    const blurb = sectionText(b, "flavor") || sectionText(b, "story");
    return `<button class="card" type="button" data-id="${esc(b.id)}">
      <div class="card-img"><img src="${esc(cover(b))}" alt="${esc(primary(b))}" loading="lazy">${n > 1 ? `<span class="count">${n}</span>` : ""}</div>
      <div class="info">
        <h3>${esc(primary(b))}</h3>
        ${secondary(b) ? `<span class="alt">${esc(secondary(b))}</span>` : ""}
        ${blurb ? `<p class="blurb">${esc(blurb)}</p>` : ""}
        <div class="meta">
          <span>${b.nrev ? `${b.ratings.length ? `<span class="rate">★ ${a.toFixed(1)}</span> · ` : ""}${b.nrev} ${esc(t("reviewsN"))}` : esc(t("noReviewsShort"))}</span>
          <span>${esc(fmtDate(b.baked_on))}${b.sample ? ` · ${esc(t("sample"))}` : ""}</span>
        </div>
      </div></button>`;
  }).join("");
}

function renderSection(b, s) {
  const v = sectionText(b, s.key);
  if (!v) return "";
  const body = s.list
    ? `<${s.list} class="sec-list">${v.split(/\n+/).map((x) => x.trim()).filter(Boolean).map((x) => {
        const g = x.match(/^【(.+)】$/) || x.match(/^#\s*(.+)$/);
        return g ? `<li class="grp">${esc(g[1])}</li>` : `<li>${esc(x)}</li>`;
      }).join("")}</${s.list}>`
    : `<p class="desc">${esc(v)}</p>`;
  return `<section class="sec"><h4>${esc(s[lang])}</h4>${body}</section>`;
}

async function openDetail(id, keepForm = false) {
  const b = breads.find((x) => x.id === id);
  if (!b) return;
  openId = id;
  const reviews = await store.reviews(id).catch(() => []);
  shownReviews = reviews;
  if (!keepForm) { rvPhotos.forEach((p) => URL.revokeObjectURL(p.url)); rvPhotos = []; }
  const rated = reviews.map((r) => r.rating).filter((x) => x != null), a = avg(rated);
  const name = (() => { try { return localStorage.getItem("bakery-name") || ""; } catch { return ""; } })();
  const prevBody = keepForm ? $("rBody")?.value || "" : "";
  const prevName = keepForm ? $("rName")?.value || name : name;
  const prevSlide = keepForm ? galleryIndex() : 0;
  if (!keepForm) myRating = 0;
  const urls = store.paths(b).map((p) => store.url(p));
  if (!urls.length) urls.push(PLACEHOLDER);
  const sections = SECTIONS.map((s) => renderSection(b, s)).join("");
  $("detailBody").innerHTML = `
    <div class="gallery">
      <div class="g-track" id="gTrack">${urls.map((u, i) => `<img src="${esc(u)}" alt="${esc(primary(b))} ${i + 1}" ${i ? 'loading="lazy"' : ""}>`).join("")}</div>
      ${urls.length > 1 ? `
        <button class="g-btn g-prev" type="button" data-g="-1" aria-label="${esc(t("prev"))}">‹</button>
        <button class="g-btn g-next" type="button" data-g="1" aria-label="${esc(t("next"))}">›</button>
        <div class="g-dots" id="gDots">${urls.map((_, i) => `<span class="${i ? "" : "on"}"></span>`).join("")}</div>` : ""}
    </div>
    <div class="d-body">
      <h2>${esc(primary(b))}</h2>
      ${secondary(b) ? `<div class="alt">${esc(secondary(b))}</div>` : ""}
      <div class="muted">${esc(fmtDate(b.baked_on))}</div>
      ${(b.tags || []).length ? `<div class="tags">${b.tags.map((x) => `<span>${esc(cv(x))}</span>`).join("")}</div>` : ""}
      ${owner ? `<div class="owner-tools"><button class="btn ghost" id="editB" type="button">${esc(t("edit"))}</button><button class="btn ghost" id="delB" type="button">${esc(t("delete"))}</button></div>` : ""}
      ${sections ? `<div class="secs">${sections}</div>` : ""}

      <h3>${esc(t("reviews"))} ${reviews.length ? `<span class="big-rate">${rated.length ? `<span class="rate">★ ${a.toFixed(1)}</span> · ` : ""}${reviews.length}</span>` : ""}</h3>
      <form class="review-form" id="reviewForm">
        <strong>${esc(t("writeReview"))}</strong>
        <div class="stars" role="radiogroup" aria-label="${esc(t("rating"))}">
          ${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="${n === myRating}" aria-label="${n}" data-star="${n}" class="${n <= myRating ? "on" : ""}">★</button>`).join("")}
        </div>
        <input id="rName" maxlength="40" placeholder="${esc(t("yourName"))}" value="${esc(prevName)}" autocomplete="nickname">
        <textarea id="rBody" rows="3" maxlength="1000" placeholder="${esc(t("yourReview"))}">${esc(prevBody)}</textarea>
        <div class="rv-photos" id="rvPhotos">${rvPhotoTiles()}</div>
        <div class="row"><button class="btn accent" type="submit" id="rSubmit">${esc(t("submit"))}</button></div>
      </form>
      <ul class="reviews">
        ${reviews.length ? reviews.map((r) => `<li>
          <div class="r-head"><span class="r-name">${esc(rname(r.name))}</span>${r.rating != null ? `<span class="rate" aria-label="${esc(r.rating)}/5">${starStr(r.rating)}</span>` : ""}<span class="r-date">${esc(fmtDate(r.created_at))}</span>
          ${owner ? `<button class="link r-del" type="button" data-del="${esc(r.id)}">${esc(t("delete"))}</button>` : ""}</div>
          ${r.body ? `<p>${esc(r.body)}</p>` : ""}
          ${(r.photos || []).length ? `<div class="r-photos">${r.photos.map((p, i) => `<button type="button" class="r-ph" data-full="${esc(store.url(p))}" aria-label="${esc(t("photoOf"))} ${i + 1}"><img src="${esc(store.url(p))}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
          ${renderReplies(r)}</li>`).join("") : `<li class="muted">${esc(t("noReviews"))}</li>`}
      </ul>
    </div>`;
  const track = $("gTrack");
  track.addEventListener("scroll", () => {
    const i = galleryIndex();
    document.querySelectorAll("#gDots span").forEach((d, k) => d.classList.toggle("on", k === i));
  }, { passive: true });
  if (!$("detail").open) { $("detail").showModal(); $("detail").scrollTop = 0; }
  if (prevSlide) track.scrollLeft = prevSlide * track.clientWidth;
}

function galleryIndex() { const tr = $("gTrack"); return tr && tr.clientWidth ? Math.round(tr.scrollLeft / tr.clientWidth) : 0; }
function goSlide(delta) {
  const tr = $("gTrack"); if (!tr) return;
  const n = tr.children.length, i = Math.max(0, Math.min(n - 1, galleryIndex() + delta));
  tr.scrollTo({ left: i * tr.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

// 评价表单里的照片 / photos attached to a new review
function rvPhotoTiles() {
  const tiles = rvPhotos.map((p, i) => `<div class="ph"><img src="${esc(p.url)}" alt=""><button type="button" class="ph-x" data-rvrm="${i}" aria-label="${esc(t("removePhoto"))}">×</button></div>`).join("");
  const add = rvPhotos.length < 3 ? `<label class="ph ph-add"><span>${esc(t("addRvPhoto"))}<br><small>${esc(t("rvPhotoHint"))}</small></span><input id="rvPhoto" type="file" accept="image/*,.heic,.heif" multiple></label>` : "";
  return tiles + add;
}
const redrawRvPhotos = () => { const el = $("rvPhotos"); if (el) el.innerHTML = rvPhotoTiles(); };

// 评价下的回复 / replies under a review
function renderReplies(r) {
  const list = [...(r.replies || [])].sort((a, b) => (a.created_at || "").localeCompare(b.created_at || ""));
  const items = list.map((p) => `<li class="${p.by_owner ? "by-owner" : ""}">
      <div class="r-head"><span class="r-name">${esc(rname(p.name))}</span>${p.by_owner ? `<span class="badge">${esc(t("baker"))}</span>` : ""}<span class="r-date">${esc(fmtDate(p.created_at))}</span>
      ${owner ? `<button class="link r-del" type="button" data-delrep="${esc(p.id)}">${esc(t("delete"))}</button>` : ""}</div>
      <p>${esc(p.body)}</p></li>`).join("");
  const form = replyOpen === r.id ? `
    <form class="reply-form" data-rid="${esc(r.id)}">
      <input class="rp-name" maxlength="40" placeholder="${esc(t("yourName"))}" value="${esc(replyDraft.name)}" autocomplete="nickname">
      <textarea class="rp-body" rows="2" maxlength="1000" placeholder="${esc(t("writeReply"))}">${esc(replyDraft.body)}</textarea>
      <div class="row"><button type="button" class="btn ghost" data-cancelreply>${esc(t("cancel"))}</button><button type="submit" class="btn accent">${esc(t("reply"))}</button></div>
    </form>` : `<button class="link r-reply" type="button" data-reply="${esc(r.id)}">${esc(t("reply"))}</button>`;
  return `${items ? `<ul class="replies">${items}</ul>` : ""}${form}`;
}
const OWNER_NAME = "粥汁"; // 店主回复时默认的名字 / default name for the baker's replies
const savedName = () => { try { return localStorage.getItem(owner ? "bakery-owner-name-v2" : "bakery-name") || (owner ? OWNER_NAME : ""); } catch { return owner ? OWNER_NAME : ""; } };

function setStars(n) {
  myRating = n;
  document.querySelectorAll("[data-star]").forEach((s) => {
    const v = +s.dataset.star; s.classList.toggle("on", v <= n); s.setAttribute("aria-checked", String(v === n));
  });
}

/* ---------- 编辑器 / Editor ---------- */
function buildSectionFields() {
  $("sections").innerHTML = SECTIONS.map((s) => ["zh", "en"].map((l) => `
    <label class="ed-${l}"><span data-sec-label="${s.key}-${l}"></span>
      <textarea id="f-${s.key}-${l}" rows="${s.list ? 4 : 3}" maxlength="3000" placeholder="${esc(s.ph[l])}" lang="${l}"></textarea>
    </label>`).join("")).join("");
}

function setEdLang(l) {
  edLang = l;
  $("editorForm").dataset.edlang = l;
  $("edZh").setAttribute("aria-pressed", String(l === "zh"));
  $("edEn").setAttribute("aria-pressed", String(l === "en"));
}

function renderPhotoGrid() {
  const tiles = editPhotos.map((p, i) => `
    <div class="ph">
      <img src="${esc(p.url)}" alt="">
      ${i === 0 ? `<span class="ph-cover">${esc(t("cover"))}</span>` : `<button type="button" class="ph-make" data-cover="${i}">${esc(t("setCover"))}</button>`}
      <button type="button" class="ph-x" data-rm="${i}" aria-label="${esc(t("removePhoto"))}">×</button>
    </div>`).join("");
  const add = editPhotos.length < MAX_PHOTOS
    ? `<label class="ph ph-add"><span>＋<br>${esc(t("addPhoto"))}</span><input id="photo" type="file" accept="image/*,.heic,.heif" multiple></label>` : "";
  $("phGrid").innerHTML = tiles + add;
}

function openEditor(b) {
  editing = b ? { ...b } : null;
  editPhotos.forEach((p) => p.blob && URL.revokeObjectURL(p.url));
  editPhotos = b ? store.paths(b).map((path) => ({ path, url: store.url(path) })) : [];
  $("editorTitle").textContent = b ? t("editBread") : t("newBread").replace(/^[+＋]\s*/, "");
  $("nameZh").value = b?.name_zh || ""; $("nameEn").value = b?.name_en || "";
  $("bakedOn").value = b?.baked_on || todayStr();
  $("tags").value = (b?.tags || []).join(", ");
  SECTIONS.forEach((s) => ["zh", "en"].forEach((l) => {
    let v = b?.details?.[s.key]?.[l] || "";
    if (!v && s.key === "story" && l === "zh" && b?.description) v = b.description; // 旧数据 / legacy
    $(`f-${s.key}-${l}`).value = v;
  }));
  setEdLang(cl());
  renderPhotoGrid();
  $("editor").showModal();
  $("editor").scrollTop = 0;
}

async function refresh() {
  try { breads = await store.list(); renderGrid(); }
  catch (e) { console.error(e); toast(t("loadFailed")); }
  if (openId && $("detail").open) openDetail(openId, true);
}

/* ---------- 事件 / Events ---------- */
function bind() {
  buildSectionFields();
  document.querySelectorAll("[data-lang]").forEach((btn) => (btn.onclick = () => setLang(btn.dataset.lang)));
  $("grid").onclick = (e) => { const c = e.target.closest(".card"); if (c) openDetail(c.dataset.id); };
  document.querySelectorAll("[data-close]").forEach((b) => (b.onclick = () => b.closest("dialog").close()));
  $("detail").addEventListener("close", () => { openId = null; replyOpen = null; });
  $("lightbox").addEventListener("click", () => $("lightbox").close());
  $("detail").addEventListener("keydown", (e) => {
    if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === "ArrowLeft") goSlide(-1);
    if (e.key === "ArrowRight") goSlide(1);
  });

  $("loginBtn").onclick = async () => {
    if (owner) { await store.signOut(); owner = false; updateOwner(); toast(t("logout")); }
    else { $("demoLoginHint").hidden = !DEMO; $("loginForm").reset(); $("login").showModal(); }
  };
  $("loginForm").onsubmit = async (e) => {
    e.preventDefault();
    try { await store.signIn($("email").value.trim(), $("password").value); owner = true; $("login").close(); updateOwner(); }
    catch (err) { console.error(err); toast(t("loginFailed")); }
  };

  $("newBread").onclick = () => openEditor(null);
  $("edZh").onclick = () => setEdLang("zh");
  $("edEn").onclick = () => setEdLang("en");

  $("phGrid").addEventListener("change", async (e) => {
    if (e.target.id !== "photo") return;
    const files = [...e.target.files];
    if (editPhotos.length + files.length > MAX_PHOTOS) toast(t("tooMany"));
    const take = files.slice(0, MAX_PHOTOS - editPhotos.length);
    if (take.some(isHeic)) toast(t("converting"));
    let bad = 0;
    for (const f of take) {
      const blob = await resizeImage(f, DEMO ? 800 : 1600);
      if (!blob) { bad++; continue; }
      editPhotos.push({ blob, url: URL.createObjectURL(blob) });
    }
    renderPhotoGrid();
    if (bad) toast(t("photoFail"));
  });
  $("phGrid").addEventListener("click", (e) => {
    const rm = e.target.closest("[data-rm]"), cv = e.target.closest("[data-cover]");
    if (rm) { const [p] = editPhotos.splice(+rm.dataset.rm, 1); if (p.blob) URL.revokeObjectURL(p.url); renderPhotoGrid(); }
    if (cv) { const [p] = editPhotos.splice(+cv.dataset.cover, 1); editPhotos.unshift(p); renderPhotoGrid(); }
  });

  $("editorForm").onsubmit = async (e) => {
    e.preventDefault();
    const details = {};
    SECTIONS.forEach((s) => { details[s.key] = { zh: $(`f-${s.key}-zh`).value.trim(), en: $(`f-${s.key}-en`).value.trim() }; });
    const b = {
      ...(editing || {}),
      name_zh: $("nameZh").value.trim(), name_en: $("nameEn").value.trim(),
      baked_on: $("bakedOn").value || null,
      tags: $("tags").value.split(/[,，、]/).map((s) => s.trim()).filter(Boolean),
      details,
    };
    if (!b.name_zh && !b.name_en) return toast(t("needBreadName"));
    const btn = $("saveBtn"); btn.disabled = true; btn.textContent = t("saving");
    try {
      await store.saveBread(b, editPhotos.map((p) => (p.path ? { path: p.path } : { blob: p.blob })));
      $("editor").close(); toast(t("saved")); await refresh();
    } catch (err) { console.error(err); toast(t("error")); }
    finally { btn.disabled = false; btn.textContent = t("save"); }
  };

  $("detailBody").addEventListener("click", async (e) => {
    const star = e.target.closest("[data-star]");
    if (star) return setStars(+star.dataset.star);
    const g = e.target.closest("[data-g]");
    if (g) return goSlide(+g.dataset.g);
    const b = breads.find((x) => x.id === openId);
    if (e.target.id === "editB" && b) { $("detail").close(); return openEditor(b); }
    if (e.target.id === "delB" && b) {
      if (!(await ask(t("confirmBread")))) return;
      try { await store.delBread(b); $("detail").close(); toast(t("deleted")); refresh(); } catch (err) { console.error(err); toast(t("error")); }
      return;
    }
    const full = e.target.closest("[data-full]");
    if (full) { $("lbImg").src = full.dataset.full; return $("lightbox").showModal(); }
    const rr = e.target.closest("[data-rvrm]");
    if (rr) { const [p] = rvPhotos.splice(+rr.dataset.rvrm, 1); URL.revokeObjectURL(p.url); return redrawRvPhotos(); }
    const rb = e.target.closest("[data-reply]");
    if (rb) {
      replyOpen = rb.dataset.reply; replyDraft = { name: savedName(), body: "" };
      await openDetail(openId, true);
      document.querySelector(".reply-form .rp-body")?.focus();
      return;
    }
    if (e.target.closest("[data-cancelreply]")) { replyOpen = null; return openDetail(openId, true); }
    const dr = e.target.closest("[data-delrep]");
    if (dr) {
      if (!(await ask(t("confirmReply")))) return;
      try { await store.delReply(dr.dataset.delrep); toast(t("deleted")); refresh(); } catch (err) { console.error(err); toast(t("error")); }
      return;
    }
    const del = e.target.closest("[data-del]");
    if (del) {
      if (!(await ask(t("confirmReview")))) return;
      const rv = shownReviews.find((x) => x.id === del.dataset.del) || { id: del.dataset.del };
      try { await store.delReview(rv); toast(t("deleted")); refresh(); } catch (err) { console.error(err); toast(t("error")); }
    }
  });
  $("detailBody").addEventListener("change", async (e) => {
    if (e.target.id !== "rvPhoto") return;
    const files = [...e.target.files];
    if (rvPhotos.length + files.length > 3) toast(t("rvTooMany"));
    const take = files.slice(0, 3 - rvPhotos.length);
    if (take.some(isHeic)) toast(t("converting"));
    let bad = 0;
    for (const f of take) {
      const blob = await resizeImage(f, DEMO ? 800 : 1400);
      if (!blob) { bad++; continue; }
      rvPhotos.push({ blob, url: URL.createObjectURL(blob) });
    }
    redrawRvPhotos();
    if (bad) toast(t("photoFail"));
  });
  // 记住正在写的回复，实时刷新时不丢 / keep the reply draft across live refreshes
  $("detailBody").addEventListener("input", (e) => {
    if (e.target.classList.contains("rp-name")) replyDraft.name = e.target.value;
    if (e.target.classList.contains("rp-body")) replyDraft.body = e.target.value;
  });
  $("detailBody").addEventListener("submit", async (e) => {
    if (e.target.classList.contains("reply-form")) {
      e.preventDefault();
      const f = e.target, name = f.querySelector(".rp-name").value.trim(), body = f.querySelector(".rp-body").value.trim();
      if (!name) return toast(t("needName"));
      if (!body) return toast(t("needReplyBody"));
      const btn = f.querySelector("[type=submit]"); btn.disabled = true;
      try {
        await store.addReply({ review_id: f.dataset.rid, name, body });
        try { localStorage.setItem(owner ? "bakery-owner-name-v2" : "bakery-name", name); } catch {}
        replyOpen = null; replyDraft = { name: "", body: "" }; toast(t("replied"));
        await refresh();
      } catch (err) { console.error(err); toast(t("error")); btn.disabled = false; }
      return;
    }
    if (e.target.id !== "reviewForm") return;
    e.preventDefault();
    const name = $("rName").value.trim(), body = $("rBody").value.trim();
    if (!myRating && !owner) return toast(t("needRating")); // 店主代录评价可不打星 / owner may enter unrated reviews
    if (!name) return toast(t("needName"));
    const btn = $("rSubmit"); btn.disabled = true;
    try {
      await store.addReview({ bread_id: openId, name, rating: myRating || null, body }, rvPhotos.map((p) => p.blob));
      try { localStorage.setItem("bakery-name", name); } catch {}
      rvPhotos.forEach((p) => URL.revokeObjectURL(p.url)); rvPhotos = [];
      $("rBody").value = ""; myRating = 0; toast(t("thanks"));
      await refresh();
    } catch (err) { console.error(err); toast(t("error")); btn.disabled = false; }
  });

  // 安装提示 / Install prompt (Android / desktop Chrome)
  let deferred = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; $("install").hidden = false; });
  $("install").onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $("install").hidden = true; };
}

async function setLang(l) {
  lang = l;
  try { localStorage.setItem("bakery-lang", lang); } catch {}
  if (lang === "zht") await loadConverter();
  applyLang(); if (store) renderGrid(); if ($("detail").open) openDetail(openId, true);
}

// 管理入口只在网址带 #admin 或已登录时显示 / Manage link shows only with #admin or when signed in
const adminView = () => owner || location.hash === "#admin";

function updateOwner() {
  $("newBread").hidden = !owner;
  $("loginBtn").textContent = owner ? t("logout") : t("login");
  $("loginBtn").hidden = !adminView();
  renderGrid();
  if (openId && $("detail").open) openDetail(openId, true);
}

/* ---------- 启动 / Start ---------- */
(async function start() {
  bind(); if (lang === "zht") await loadConverter(); applyLang();
  addEventListener("hashchange", () => { $("loginBtn").hidden = !adminView(); });
  $("demoNote").hidden = !DEMO;
  try { store = DEMO ? demoStore() : await supaStore(); }
  catch (e) { console.error(e); toast(t("loadFailed")); return; }
  owner = await store.session().catch(() => false);
  updateOwner();
  await refresh();
  let tmr; store.live(() => { clearTimeout(tmr); tmr = setTimeout(refresh, 400); });
  if (!DEMO && sb) sb.auth.onAuthStateChange((_ev, session) => { const o = !!session; if (o !== owner) { owner = o; updateOwner(); } });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
