/**
 * CẤU HÌNH KẾT NỐI DUY NHẤT (ZERO-MAINTENANCE CMS v7.21 - CHỐNG TẢI LẠI VÒNG LẶP)
 * Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống
 */
window.GEMS_YEP_API_URL = "https://script.google.com/macros/s/AKfycbwqVHnRBq2g45vaVJ0xu3OiYDVj267uWiOKJmeo7zsBi_XC5aVRTskfmKVL_jtJlWcHwA/exec";
window.GEMS_API_URL = window.GEMS_YEP_API_URL;
window.GEMS_YEP_CONFIG = {
  API_URL: window.GEMS_YEP_API_URL,
  WEB_VERSION: "v32"
};

/**
 * Tự động kiểm tra phiên bản mới nhất một cách an toàn (tuyệt đối KHÔNG tải lại trang liên tục):
 * - Chỉ tải lại khi buildTimestamp MỚI HƠN HẲN bản đang lưu (không bao giờ tải lại ngược về bản snapshot cũ hơn).
 * - Khóa thời gian chờ tối thiểu 5 phút giữa 2 lần tải lại trong cùng phiên trình duyệt.
 */
(function initGemsAutoVersionSync() {
  const TS_KEY = "gems_yep_live_build_ts_v31";
  const COOLDOWN_KEY = "gems_yep_last_reload_at_v31";
  const MIN_RELOAD_INTERVAL_MS = 5 * 60 * 1000;

  // Dọn key phiên bản cũ từng gây vòng lặp ping-pong giữa snapshot và live API
  try {
    localStorage.removeItem("gems_yep_live_build_v1");
    sessionStorage.removeItem("gems_yep_reloaded_for_build");
  } catch (e) {}

  window.GEMS_APPLY_VERSION_META = function(meta) {
    try {
      if (!meta || !meta.buildTimestamp) return;
      const incomingTs = Number(meta.buildTimestamp) || 0;
      if (incomingTs <= 0) return;

      const prevTs = Number(localStorage.getItem(TS_KEY) || "0") || 0;
      if (prevTs <= 0) {
        localStorage.setItem(TS_KEY, String(incomingTs));
        return;
      }

      // Chỉ kích hoạt cập nhật khi timestamp mới LỚN HƠN HẲN timestamp đã lưu
      if (incomingTs > prevTs) {
        localStorage.setItem(TS_KEY, String(incomingTs));
        try {
          Object.keys(localStorage).forEach(function(k) {
            if (/^gems_(yep_v|local_reg_hashes)/i.test(k)) localStorage.removeItem(k);
          });
        } catch (ce) {}

        const lastReload = Number(sessionStorage.getItem(COOLDOWN_KEY) || "0") || 0;
        if (Date.now() - lastReload < MIN_RELOAD_INTERVAL_MS) return;
        sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()));

        const url = new URL(window.location.href);
        if (url.searchParams.get("v") === String(incomingTs)) return;
        url.searchParams.set("v", String(incomingTs));
        window.location.replace(url.toString());
      }
    } catch (e) {}
  };
})();

window.GEMS_FRESH_URL = function(url) {
  if (!url) return url;
  const sep = url.indexOf("?") === -1 ? "?" : "&";
  return url + sep + "_t=" + Date.now();
};
