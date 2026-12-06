<!-- SPDX-License-Identifier: CC-BY-SA-4.0 · LLM 前端技能图鉴 · 引文见 NOTICE -->

# perf（11 条）

## 先用占位图给出预览  
`IMO-03` · suggestion · judgment · image-optimization p.35 / The Humble img Element

慢网络下可以用内联 SVG 或低质量占位图先给出近似预览，等完整图片就绪再替换。用户感知的首屏速度会明显好转。

**体征**：首屏大图加载时一片空白或灰块；LQIP 占位与最终图尺寸/构图不一致，替换时跳动；占位图本身就有几十 KB。

**修复**：用内联 SVG（形状/主色）或极小的 LQIP 做占位，尺寸与最终图一致；图片就绪后淡入替换，避免布局位移。


## 首屏之外才懒加载  
`IMO-06` · suggestion · judgment · image-optimization p.106 / Measuring Image Performance

首屏之外的图片，用户当下看不到，不该进入首次加载；改成懒加载可以加快页面加载并缩短可交互时间。

**体征**：长列表页首屏加载了几十张头像；瀑布流一进页面就把所有图片排队下载；首次加载的图片数远多于可视区。

**修复**：首屏外的 `<img>` 加 `loading="lazy"`（原生），或用 Intersection Observer 控制；长列表配合虚拟滚动。


## 按像素密度供图  
`IMO-08` · suggestion · judgment · image-optimization p.228 / Responsive Images

用 `srcset` 按设备像素比提供多份图源：支持高分屏的设备拿到完整分辨率，不会因此变清晰的设备则不多传字节。

**体征**：只有一份图源；2x 屏拿到的还是 1x 图（发虚）；或者反过来所有人都拿 2x（多传一倍字节）。

**修复**：同一张图给 `1x` 与 `2x` 两档（必要时 `3x`），用 `srcset="a.png 1x, a@2x.png 2x"`；`src` 保留 1x 作为兜底。


## 版本化的资源才能长缓存  
`IMO-10` · suggestion · judgment · image-optimization p.261 / Caching and Preloading

带版本号（文件名含 hash）的图片可以设置长 `max-age`（如一年）；未被版本化的资源必须给较短的缓存时长。两者不能同时省略。

**体征**：所有资源统一 `max-age=3600`（既不敢长缓存、又频繁回源）；或者反过来 `max-age=31536000` 却没有版本化，改图不生效。

**修复**：构建期给静态资源加内容 hash，配 `immutable` 长缓存；HTML 入口本身短缓存或不缓存，让它指向新文件名。


## 静态图可以离线缓存  
`IMO-12` · suggestion · judgment · image-optimization p.272 / Caching and Preloading

用 Service Worker 在安装阶段把 logo、插图、首屏主图这类静态图缓存到本地；后续访问直接从本地取，不必回源。

**体征**：每次访问都重新请求同一批 logo 与插图；弱网下首屏图片迟迟不出；PWA 离线打开没有图。

**修复**：在 SW 的 `install` 阶段预缓存关键静态图；对内容图用「先缓存后网络」或「网络优先、超时回退缓存」策略；版本变更时清理旧缓存。


## 首屏大图按 LCP 元素对待  
`IMO-17` · suggestion · render · image-optimization p.469 / Core Web Vitals

首屏头图、商品主图这类「用户立刻看到的最大元素」通常就是 LCP 元素，不要把它当普通图片随意放大图：优先压缩、提供现代格式与响应式版本；若它对内容没有价值，直接删掉。

**体征**：首屏 hero 图 2MB 未压缩；同屏还有三张更大的装饰图抢优先级；LCP 元素是一张装饰性插图。

**修复**：先测出 LCP 元素是哪一个，再对它单独优化：预加载 + `fetchpriority="high"` + 现代格式 + 正确尺寸；装饰性大图降级或删除。


## 按渲染尺寸出图  
`IMO-05` · constraint · render · image-optimization p.105 / Measuring Image Performance

交付的图片要按实际渲染尺寸（把设备像素比算进去）裁切与压缩。渲染尺寸比实际图片小到 25KB 以上，就判为尺寸不合规。

**体征**：列表缩略图用的是一张 2000px 的详情图；移动端加载桌面图；`src` 只有一个尺寸、没有 `srcset`。

**修复**：按渲染宽度 × DPR 生成候选图，用 `srcset`/`sizes` 让浏览器自选；同时提供现代格式（AVIF/WebP）以进一步降体积。


## 不向用户发送超尺寸图片  
`IMO-07` · constraint · render · image-optimization p.237 / Responsive Images

不要向用户发送比其屏幕上实际渲染版本更大的图片。多出来的像素不会让画面更清晰，只是多下载、多解码、多占内存。

**体征**：列表缩略图直接引用原图；同一个 `src` 服务所有断点；图片文件比显示区域大三四倍。

**修复**：按渲染宽度 × DPR 生成候选集，用 `srcset`/`sizes` 让浏览器选；服务端或 CDN 支持按参数缩放时，把尺寸交给 URL 参数而不是前端 CSS。


## 别用时间戳破缓存  
`IMO-11` · constraint · judgment · image-optimization p.268 / Caching and Preloading

不要在图片 URL 上追加时间戳来强制更新。那样改的是缓存键：用户拿到了新版本，却从此命中不了缓存。

**体征**：图片地址形如 `logo.png?t=1699999999`；每次发布所有图片 URL 都变；回头客的图片请求依然全是 200 而不是 304/缓存命中。

**修复**：用文件名版本化（`logo.4f2a1b.png`）或构建期 revving：内容变则文件名变，不变则 URL 不变，配长缓存头。


## 首屏图不许懒加载  
`IMO-13` · constraint · judgment · image-optimization p.294 / Lazy-Loading Offscreen Images

不要懒加载首屏主图或关键图。只对首屏之外、需要滚动才会出现的图片做懒加载。

**体征**：首屏 hero 图带 `loading="lazy"`；折线以下的图片与首屏图同样处理；LCP 元素是图片但请求发起时间明显偏晚。

**修复**：首屏图片用默认的立即加载（必要时配 `fetchpriority="high"` 与预加载），只给首屏外图片加 `loading="lazy"`。


## LCP 预算 2.5 秒  
`IMO-18` · constraint · render · image-optimization p.465 / Optimize Images for Core Web Vitals

把 LCP 当硬预算：首屏最大内容必须在页面开始加载后的 2.5 秒内绘制。首屏图片的加载与渲染不能靠「晚点再加载」来赌。

**体征**：移动端 4G 下 LCP 4.5 秒；hero 图在布局后才发起请求；LCP 元素被懒加载或被 CSS 背景图承载。

**修复**：识别 LCP 元素后单独优化：预加载、`fetchpriority="high"`、现代格式、按渲染尺寸出图；非图片的 LCP 则优化字体与关键 CSS。

