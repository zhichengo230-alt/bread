# 周之面包 Congee Bread · 部署指南

一个可以“添加到主屏幕”的网页 App（PWA）：

- **你（烘焙师）**：登录后发布面包，每款可以放最多 8 张照片（第一张是封面），再写中英文名、出炉日期、标签和分栏介绍。也可以编辑、删除面包，或删掉不合适的评价。
- **分栏介绍**：分为原料、风味与口感、制作过程、推荐吃法、故事与心得五栏，中文和英文分开填写。原料每行写一种，显示成列表；制作过程每行写一步，自动编号。哪栏空着就不显示；某栏只写了一种语言时，切换到另一种语言也会显示这一版。
- **朋友**：打开链接就能看，不用注册，填个昵称就能打星、写评价。评价会马上显示。
- 界面有简体、繁体、英文三种，右上角切换。你的内容（面包名、介绍）用简体写，繁体界面会自动转换成繁体（台湾用字）；朋友的评价保持原样，不转换。

全部免费：网站放在 **GitHub Pages** 上，数据和照片存进 **Supabase**。整个设置大约需要 30 分钟。

---

## 第一步　建 Supabase 数据库（约 15 分钟）

1. 打开 <https://supabase.com>，用 GitHub 账号登录，点 **New project**。
   - Name：随意，如 `bread-journal`
   - Database Password：点 Generate 自动生成即可（之后用不到，但请存好）
   - Region：选离你近的，如 `East US (North Virginia)`
2. 等项目建好（1–2 分钟），左侧点 **SQL Editor** → **New query**。
3. 用文本编辑器打开本文件夹里的 `supabase.sql`，**把 `YOUR_EMAIL@example.com` 换成你自己的邮箱**，再把全部内容粘贴进去，点 **Run**。看到 `Success` 就说明成功了。
4. 创建你的登录账号：左侧 **Authentication** → **Users** → **Add user** → **Create new user**
   - 邮箱填**刚才写进 SQL 的同一个邮箱**，再设一个密码
   - 勾选 **Auto Confirm User**
5. 关闭公开注册：**Authentication** → **Sign In / Providers**（或 Settings），把 **Allow new users to sign up** 关掉，保存。
6. 拿到连接信息，复制两项：
   - **Project URL**，如 `https://abcdefgh.supabase.co`：在项目首页点 **Connect**，或 **Project Settings → Data API** 里能找到
   - **Publishable key**，以 `sb_publishable_` 开头：在 **Project Settings → API Keys** 里（旧项目叫 anon public key，以 `eyJ` 开头，两种都能用）
7. 用文本编辑器打开 `config.js`，把这两项分别填进 `supabaseUrl` 和 `supabaseAnonKey` 的引号里。想改网站标题的话，也在这个文件里改。

> Publishable key（anon key）本来就是公开用的，放进网页没问题；真正的权限由第 3 步的访问规则控制：只有你的邮箱能发布和删除，其他人只能看和写评价。

## 第二步　放到 GitHub Pages（约 10 分钟）

1. 登录 GitHub，右上角 **+** → **New repository**
   - Repository name：如 `bread`（网址会是 `https://你的用户名.github.io/bread/`）
   - 选 **Public**，点 **Create repository**
2. 在新仓库页面点 **uploading an existing file**，把本文件夹里的**所有文件和 `icons` 文件夹**拖进去（`README.md` 和 `supabase.sql` 传不传都行），点 **Commit changes**。
3. 进入仓库的 **Settings** → **Pages**：
   - Source 选 **Deploy from a branch**
   - Branch 选 **main**，文件夹选 **/ (root)**，点 **Save**
4. 等 1–2 分钟，刷新这个页面，顶部会出现网址。打开它就是你的面包日记。

## 第三步　开始使用

- **发布面包**：在网址后面加上 `#admin` 打开，例如 `https://你的用户名.github.io/bread/#admin`。页面最底部会出现 **管理入口**，点它，再输入第一步第 4 小步设的邮箱和密码，顶部就会出现 **＋ 发布新面包**。建议把这个带 `#admin` 的网址存成书签。
  - 朋友打开的普通网址不会显示管理入口，他们不用登录也能看、能写评价。
  - 登录一次以后，这台设备会一直保持登录，直到你点“退出登录”。
- **分享给朋友**：把不带 `#admin` 的普通网址发给他们，比如发到微信。
- **介绍怎么写**：编辑页“介绍”右边有 中文 / English 切换，分别填两种语言。
- **装到手机上**：
  - iPhone：用 Safari 打开 → 分享按钮 → **添加到主屏幕**
  - Android：用 Chrome 打开 → 菜单 → **安装应用 / 添加到主屏幕**
- **删除评价**：登录后，每条评价旁边都会出现“删除”。
- **代朋友录入评价**：朋友是私下发给你的评价，可以由你登录后在评价框里录入，名字写朋友的称呼。想让中英文界面显示不同的名字，就写成“神秘食客 / Mystery Diner”（斜杠两边各空一格）。登录状态下可以不打星，没有星级的评价不计入平均分。
- **原料分组**：在“原料”栏里单独一行写【巧克力面团】（英文版写 `# Chocolate dough`），这一行会显示成小标题。
- **第一款面包**：`sample/first-bread.md` 里是黑巧克力漩涡面包的全部文字，照片也在 `sample/` 里，部署后照着复制粘贴即可。
- **改标题**：`config.js` 里的 `zh` / `zht` / `en` 分别是简体、繁体、英文版的文字。

## 以后修改网站

- 在 GitHub 仓库里点开要改的文件，点铅笔图标修改，再 Commit。
- 改完以后，把 `sw.js` 第一行的 `bakery-v1` 改成 `bakery-v2`（下次 v3，依次往上加），这样朋友手机上装好的版本才会更新。

## 需要知道的几点

- **Supabase 免费版**：如果大约一周内完全没有人访问，项目会被暂停，网站会显示“连不上数据库”。登录 Supabase 后台点 **Restore** 就能恢复，数据不会丢。
- **免费额度**：数据库 500 MB、照片存储 1 GB。照片上传前会自动压缩到长边 1600 像素（每张约 200–400 KB）。按每款 8 张计，也能放几百款面包。
- **评价不审核**：任何拿到链接的人都能写评价。如果链接被传到陌生人那里、出现垃圾评价，你可以登录后逐条删除。
- **示例模式**：`config.js` 里两项都还空着的时候，网站会以示例模式运行，数据只存在当前浏览器里，方便你先看看效果。

## 文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构 |
| `style.css` | 样式（会跟随手机自动切换深色模式） |
| `app.js` | 全部功能逻辑 |
| `config.js` | **你需要填写的配置** |
| `sw.js` | 离线缓存，让它像 App 一样能装到桌面 |
| `manifest.webmanifest` | App 名称、图标、颜色 |
| `icons/` | App 图标 |
| `vendor/` | 简繁转换工具（OpenCC，开源），只有切到繁体时才加载 |
| `supabase.sql` | 建数据库用的脚本，只运行一次 |
