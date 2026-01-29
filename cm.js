<!-- ClickMagick (cole primeiro) -->
<script>
  window.clickmagick_cmc = {
    uid: '209794',
    hid: '2255770248',
    cmc_project: 'GlycoPezil',
    vid_info: 'on',
    log_action: '#clickhappynewday',
  };
</script>
<script src="//cdn.clkmc.com/cmc.js" async></script>

<!-- Propagação: UTMs + gclid + cid=[cmc_vid] em botões/links de checkout -->
<script>
(function () {
  const KEYS = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gclid"];

  function getCookie(name) {
    const m = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    return m ? decodeURIComponent(m[2]) : null;
  }

  function saveCookies() {
    const p = new URLSearchParams(window.location.search);
    KEYS.forEach(k => {
      const v = p.get(k);
      if (v) document.cookie = k + "=" + encodeURIComponent(v) + "; path=/; max-age=2592000";
    });
  }

  function buildParams() {
    const p = new URLSearchParams(window.location.search);
    const parts = [];

    // UTMs + gclid (prioriza querystring > cookie)
    KEYS.forEach(k => {
      const v = p.get(k) || getCookie(k);
      if (v) parts.push(k + "=" + encodeURIComponent(v));
    });

    // ClickMagick CID (sempre adiciona se ainda não existir)
    parts.push("cid=" + encodeURIComponent("[cmc_vid]"));

    return parts.join("&");
  }

  function shouldSkip(href) {
    return !href ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("javascript:");
  }

  function patchHref(href) {
    if (shouldSkip(href)) return href;

    // não duplica cid nem mexe se já tiver
    if (href.includes("cid=")) return href;

    const params = buildParams();
    if (!params) return href;

    return href + (href.includes("?") ? "&" : "?") + params;
  }

  function patchLink(a) {
    const href = a.getAttribute("href") || "";
    const newHref = patchHref(href);
    if (newHref !== href) a.setAttribute("href", newHref);
  }

  function patchAll() {
    // Elementor buttons + links em geral
    document.querySelectorAll("a.elementor-button-link, a[href]").forEach(a => {
      const href = a.getAttribute("href") || "";

      // Regra: só mexe em botões do Elementor ou links que parecem checkout
      const looksCheckout =
        a.classList.contains("elementor-button-link") ||
        /checkout|order|pay|cart|secure|clickbank|hotmart|stripe|pepper|digistore|buy/i.test(href);

      if (looksCheckout) patchLink(a);
    });
  }

  saveCookies();
  patchAll();

  // Garante na hora do clique (caso algo reescreva o href depois)
  document.addEventListener("click", function (e) {
    const a = e.target.closest("a");
    if (!a) return;
    patchLink(a);
  }, true);

  // Para botões que aparecem depois (VSL/player)
  const obs = new MutationObserver(patchAll);
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
</script>

<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-149ZDZ45K4"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-149ZDZ45K4');
</script>