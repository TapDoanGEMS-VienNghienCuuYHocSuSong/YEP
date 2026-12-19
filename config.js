/**
 * CẤU HÌNH KẾT NỐI DUY NHẤT (ZERO-MAINTENANCE CMS v7.20 - ĐỒNG BỘ TỰ ĐỘNG TOÀN HỆ THỐNG)
 * Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống
 */
window.GEMS_YEP_API_URL = "https://script.google.com/macros/s/AKfycbzCMAEDw9P80RGblvEdtFcST3nAAQvvcFl28_kMTEJ7y0zQUD-H17PMcV8b1SFCEnYKAQ/exec";
window.GEMS_API_URL = window.GEMS_YEP_API_URL;
window.GEMS_YEP_CONFIG = {
  API_URL: window.GEMS_YEP_API_URL,
  WEB_VERSION: "v30"
};

/**
 * Tự động kiểm tra & đồng bộ phiên bản mới nhất trên trình duyệt người xem
 * sau mỗi lần Ban Tổ Chức nâng cấp sửa lỗi và bấm nút "Cập nhật & Đồng bộ Phiên bản Mới nhất".
 */
(function initGemsAutoVersionSync() {
  const VER_KEY = "gems_yep_live_build_v1";
  const RELOAD_GUARD_KEY = "gems_yep_reloaded_for_build";
  window.GEMS_APPLY_VERSION_META = function(meta) {
    try {
      if (!meta || (!meta.buildTimestamp && !meta.systemVersion)) return;
      const stamp = String(meta.systemVersion || "") + "::" + String(meta.buildTimestamp || "");
      const prev = localStorage.getItem(VER_KEY);
      if (!prev) {
        localStorage.setItem(VER_KEY, stamp);
        return;
      }
      if (prev !== stamp) {
        localStorage.setItem(VER_KEY, stamp);
        try {
          Object.keys(localStorage).forEach(function(k) {
            if (/^gems_(yep_v|local_reg_hashes)/i.test(k)) localStorage.removeItem(k);
          });
        } catch (ce) {}
        // Tránh vòng lặp tải lại vô hạn trên cùng một phiên bản
        if (sessionStorage.getItem(RELOAD_GUARD_KEY) === stamp) return;
        sessionStorage.setItem(RELOAD_GUARD_KEY, stamp);
        const url = new URL(window.location.href);
        url.searchParams.set("v", String(meta.buildTimestamp || Date.now()));
        window.location.replace(url.toString());
      }
    } catch (e) {}
  };
  // Kiểm tra nhẹ từ public_snapshot.json không dùng cache trình duyệt
  try {
    const isRoot = !/\/(BanToChuc|Khachmoi|DangKy|DaiSu|QuayThuong|BanDoDaiSu|DieuPhoiVideo)\//i.test(window.location.pathname);
    const snapPath = (isRoot ? "./data/public_snapshot.json" : "../data/public_snapshot.json") + "?v=" + Date.now();
    fetch(snapPath, { cache: "no-store" })
      .then(function(r) { return r.ok ? r.json() : null; })
      .then(function(d) {
        if (d && (d.buildTimestamp || d.systemVersion)) {
          window.GEMS_APPLY_VERSION_META(d);
        }
      })
      .catch(function() {});
  } catch (e) {}
})();

window.GEMS_FRESH_URL = function(url) {
  if (!url) return url;
  const sep = url.indexOf('?') === -1 ? '?' : '&';
  return url + sep + '_t=' + Date.now();
};
