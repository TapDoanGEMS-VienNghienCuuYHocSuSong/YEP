/**
 * CẤU HÌNH KẾT NỐI DUY NHẤT (ZERO-MAINTENANCE CMS v35 - TẮT TRIỆT ĐỂ TẢI LẠI TRANG TỰ ĐỘNG)
 * Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống
 */
window.GEMS_YEP_API_URL = "https://script.google.com/macros/s/AKfycbx7AAKfXubvCIxzXYfWYFXQMdEjqdcWj8yWJf9E6agAjygFonIbAOWR_zm_bcMFyTrwOg/exec";
window.GEMS_API_URL = window.GEMS_YEP_API_URL;
window.GEMS_YEP_CONFIG = {
  API_URL: window.GEMS_YEP_API_URL,
  WEB_VERSION: "v36",
  // Để trống ("") để tự động tính theo mùa YEP giờ Việt Nam (tháng 1 vẫn giữ năm YEP trước đó để không nhảy năm sớm).
  // Có thể điền cố định (ví dụ "2026") nếu muốn khóa cứng năm sự kiện.
  ACTIVE_YEAR: ""
};

/**
 * Xác định năm sự kiện YEP đang hoạt động theo giờ Việt Nam (Asia/Ho_Chi_Minh).
 * Chương trình Tổng kết năm Y (YEP) thường diễn ra cuối tháng 12 năm Y hoặc đầu tháng 1 năm Y+1,
 * nên trong suốt tháng 1 vẫn giữ năm sự kiện là (năm dương lịch - 1).
 */
window.GEMS_GET_ACTIVE_YEP_YEAR = function(dateObj) {
  try {
    const forced = window.GEMS_YEP_CONFIG && String(window.GEMS_YEP_CONFIG.ACTIVE_YEAR || "").trim();
    if (/^\d{4}$/.test(forced)) return forced;
  } catch (e) {}
  const now = dateObj instanceof Date ? dateObj : new Date();
  let y = now.getFullYear();
  let m = now.getMonth() + 1;
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Ho_Chi_Minh",
      year: "numeric",
      month: "2-digit"
    }).formatToParts(now);
    const yPart = parts.find(function(p) { return p.type === "year"; });
    const mPart = parts.find(function(p) { return p.type === "month"; });
    if (yPart && mPart) {
      y = Number(yPart.value);
      m = Number(mPart.value);
    }
  } catch (e) {}
  return String(m === 1 ? (y - 1) : y);
};

/**
 * Định dạng đồng hồ thời gian thực theo múi giờ Việt Nam (GMT+7).
 */
window.GEMS_FORMAT_VN_CLOCK = function(dateObj) {
  const now = dateObj instanceof Date ? dateObj : new Date();
  try {
    const parts = new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }).formatToParts(now);
    const get = function(t) {
      const found = parts.find(function(p) { return p.type === t; });
      return found ? found.value : "";
    };
    let hh = get("hour").padStart(2, "0");
    if (hh === "24") hh = "00";
    const mm = get("minute").padStart(2, "0");
    const dd = get("day").padStart(2, "0");
    const mo = get("month").padStart(2, "0");
    const yy = get("year");
    return "Giờ thực tế: " + hh + ":" + mm + " · " + dd + "/" + mo + "/" + yy;
  } catch (e) {
    const d = String(now.getDate()).padStart(2, "0");
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const y = now.getFullYear();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    return "Giờ thực tế: " + hh + ":" + mm + " · " + d + "/" + m + "/" + y;
  }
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
