Cloudflare Pages 免费上传步骤
============================

准备：
1. 下载并解压 Chapter-11-Motion-Quest-Cloudflare-Pages.zip。
2. 解压后应看到 index.html、style.css、app.js 三个主要文件。

上传：
1. 登录 https://dash.cloudflare.com/
2. 左边选择 Workers & Pages。
3. 点击 Create application（创建应用）。
4. 选择 Pages。
5. 选择 Upload assets / Direct Upload（直接上传）。
6. Project name 填：chapter-11-motion-quest
   若名称已被使用，可填：form4-science-motion-quest
7. 把解压后的整个文件夹拖入上传框。重要：index.html 必须位于最外层。
8. 点击 Deploy site。

完成：
Cloudflare 会提供类似以下的免费网址：
https://chapter-11-motion-quest.pages.dev

网址中不会出现 alison 或 darkgeneration77。

以后更新：
Workers & Pages → 选择该项目 → Create deployment / Upload new version → 再次上传新文件。

常见问题：
- 如果首页显示 404：通常是上传了外层压缩包或 index.html 不在最外层。请解压后上传包含 index.html 的文件夹。
- 如果项目名称已被使用：换一个英文名称即可，最终网址会跟随该名称。
- 此网站不需要数据库、环境变量或付费套餐。
