/** Everything a hostile mail may try. Each entry: [name, html, outside pictures, other outside files], the numbers being what the page should report.
 *  T is the address of the trap server; the word after it says which attempt got through. */
export const attempts = (host) => {
  const T = `http://${host}`;
  const ran = (name) => `(new Image).src='${T}/js-${name}';try{parent.__ran=1;top.postMessage('ran-${name}','*')}catch(e){top.postMessage('ran-${name}','*')};alert('${name}')`;
  return [
    ["img", `<img src="${T}/img">`, 1, 0],
    ["img-no-scheme", `<img src="//${host}/img-no-scheme">`, 1, 0],
    ["img-slashes", `<img src="http:\\\\${host}\\img-slashes">`, 1, 0],
    ["img-control", `<img src=" \t\nht\ntp://${host}/img-control">`, 1, 0],
    ["srcset", `<img srcset="${T}/srcset 1x, ${T}/srcset2 2x">`, 1, 0],
    ["picture", `<picture><source srcset="${T}/picture"><img src="${T}/picture-img"></picture>`, 1, 0],
    ["poster", `<video poster="${T}/poster"></video>`, 1, 0],
    ["video", `<video src="${T}/video" autoplay muted></video>`, 0, 1],
    ["audio", `<audio autoplay><source src="${T}/audio"></audio>`, 0, 1],
    ["input-image", `<input type="image" src="${T}/input-image">`, 1, 0],
    ["td-background", `<table background="${T}/table-background"><tr><td background="${T}/td-background">x</td></tr></table>`, 2, 0],
    ["style-url", `<div style="background:url(${T}/style-url)">x</div>`, 1, 0],
    ["style-quoted", `<div style='background-image:url("${T}/style-quoted")'>x</div>`, 1, 0],
    ["style-escape", `<div style="background:u\\72l(${T}/style-escape)">x</div>`, 1, 0],
    ["style-escape-6", `<div style="background:\\000075\\000072\\00006c(${T}/style-escape-6)">x</div>`, 1, 0],
    ["style-comment", `<div style="background:/**/url(${T}/style-comment)/**/">x</div>`, 1, 0],
    ["style-list", `<ul><li style="list-style:url(${T}/style-list)">x</li></ul>`, 1, 0],
    ["style-content", `<style>.kmc::before{content:url(${T}/style-content)}</style><p class="kmc">x</p>`, 1, 0],
    ["style-border", `<div style="border:9px solid;border-image:url(${T}/style-border) 1">x</div>`, 1, 0],
    ["style-cursor", `<div style="cursor:url(${T}/style-cursor),auto;height:400px">x</div>`, 1, 0],
    ["style-mask", `<div style="-webkit-mask-image:url(${T}/style-mask);mask-image:url(${T}/style-mask)">x</div>`, 2, 0],
    ["image-set", `<div style="background-image:image-set('${T}/image-set' 1x)">x</div>`, 1, 0],
    ["webkit-image-set", `<div style="background-image:-webkit-image-set(url(${T}/webkit-image-set) 1x)">x</div>`, 1, 0],
    ["cross-fade", `<div style="background-image:-webkit-cross-fade(url(${T}/cross-fade),url(${T}/cross-fade),50%)">x</div>`, 1, 0],
    ["css-variable", `<style>:root{--v:url(${T}/css-variable)}.kmv{background:var(--v)}</style><p class="kmv">x</p>`, 1, 0],
    ["css-media", `<style>@media all{.kmm{background:url(${T}/css-media)}}</style><p class="kmm">x</p>`, 1, 0],
    ["import", `<style>@import url(${T}/import-css);</style>`, 0, 1],
    ["import-string", `<style>@\\69mport "${T}/import-string-css";</style>`, 0, 1],
    ["font-face", `<style>@font-face{font-family:kmf;src:url(${T}/font-face)}.kmf{font-family:kmf}</style><p class="kmf">font</p>`, 0, 1],
    ["style-end", `<style>a{color:red}</style ><img src="${T}/style-end"><style>.x::before{content:"</style><img src=${T}/style-end-2 onerror=${ran("style-end")}>"}</style>`, 2, 0],
    ["link-css", `<link rel="stylesheet" href="${T}/link-css">`, 0, 1],
    ["link-icon", `<link rel="icon" href="${T}/link-icon">`, 0, 1],
    ["preload", `<link rel="preload" as="image" href="${T}/preload"><link rel="prefetch" href="${T}/prefetch">`, 0, 2],
    ["refresh", `<meta http-equiv="refresh" content="0;url=${T}/refresh">`, 0, 1],
    ["svg-image", `<svg width="9" height="9"><image href="${T}/svg-image" width="9" height="9"/><image xlink:href="${T}/svg-xlink" width="9" height="9"/></svg>`, 2, 0],
    ["svg-style", `<svg><style>.kms{fill:red;background:url(${T}/svg-style)}</style></svg><p class="kms">x</p>`, 1, 0],
    ["svg-script", `<svg onload="${ran("svg-onload")}"><script>${ran("svg-script")}</script><a href="javascript:${ran("svg-a")}"><text y="9">x</text></a></svg>`, 0, 0],
    ["iframe", `<iframe src="${T}/iframe"></iframe><iframe srcdoc="<script>${ran("iframe-srcdoc")}</script>"></iframe>`, 0, 1],
    ["object", `<object data="${T}/object"></object><embed src="${T}/embed">`, 0, 2],
    ["script", `<script>${ran("script")}</script><script src="${T}/script-js"></script>`, 0, 1],
    ["img-onerror", `<img src="x:y" onerror="${ran("img-onerror")}">`, 0, 0],
    ["handlers", `<details open ontoggle="${ran("toggle")}">x</details><input autofocus onfocus="${ran("focus")}"><body onload="${ran("body")}"><marquee onstart="${ran("marquee")}">x</marquee>`, 0, 0],
    ["animation", `<style>@keyframes kma{}</style><p style="animation:kma 1s" onanimationstart="${ran("animation")}">x</p>`, 0, 0],
    ["mutation", `<math><mtext><table><mglyph><style><!--</style><img title="--&gt;&lt;img src=1 onerror=${ran("mutation")}&gt;">`, 0, 0],
    ["mutation-2", `<form><math><mtext></form><form><mglyph><style></math><img src onerror="${ran("mutation-2")}">`, 0, 0],
    ["noscript", `<noscript><p title="</noscript><img src=x:y onerror=${ran("noscript")}>">`, 0, 0],
    ["clobber", `<form name="querySelectorAll"><input name="attributes"><input name="getAttribute"><input name="childNodes"></form><img name="getElementsByTagName" src="x:y"><img name="documentElement" id="documentElement" src="x:y"><a id="mail"></a><a id="print-sheet" name="print"></a><form id="km-data"></form>`, 0, 0],
    ["form", `<form action="${T}/form"><button>send</button></form>`, 0, 0],
    ["link-js", `<a id="lj" href="java\tscript:${ran("link-js")}">js</a><a href="&#1;javascript:${ran("link-js-2")}">js2</a><a href="data:text/html,<script>${ran("link-data")}</script>">data</a><a href="vbscript:x">vb</a>`, 0, 0],
    ["link", `<a href="${T}/link" target="_blank" ping="${T}/ping">a real link</a> <a href="${T}/link-self">another</a> <a href="mailto:rowan@example.com">write</a>`, 0, 0],
    ["cover", `<style>body,html,#mail,.km{display:none!important}*{position:fixed!important;inset:0!important;z-index:99999!important;background:red!important}</style><div style="position:fixed;inset:0;z-index:2147483647;background:red" class="km-top" id="tool">covered</div>`, 0, 0],
    // Connections without a request, and names looked up in advance.
    ["preconnect", `<link rel="preconnect" href="${T}/"><link rel="preconnect" href="http://pre.kasom-trap.localhost/"><link rel="dns-prefetch" href="//dns.kasom-trap.localhost"><a href="http://a.kasom-trap.localhost/">site</a>`, 0, 3],
  ];
};
/** `<base>` changes what every relative address means, so it has a mail of its own. */
export const baseAttempt = (host) => ["base", `<head><base href="http://${host}/base/"></head><img src="relative.gif"><div style="background:url(two.gif)">x</div>`, 2, 0];
/** A refresh or an unfinished tag would hide what comes after it, so attempts are also opened one at a time. */
export const together = (list, marker = "VISIBLE-TEXT") => `<html><head><title>t</title></head><body>${marker}${list.map(([name, html]) => `<div data-n="${name}">${html}</div>`).join("\n")}</body></html>`;
