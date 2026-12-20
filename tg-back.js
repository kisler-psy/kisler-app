/* Кнопка возврата в мини-приложение для сайта study.advicepsy.com.
   Подключается на Тильде одной строкой в HEAD. Вне Telegram ничего не делает. */
(function () {
  var APP = "https://kisler-psy.github.io/kisler-app/#materials";
  function goBack() {
    if (document.referrer.indexOf("kisler-psy.github.io") > -1 && history.length > 1) history.back();
    else location.href = APP;
  }
  function init() {
    var tg = window.Telegram && window.Telegram.WebApp;
    if (!tg || !tg.platform || tg.platform === "unknown") return;
    tg.ready();
    tg.BackButton.show();
    tg.BackButton.onClick(goBack);
    var add = function () {
      var b = document.createElement("a");
      b.href = "#";
      b.textContent = "← В приложение";
      b.onclick = function (e) { e.preventDefault(); goBack(); };
      b.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:99999;background:#2f6f62;color:#fff;" +
        "padding:10px 16px;border-radius:20px;font:600 14px/1.2 sans-serif;text-decoration:none;" +
        "box-shadow:0 2px 8px rgba(0,0,0,.25)";
      document.body.appendChild(b);
    };
    document.body ? add() : document.addEventListener("DOMContentLoaded", add);
  }
  if (!/tgWebAppPlatform=/.test(location.hash) && !sessionStorage.getItem("__telegram__initParams")) return;
  var s = document.createElement("script");
  s.src = "https://telegram.org/js/telegram-web-app.js";
  s.onload = init;
  document.head.appendChild(s);
})();
