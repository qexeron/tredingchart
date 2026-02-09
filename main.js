const splash = document.getElementById("splash");
const tv = document.getElementById("tv-container");

function hideSplash() {
  tv.classList.add("ready");
  splash.classList.add("hide");
  setTimeout(() => splash.remove(), 900);
}

function waitForChart(timeoutMs = 12000) {
  const start = Date.now();
  (function check() {
    if (tv.querySelector("iframe")) {
      hideSplash();
      return;
    }
    if (Date.now() - start < timeoutMs) {
      requestAnimationFrame(check);
    } else {
      // juda sekin bo'lsa ham splash ketaversin
      hideSplash();
    }
  })();
}

window.addEventListener("load", () => {
  if (typeof TradingView === "undefined") return;

  new TradingView.widget({
    container_id: "tv-container",
    width: "100%",
    height: "100%",
    symbol: "BINANCE:BTCUSDT",
    interval: "15",
    timezone: "Asia/Tashkent",
    theme: "dark",
    style: "1",
    locale: "en",

    toolbar_bg: "#131722",
    enable_publishing: false,
    allow_symbol_change: true,
    hide_side_toolbar: false,
    withdateranges: true,

    details: true,
    hotlist: true,
    calendar: true,

    watchlist: [
      "BINANCE:BTCUSDT",
      "BINANCE:ETHUSDT",
      "BINANCE:BNBUSDT",
      "BINANCE:SOLUSDT"
    ]
  });

  // chart iframe chiqqanda splash yopiladi
  waitForChart(12000);
});
