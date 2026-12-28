---
title: Gemini 订阅充值与 Cookie 导出教程
description: 使用浏览器插件导出 Google 登录 Cookie 并完成 Gemini（Google One AI）CDK 自助充值的完整图文步骤。
pageClass: appeal-guide-page
---

<div class="guide-eyebrow">自助充值 · Google One AI（Gemini）</div>

# Gemini 订阅充值与 Cookie 导出教程

<p class="guide-lead">给自己的 Google 账号充值 Gemini 会员（Google AI Plus / Pro / Ultra）时，不需要把账号密码交出来。只要在电脑浏览器里装好专用导出插件，花一分钟导出当前登录态，贴回兑换页就能自动完成开通。</p>

<div class="guide-facts" role="list" aria-label="充值准备要点">
  <div role="listitem">
    <strong>电脑端</strong>
    <span>Chrome 或 Edge 120+</span>
  </div>
  <div role="listitem">
    <strong>免密充值</strong>
    <span>只收 Cookie，不收密码</span>
  </div>
  <div role="listitem">
    <strong>自动关续费</strong>
    <span>开通后下期不会自动扣款</span>
  </div>
</div>

::: warning 动手前先确认三件事
1. **必须用电脑操作**：手机和平板浏览器装不了桌面扩展，请用电脑上的 Chrome 或 Edge（浏览器版本 120 及以上）。
2. **账号当前不能有生效中的付费会员**：目标 Google 账号需要处于免费状态。如果号上已经有还没到期的 Google One AI 会员，或者加入了别人的 Google 家庭组共享会员，不可充值。
3. **不要用无痕窗口导完就关**：无痕窗口一旦关闭，里面的 Google 登录态会立刻销毁，刚导出来的文件当场就会失效。请直接在正常浏览器窗口里登录操作。
:::

<nav class="guide-jump-nav" aria-label="页面快速导航">
  <a href="#第一步-校验卡密并下载插件">
    <span>01</span>
    <strong>下载插件</strong>
    <small>在兑换页校验卡密后获取压缩包</small>
  </a>
  <a href="#第二步-解压并安装到浏览器">
    <span>02</span>
    <strong>安装扩展</strong>
    <small>开启开发者模式并加载文件夹</small>
  </a>
  <a href="#第三步-同步登录态并导出-cookie">
    <span>03</span>
    <strong>导出 Cookie</strong>
    <small>看懂插件三种提示并一键导出</small>
  </a>
  <a href="#第四步-上传提交并核对邮箱">
    <span>04</span>
    <strong>提交充值</strong>
    <small>确认目标邮箱，等 1 到 3 分钟完成</small>
  </a>
</nav>

## 第一步：校验卡密并下载插件

