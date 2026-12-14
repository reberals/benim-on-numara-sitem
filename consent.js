(function () {
  var KEY = "wmpp-consent-v1";
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  if (stored) return;

  var css = document.createElement("style");
  css.textContent =
    ".consent-bar{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;" +
    "background:#1f2b2d;color:#f4efe6;border-radius:16px;padding:14px 18px;box-shadow:0 12px 32px rgba(0,0,0,.28);font-size:.88rem;line-height:1.5;max-width:980px;margin:0 auto}" +
    ".consent-bar p{margin:0;flex:1 1 320px}" +
    ".consent-bar a{color:#f0c48a;text-decoration:underline}" +
    ".consent-actions{display:flex;gap:8px;flex-wrap:wrap}" +
    ".consent-actions button{font-family:inherit;font-size:.86rem;font-weight:600;padding:9px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#f4efe6;cursor:pointer}" +
    ".consent-actions button.accept{background:#b5532f;border-color:#b5532f}";
  document.head.appendChild(css);

  var bar = document.createElement("div");
  bar.className = "consent-bar";
  bar.setAttribute("role", "dialog");
  bar.setAttribute("aria-label", "Cookie notice");
  bar.innerHTML =
    "<p>This site uses essential browser storage for preferences and saved tools. No analytics or advertising cookies are active. " +
    'Read the <a href="./privacy.html">privacy policy</a>.</p>' +
    '<div class="consent-actions"><button type="button" class="decline">Essential only</button>' +
    '<button type="button" class="accept">Accept</button></div>';
  document.body.appendChild(bar);

  function close(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    bar.remove();
  }
  bar.querySelector(".accept").addEventListener("click", function () { close("all"); });
  bar.querySelector(".decline").addEventListener("click", function () { close("essential"); });
})();
