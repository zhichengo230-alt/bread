// 配置文件 / Configuration
// 按 README 的步骤在 Supabase 建好项目后，把下面两项填上。
// 两项都留空时，网站以"示例模式"运行，数据只存在当前浏览器里。
window.BAKERY_CONFIG = {
  supabaseUrl: "https://wyqiftcfixhtbvypyjfs.supabase.co",      // 例如 https://abcdefgh.supabase.co
  supabaseAnonKey: "sb_publishable_r67AvRq1Z6LQY0hRzi7tyw_utYeyRc4",  // Supabase → Project Settings → API Keys → Publishable key（sb_publishable_ 开头；旧项目叫 anon public key）

  // 网站标题，可以随意改
  title:    { zh: "周之面包", zht: "周之麵包", en: "Congee Bread" },
  subtitle: { zh: "周之粥汁，不来得思", zht: "周之粥汁，不來得思", en: "Zhou’s bread, or congee broth, depending on how you hear it" },
  tagline:  { zh: "All you knead is Zhou", zht: "All you knead is Zhou", en: "All you knead is Zhou" }, // 标语，留空则不显示

  bucket: "bread-photos" // 照片存储桶名称，与 supabase.sql 保持一致
};
