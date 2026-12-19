/**
 * CẤU HÌNH KẾT NỐI DUY NHẤT (ZERO-MAINTENANCE CMS v34 - TẮT TRIỆT ĐỂ TẢI LẠI TRANG TỰ ĐỘNG)
 * Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống
 */
window.GEMS_YEP_API_URL = "https://script.google.com/macros/s/AKfycbwSEsxAcR2HFc0pbPs4wY-h8_m2v2dvMbd9Z6taExmSs9XfblCA1L-NbVnjYt8563NAfQ/exec";
window.GEMS_API_URL = window.GEMS_YEP_API_URL;
window.GEMS_YEP_CONFIG = {
  API_URL: window.GEMS_YEP_API_URL,
  WEB_VERSION: "v34"
};

/**
 * Cơ chế đồng bộ phiên bản không tải lại trang (Zero-Reload Sync):
 * - Dữ liệu mới nhất đã được tải trực tiếp bằng fetch(..., { cache: 'no-store' }) + _t=Date.now() và cập nhật thẳng lên giao diện.
 * - Tuyệt đối KHÔNG gọi window.location.replace / window.location.reload hay gắn ?v=... gây lặp tải trang.
 * - Tự động làm sạch tham số ?v=... cũ trên thanh địa chỉ bằng history.replaceState (không tải lại trang).
 */
(function initGemsZeroReloadSync() {
  const TS_KEY = "gems_yep_live_build_ts_v33";

  // Dọn toàn bộ key cũ có thể gây xung đột cache
  try {
    localStorage.removeItem("gems_yep_live_build_v1");
    localStorage.removeItem("gems_yep_live_build_ts_v31");
    sessionStorage.removeItem("gems_yep_reloaded_for_build");
    sessionStorage.removeItem("gems_yep_last_reload_at_v31");
  } catch (e) {}

  // Làm sạch tham số ?v=... cũ trên thanh địa chỉ mà KHÔNG tải lại trang
  try {
    if (window.history && typeof window.history.replaceState === "function") {
      const cleanUrl = new URL(window.location.href);
      if (cleanUrl.searchParams.has("v")) {
        cleanUrl.searchParams.delete("v");
        window.history.replaceState(null, "", cleanUrl.toString());
      }
    }
  } catch (e) {}

  window.GEMS_APPLY_VERSION_META = function(meta) {
    try {
      if (!meta || !meta.buildTimestamp) return;
      const incomingTs = Number(meta.buildTimestamp) || 0;
      if (incomingTs <= 0) return;

      const prevTs = Number(localStorage.getItem(TS_KEY) || "0") || 0;
      if (incomingTs > prevTs) {
        localStorage.setItem(TS_KEY, String(incomingTs));
        // Chỉ xóa cache dữ liệu cũ trong localStorage để lần đọc kế tiếp luôn lấy bản mới nhất, KHÔNG tải lại trang
        try {
          Object.keys(localStorage).forEach(function(k) {
            if (/^gems_(yep_v|local_reg_hashes)/i.test(k)) localStorage.removeItem(k);
          });
        } catch (ce) {}
      }
    } catch (e) {}
  };
})();

window.GEMS_FRESH_URL = function(url) {
  if (!url) return url;
  const sep = url.indexOf("?") === -1 ? "?" : "&";
  return url + sep + "_t=" + Date.now();
};