打开 [CDK 兑换中心](https://cdk.ccttt99.com)，把你买到的卡密贴进“CDK 卡密”输入框，点右边的“校验卡密”。

卡密校验通过后，页面会出现绿色的“卡密已验证”提示条，下方同时展开“Google 登录 Cookie（JSON）”区域。点标题旁边的 **“如何获取？”**，在弹出的说明窗口第 1 步里点击 **“Google Cookie 导出助手”**([下载地址](https://cdk.ccttt99.com/downloads/google-cookie.zip))，把 `google-cookie.zip` 下载到电脑上。

![校验卡密后在引导弹窗中下载 Google Cookie 导出助手](./images/01-verify-and-download.png)

<p class="guide-image-caption">先校验卡密，再点“如何获取？”下载 <code>google-cookie.zip</code> 插件包。</p>

## 第二步：解压并安装到浏览器

这一步最容易卡住的地方只有一个：**下载下来的是 `.zip` 压缩包，浏览器不能直接读取压缩包，必须先解压成普通文件夹。**

1. 找到刚下载的 `google-cookie.zip`，Windows 用户右键选“全部解压缩”，macOS 用户直接双击解压，得到一个名为 `google-cookie` 的文件夹（点进去应该能直接看到 `manifest.json`）。
2. 在 Chrome 地址栏输入 `chrome://extensions` 并回车（如果你用 Edge，输入 `edge://extensions` 效果一样）。
3. 打开页面右上角的 **“开发者模式”** 开关（Edge 的这个开关通常在页面左侧栏）。
4. 点左上角新出现的 **“加载已解压的扩展程序”**，选中刚才解压出来的 `google-cookie` 文件夹。

![在 Chrome 扩展管理页开启开发者模式并加载解压后的文件夹](./images/02-chrome-extensions.png)

<p class="guide-image-caption">按图中 1 → 2 → 3 顺序操作，选文件夹时一定要选到含 <code>manifest.json</code> 的那一层。</p>

装好以后，建议点一下浏览器地址栏右侧的“拼图”图标，把“Google Cookie 导出助手”旁边的图钉点亮。这样它的蓝色 `G` 图标就会固定在工具栏上，下一步随手就能点开。

## 第三步：同步登录态并导出 Cookie

在**同一个浏览器**里登录你打算充值的 Google 账号。如果你平时在浏览器里同时登着工作号、小号好几个 Google 账号，点开插件后先看一眼顶部显示的邮箱对不对；不对的话点旁边的 **“切换账号”** 选到要充值的那个号。插件内部专门做了多账号会话隔离，只要顶部邮箱显示正确，就不会串号。

点击工具栏上的插件图标后，根据你账号平时的使用情况，一般会遇到下面三种画面之一：

![Google Cookie 导出助手的三种常见状态对照](./images/03-plugin-states.png)

<p class="guide-image-caption">对照你弹窗里看到的标题操作，最省事的是在“已就绪”状态下直接点“复制 JSON”。</p>

- **看到“会话需要同步”**：绝大多数人第一次打开都是这个状态，原因是浏览器里虽然登了 Google，但最近没访问过 Google Play 或 Google 付款中心，缺了支付相关的 Cookie。不用自己去输网址，直接点绿色的 **“一键同步并自动导出”**，插件会自动在后台打开两个页面补齐会话，完成后图标上会亮起 `✓` 并自动把 JSON 文件存进下载目录。
- **看到“已就绪”**：说明 Play 会话、核心 SID 和 Payments 三项检查都已经通过了。这时候直接点右下角的 **“复制 JSON”** 最省心，连文件都不用去找；如果你想留存文件上传，点 **“下载 JSON”** 也可以，文件默认保存在系统“下载”目录下的 `google_cookies/你的邮箱_cookies.json` 子文件夹里。
- **看到“Payments 需要身份验证”或“登录已失效”**：说明 Google 付款中心要求确认一次本人密码。点 **“前往验证”**，在新打开的 Google 官方页面输入密码通过验证后，插件同样会自动完成导出。

::: danger 保管好导出的 Cookie
导出的 JSON 内容相当于你账号当前的登录凭证。除了粘贴到兑换页提交充值之外，不要把它发给任何人，也不要截图发到微信群、QQ 群或论坛里。充完之后顺手把本地下载的 `xxx_cookies.json` 删掉最稳妥。
:::

## 第四步：上传提交并核对邮箱

拿到 Cookie 后回到兑换中心页面。要是你刚才点的是“复制 JSON”，直接点一下“Google 登录 Cookie（JSON）”大输入框，按 `Ctrl + V`（macOS 按 `Command + V`）整段粘贴进去就行；要是下载了文件，点输入框上方的“上传导出的 cookies 文件”（也可以直接把文件拖到按钮旁边），去 `下载/google_cookies/` 目录里选中 `你的邮箱_cookies.json`，看到 `已读取：xxx_cookies.json` 就说明读进去了。

接着点底部的 **“确认账号并提交兑换”**。系统会先花几秒钟核对登录态和订阅资格，这一步是只读检查，就算填错了也不会扣掉你的卡密。

![核对确认充值信息弹窗中的目标邮箱](./images/04-upload-and-confirm.png)

<p class="guide-image-caption">确认弹窗里重点核对“充值账号”一栏的邮箱，无误后再点“确认充值”。</p>

弹出“确认充值信息”窗口后，**重点看一眼“充值账号”那一栏显示的邮箱是不是你要充的号**。核对无误后点“确认充值”，页面会进入自动充值状态，整个过程通常在 1 到 3 分钟内完成。

::: warning 充值进行中千万别点“退出登录”
等待充值的这几分钟里，关掉插件小弹窗没关系，但**千万不要在浏览器里手动退出这个 Google 账号**。一旦点退出，Google 服务器会立刻注销你刚才导出的那套 Cookie，后台正在执行的开通流程就会中途失败。
:::

## 常见问题排查

### 1. 加载插件时提示“清单文件缺失或不可读（Manifest file is missing or unreadable）”

两个常见原因：一是没有解压就直接去选了 `.zip` 文件；二是部分解压软件解压时多套了一层同名外层文件夹（变成了 `google-cookie/google-cookie/manifest.json`）。往里再点一层，选中直接包含 `manifest.json` 的那个文件夹即可。

### 2. 点了下载，但在“下载”文件夹里死活找不到 JSON 文件

为了不把你的下载目录弄乱，插件专门建了一个名为 `google_cookies` 的子文件夹，完整路径是 `下载/google_cookies/你的邮箱_cookies.json`。如果还是懒得翻目录，直接再点一下浏览器右上角的插件图标，点 **“复制 JSON”** 回网页粘贴，效果完全一样。

### 3. 提交时提示“不支持账号密码登录”或“Cookie JSON 格式不正确”

平台不接受 `邮箱----密码` 这类账密格式；另外如果你手动打开 JSON 文件复制时漏掉了开头或结尾的大括号 `}`，也会报 JSON 格式错误。重新用插件上的“复制 JSON”按钮整段复制，或者直接把 `.json` 文件拖进上传框就能解决。

### 4. 提交时提示“登录凭证无效或已过期”

通常是导出文件放太久了、导出后在浏览器里退过账号，或者用了无痕模式导完顺手把无痕窗口关了。卡密此时没有被消耗，回到普通浏览器窗口重新确认 Google 在线，点插件右上角的“刷新”再重新复制提交一次就行。

### 5. 提示“该账号已订阅 ...，请核对账号状态”

说明这个 Google 号目前已经有正在生效的付费套餐，不能重复叠加开通。卡密依然是未使用的有效状态，你可以换一个免费的 Google 账号提交，或者等原订阅彻底到期后再充。

### 6. 充值成功后，去哪里看会员有没有到账？

页面显示“充值成功”后，直接打开 [gemini.google.com](https://gemini.google.com) 或 [one.google.com](https://one.google.com) 刷新页面，就能看到新的会员标识和云空间额度了。
