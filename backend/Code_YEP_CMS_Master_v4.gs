/**
 * ============================================================================
 * BACKEND CMS ĐA NIÊN – TẬP ĐOÀN GEMS - VIỆN NGHIÊN CỨU Y HỌC SỰ SỐNG
 * ============================================================================
 * Gắn trực tiếp vào file Google Sheet: YEP_MultiYear_Database_GEMS
 * - KHÔNG CẦN SỬA CODE KHI SANG NĂM MỚI (2026, 2027, 2028...)
 * - Mọi thay đổi trên Google Sheet (Tiêu đề, Zoom, Giải thưởng, Đại sứ,
 *   Công tắc Public) tự động cập nhật trực tiếp lên GitHub Pages!
 * - Hỗ trợ đồng bộ 2 chiều:
 *   + GET  ?year=2026          → Trả toàn bộ cấu hình, Đại sứ, Giải thưởng,
 *                                Khách mời (nếu là BTC) & Kết quả (nếu Public/BTC)
 *   + POST action=register     → Lưu khách mời đăng ký + cấp mã tự động không trùng
 *   + POST action=saveWinner   → Chốt người trúng thưởng
 *   + POST action=markAbsent   → Ghi nhận vắng mặt để quay lại
 *   + POST action=updateConfig → BTC cập nhật Zoom / Công tắc Public từ web về Sheet
 *   + POST action=verifyAdmin  → Xác thực mã PIN Ban Tổ Chức trực tiếp từ Sheet
 * ============================================================================
 */

const PRIZE_DRIVE_ROOT_ID = '1fXuGCegpNBD64jyv6ysJmFLg1R785Hwk'; // Thư mục 01_Anh_Giai_Thuong_Theo_Nam trên Google Drive

const TABS = {
  CONFIG: 'Cau_Hinh_Su_Kien',
  AMBASSADORS: 'Danh_Sach_Dai_Su',
  PRIZES: 'Co_Cau_Giai_Thuong',
  GUESTS: 'Dang_Ky_Khach_Moi',
  WINNERS: 'Ket_Qua_Chot_Giai',
  SECURITY: 'Bao_Mat_BTC',
  ARCHIVE_YT: 'Luu_Tru_Playlist_YouTube',
  VIDEO_CUES: 'Kich_Ban_Chieu_Video'
};

const INITIAL_46_AMBASSADORS = [
  [
    "03TSGEMS",
    "03TSGEMS",
    "RUBY TRẦN",
    "Cụm 03"
  ],
  [
    "0301DS",
    "0301DSVUTHIHOA",
    "VŨ THỊ HOA",
    "Cụm 03"
  ],
  [
    "0302DS",
    "0302DSTRANTHITHANH",
    "TRẦN THỊ THANH",
    "Cụm 03"
  ],
  [
    "0304DS",
    "0304DSNGUYENTHINGOCLINH",
    "NGUYỄN NGỌC LINH",
    "Cụm 03"
  ],
  [
    "0305DS",
    "0305DSNGUYENTHITHANH",
    "NGUYỄN THỊ THẢNH",
    "Cụm 03"
  ],
  [
    "0307DS",
    "0307DSNGUYENTHILINH",
    "NGUYỄN THỊ LINH",
    "Cụm 03"
  ],
  [
    "0308DS",
    "0308DSNGUYENVANGIOI",
    "NGUYỄN VĂN GIỚI",
    "Cụm 03"
  ],
  [
    "0309DS",
    "0309DSHODUYBAC",
    "HỒ DUY BẮC",
    "Cụm 03"
  ],
  [
    "0310DS",
    "0310DSLETHIMYLE",
    "LÊ THỊ MỸ LỆ",
    "Cụm 03"
  ],
  [
    "0311DS",
    "0311DSNGUYENTHIYEN",
    "NGUYỄN THỊ YẾN",
    "Cụm 03"
  ],
  [
    "0317DS",
    "0317DSNGUYENTHITUQUYNH",
    "NGUYỄN THỊ TÚ QUỲNH",
    "Cụm 03"
  ],
  [
    "0318DS",
    "0318DSLEHOANGNAM",
    "LÊ HOÀNG NAM",
    "Cụm 03"
  ],
  [
    "0319DS",
    "0319DSVOTHANHNGOAN",
    "VÕ THANH NGOAN",
    "Cụm 03"
  ],
  [
    "0320DS",
    "0320DSBUITHIMUI",
    "BÙI THỊ MÙI",
    "Cụm 03"
  ],
  [
    "0321DS",
    "0321DSTRANTHILIEM",
    "TRẦN THỊ LIÊM",
    "Cụm 03"
  ],
  [
    "0322DS",
    "0322DSTRANTHICHINH",
    "TRẦN THỊ CHINH",
    "Cụm 03"
  ],
  [
    "0323DS",
    "0323DSNGUYENTIENSY",
    "NGUYỄN TIẾN SỸ",
    "Cụm 03"
  ],
  [
    "0324DS",
    "0324DSLETHIHONGMINH",
    "LÊ THỊ HỒNG MINH",
    "Cụm 03"
  ],
  [
    "0325DS",
    "0325DSNGUYENHAIANH",
    "NGUYỄN HẢI ANH",
    "Cụm 03"
  ],
  [
    "0326DS",
    "0326DSNGUYENTHITHU",
    "NGUYỄN THỊ THƯ",
    "Cụm 03"
  ],
  [
    "0327DS",
    "0327DSLAITRUONGMINH",
    "LẠI TRƯỜNG MINH",
    "Cụm 03"
  ],
  [
    "0328DS",
    "0328DSHUYNHTHICHAUPHU",
    "HUỲNH THỊ CHÂU PHÚ",
    "Cụm 03"
  ],
  [
    "0329DS",
    "0329DSLENGOCDIEMCHAU",
    "LÊ NGỌC DIỄM CHÂU",
    "Cụm 03"
  ],
  [
    "0330DS",
    "0330DSLUUHAIHA",
    "LƯU HẢI HÀ",
    "Cụm 03"
  ],
  [
    "0331DS",
    "0331DSNGUYENANHKIET",
    "NGUYỄN ANH KIỆT",
    "Cụm 03"
  ],
  [
    "02TSGEMS",
    "02TSGEMS",
    "YẾN TRẦN",
    "Cụm 02"
  ],
  [
    "0201TS",
    "0201TSTHAINHANSAM",
    "THÁI NHÂN SÂM",
    "Cụm 02"
  ],
  [
    "0202DS",
    "0202DSLEMINHTHONG",
    "LÊ MINH THÔNG",
    "Cụm 02"
  ],
  [
    "0205DS",
    "0205DSDOTHITHAOLY",
    "ĐỖ THỊ THẢO LY",
    "Cụm 02"
  ],
  [
    "0207DS",
    "0207DSLEVANKHUONG",
    "LÊ VĂN KHƯƠNG",
    "Cụm 02"
  ],
  [
    "0208DS",
    "0208DSTRIEUKIMNGOC",
    "TRIỆU KIM NGỌC",
    "Cụm 02"
  ],
  [
    "01TSGEMS",
    "01TSGEMS",
    "LÊ THỊ BÍCH PHƯƠNG",
    "Cụm 01"
  ],
  [
    "0101DS",
    "0101DSHOANGTHANHHUE",
    "HOÀNG THANH HUỆ",
    "Cụm 01"
  ],
  [
    "0104DS",
    "0104DSTRANKIMVANG",
    "TRẦN KIM VÀNG",
    "Cụm 01"
  ],
  [
    "0105DS",
    "0105DSDAOTHINGOCPHAN",
    "ĐÀO THỊ NGỌC PHẤN",
    "Cụm 01"
  ],
  [
    "0106DS",
    "0106DSTRANTHAILENA ( LÊ THIỆN)",
    "TRẦN THÁI LÊ NA",
    "Cụm 01"
  ],
  [
    "0107DS",
    "0107DSNGUYENMINHHOANG",
    "NGUYỄN MINH HOÀNG",
    "Cụm 01"
  ],
  [
    "0108DS",
    "0108DSNGUYENTHITHUY",
    "NGUYỄN THỊ THÚY",
    "Cụm 01"
  ],
  [
    "0109DS",
    "0109DSDANGTHITHUHUYEN",
    "ĐẶNG THỊ THU HUYỀN",
    "Cụm 01"
  ],
  [
    "0111DS",
    "0111DSNGUYENHUULIENHUONG",
    "NGUYỄN HỮU LIÊN HƯƠNG",
    "Cụm 01"
  ],
  [
    "0112DS",
    "0112DSNHATHOANG",
    "NHẬT HOÀNG",
    "Cụm 01"
  ],
  [
    "0114DS",
    "0114DSDINHTHITHUYVAN",
    "ĐINH THỊ THÚY VÂN",
    "Cụm 01"
  ],
  [
    "0116DS",
    "0116DSNGUYENMINHNHAT",
    "NGUYỄN MINH NHẬT",
    "Cụm 01"
  ],
  [
    "0118DS",
    "0118DSNGOTHIMAI",
    "NGÔ THỊ MÃI",
    "Cụm 01"
  ],
  [
    "0119DS",
    "0119DSTATHIHIEN",
    "TẠ THỊ HIÊN",
    "Cụm 01"
  ],
  [
    "0120DS",
    "0120DSHUYNHTHIPHUONGMAI",
    "HUỲNH THỊ PHƯƠNG MAI",
    "Cụm 01"
  ]
];

/**
 * BƯỚC 1: CHẠY 1 LẦN DUY NHẤT ĐỂ KHỞI TẠO TOÀN BỘ 6 TAB CMS TRONG SHEET
 */
function khoiTaoCauTrucSheetCMS() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetLocale('en_US');

  // 1. Tab Cau_Hinh_Su_Kien
  const sCfg = getOrCreateSheet_(ss, TABS.CONFIG);
  if (sCfg.getLastRow() === 0) {
    const headers = [
      'Nam', 'Tieu_De_Chuong_Trinh', 'Thoi_Gian_Dien_Ra',
      'Zoom_ID', 'Zoom_Pass', 'Zoom_Link',
      'Thu_Muc_Anh_Giai_ID', 'Public_Danh_Sach_Trung_Thuong',
      'Public_Co_Cau_Giai', 'Public_Lich_Trinh', 'Public_Thong_Ke',
      'Trang_Thai_Form'
    ];
    sCfg.getRange(1, 1, 1, headers.length).setValues([headers]);
    styleHeader_(sCfg, headers.length, '#0369A1');
    sCfg.getRange(2, 1, 2, headers.length).setValues([
      ['2026', 'CHƯƠNG TRÌNH TỔNG KẾT NĂM 2026 – ĐÓN XUÂN ĐINH MÙI 2027', 'Chủ Nhật, 03/01/2027 · 19:15 – 21:30', '886 2026 2027', 'GEMS2026', 'https://zoom.us', '1RWjzrUDHyNxeZFe-S242BeVSB89wvxIy', false, false, true, false, 'OPEN'],
      ['2027', 'CHƯƠNG TRÌNH TỔNG KẾT NĂM 2027 – ĐÓN XUÂN MẬU THÂN 2028', 'Tháng 01/2028 · 19:15 – 21:30', 'Đang cập nhật', 'GEMS2027', 'https://zoom.us', '', false, false, true, false, 'OPEN']
    ]);
    sCfg.setFrozenRows(1);
  }

  // 2. Tab Danh_Sach_Dai_Su
  const sAmb = getOrCreateSheet_(ss, TABS.AMBASSADORS);
  if (sAmb.getLastRow() === 0) {
    const headers = ['Ma_Rut_Gon', 'Ma_Nhan_Vien', 'Ho_Va_Ten', 'Cum_Nhom'];
    sAmb.getRange(1, 1, 1, headers.length).setValues([headers]);
    styleHeader_(sAmb, headers.length, '#0284C7');
    sAmb.getRange(2, 1, INITIAL_46_AMBASSADORS.length, headers.length).setValues(INITIAL_46_AMBASSADORS);
    sAmb.setFrozenRows(1);
  }

  // 3. Tab Co_Cau_Giai_Thuong
  const sPr = getOrCreateSheet_(ss, TABS.PRIZES);
  if (sPr.getLastRow() === 0) {
    const headers = ['Nam', 'Ma_Giai', 'Dot_Quay', 'Ten_Giai_Thuong', 'So_Luong', 'Link_Anh_Drive'];
    sPr.getRange(1, 1, 1, headers.length).setValues([headers]);
    styleHeader_(sPr, headers.length, '#075985');
    sPr.getRange(2, 1, 5, headers.length).setValues([
      ['2026', 'p1', 'Đợt 1 (20:09)', 'Giải Khuyến Khích – Bộ Quà Tặng Sức Khỏe GEMS', 5, ''],
      ['2026', 'p2', 'Đợt 2 (20:44)', 'Giải Ba – Máy Tạo Nước Hydro Cầm Tay GEMS', 3, ''],
      ['2026', 'p3', 'Đợt 2 (20:44)', 'Giải Nhì – Combo Chăm Sóc Sức Khỏe Cao Cấp', 2, ''],
      ['2026', 'p4', 'Đợt 3 (21:18)', 'Giải Nhất – Học Bổng & Bộ Sản Phẩm GEMS Gold', 1, ''],
      ['2026', 'p5', 'Đợt 3 (21:18)', 'Giải Đặc Biệt – Máy Tạo Nước Kiềm Hydro GEMS', 1, '']
    ]);
    sPr.setFrozenRows(1);
  }

  // 4. Tab Dang_Ky_Khach_Moi
  const sGuests = getOrCreateSheet_(ss, TABS.GUESTS);
  if (sGuests.getLastRow() === 0) {
    const headers = ['Thoi_Gian', 'Nam', 'Ma_Du_Thuong', 'Ho_Ten', 'So_Dien_Thoai', 'Email', 'Tinh_Thanh', 'Dai_Su_Hoac_Tu_Do', 'Loi_Chuc', 'Trang_Thai'];
    sGuests.getRange(1, 1, 1, headers.length).setValues([headers]);
    styleHeader_(sGuests, headers.length, '#0369A1');
    sGuests.setFrozenRows(1);
  }

  // 5. Tab Ket_Qua_Chot_Giai
  const sWin = getOrCreateSheet_(ss, TABS.WINNERS);
  if (sWin.getLastRow() === 0) {
    const headers = ['Thoi_Gian', 'Nam', 'Ma_Giai', 'Ten_Giai_Thuong', 'Dot_Quay', 'Ma_Du_Thuong', 'Ho_Ten', 'So_Dien_Thoai', 'Dai_Su_Hoac_Tu_Do'];
    sWin.getRange(1, 1, 1, headers.length).setValues([headers]);
    styleHeader_(sWin, headers.length, '#059669');
    sWin.setFrozenRows(1);
  }

  // 6. Tab Bao_Mat_BTC
  const sSec = getOrCreateSheet_(ss, TABS.SECURITY);
  if (sSec.getLastRow() === 0) {
    sSec.getRange(1, 1, 1, 3).setValues([['Tham_So', 'Gia_Tri', 'Ghi_Chu']]);
    styleHeader_(sSec, 3, '#7C2D12');
    sSec.getRange(2, 1, 1, 3).setValues([['ADMIN_PIN', 'GEMS2026', 'Đổi mật khẩu Ban Tổ Chức trực tiếp tại ô B2, không cần sửa code web']]);
    sSec.setFrozenRows(1);
  }

  // 7. Tab Luu_Tru_Playlist_YouTube (Tự động lưu & ẩn năm chưa có dữ liệu)
  const sArc = getOrCreateSheet_(ss, TABS.ARCHIVE_YT);
  if (sArc.getLastRow() === 0) {
    const headers = ['Nam', 'Ten_Chuong_Trinh', 'YouTube_Playlist_ID_Hoac_URL', 'Mo_Ta_Ngan', 'Hien_Thi_Public'];
    sArc.getRange(1, 1, 1, headers.length).setValues([headers]);
    styleHeader_(sArc, headers.length, '#B91C1C');
    sArc.getRange(2, 1, 2, headers.length).setValues([
      ['2025', 'Tổng Kết Năm 2025 – Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống', 'PLolDp1hTp5_fWJpcUSdcnil5tVE_LQ6aP', 'Toàn bộ video tổng kết và khoảnh khắc đáng nhớ năm 2025', true],
      ['2026', 'Tổng Kết Năm 2026 – Đón Xuân Đinh Mùi 2027', '', 'Hệ thống tự ẩn trên web cho đến khi điền Playlist ID YouTube', false]
    ]);
    sArc.setFrozenRows(1);
  }

  // 8. Tab Kich_Ban_Chieu_Video (Sắp xếp sẵn thứ tự video chiếu trực tiếp trên Zoom cho BTC)
  const sCue = getOrCreateSheet_(ss, TABS.VIDEO_CUES);
  if (sCue.getLastRow() === 0) {
    const headers = ['STT', 'Nam', 'Khung_Gio', 'Ten_Tiet_Muc_Video', 'Link_YouTube_Hoac_Drive', 'Thoi_Luong', 'Ghi_Chu_Ky_Thuat', 'Trang_Thai'];
    sCue.getRange(1, 1, 1, headers.length).setValues([headers]);
    styleHeader_(sCue, headers.length, '#0C4A6E');
    sCue.getRange(2, 1, 6, headers.length).setValues([
      [1, '2026', '19:15', 'Video Đếm ngược & Mở màn YEP 2026', '', '03:00', 'Bật chia sẻ âm thanh Zoom (Share Sound)', 'Chờ chiếu'],
      [2, '2026', '19:25', 'Video Tổng kết Hành trình 2026 – GEMS & Viện LIMES', '', '06:00', 'Chiếu toàn màn hình sau phát biểu khai mạc', 'Chờ chiếu'],
      [3, '2026', '19:50', 'Video Tri ân & Kỷ yếu Khóa YHCT K01', '', '05:00', 'Chuẩn bị trước Đợt quay thưởng 1 (20:09)', 'Chờ chiếu'],
      [4, '2026', '20:25', 'Video Vinh danh Đại sứ tiêu biểu 2026', '', '04:30', 'Chuẩn bị trước Đợt quay thưởng 2 (20:44)', 'Chờ chiếu'],
      [5, '2026', '21:00', 'Video Thông điệp & Định hướng năm 2027 (Đinh Mùi)', '', '04:00', 'Chuẩn bị trước Đợt quay thưởng 3 (21:18)', 'Chờ chiếu'],
      [6, '2026', '21:25', 'Video Chúc mừng năm mới & Bế mạc', '', '03:00', 'Phát kết thúc chương trình', 'Chờ chiếu']
    ]);
    sCue.setFrozenRows(1);
  }

  // Xóa Sheet1 mặc định nếu còn trống
  const defaultSheet = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1');
  if (defaultSheet && ss.getSheets().length > 1 && defaultSheet.getLastRow() === 0) {
    ss.deleteSheet(defaultSheet);
  }

  Logger.log('✅ Khởi tạo hoàn tất 6 tab CMS Đa Niên cho Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống!');
}

/**
 * API ĐỌC DỮ LIỆU LIVE TỪ GOOGLE SHEET RA GITHUB PAGES
 * ?year=2026&pin=GEMS2026 (pin chỉ gửi khi ở cổng BanToChuc)
 */
function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const year = String((e && e.parameter && e.parameter.year) || new Date().getFullYear()).trim();
    const pin = String((e && e.parameter && e.parameter.pin) || '').trim();
    const adminPin = getAdminPin_(ss);
    const isAdmin = pin !== '' && pin === adminPin;

    const eventCfg = readEventConfig_(ss, year);
    const ambassadors = readAmbassadors_(ss);
    const prizes = readPrizes_(ss, year, eventCfg.prizeDriveFolder);
    const allGuests = readGuests_(ss, year);
    const allWinners = readWinners_(ss, year);

    // Bảo mật phân quyền ngay từ Backend: Khách mời CHỈ nhận dữ liệu khi Public = TRUE
    const safeWinners = (isAdmin || eventCfg.publicSettings.showWinners)
      ? allWinners.map(w => isAdmin ? w : ({ ...w, phone: maskPhone_(w.phone) }))
      : [];

    const archives = readValidArchives_(ss, year);
    const videoCues = isAdmin ? readVideoCues_(ss, year) : [];

    const payload = {
      status: 'ok',
      year: year,
      isAdmin: isAdmin,
      eventConfig: eventCfg,
      ambassadors: ambassadors,
      prizes: (isAdmin || eventCfg.publicSettings.showPrizes) ? prizes : [],
      totalRegistrations: allGuests.length,
      participants: isAdmin ? allGuests : [],
      winners: safeWinners,
      archives: archives,
      videoCues: videoCues
    };

    return jsonResponse_(payload);
  } catch (err) {
    return jsonResponse_({ status: 'error', message: err.message });
  }
}

/**
 * API GHI DỮ LIỆU TỪ GITHUB PAGES VỀ GOOGLE SHEET
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action || '';
    const year = String(body.year || new Date().getFullYear()).trim();

    if (action === 'verifyAdmin') {
      const ok = String(body.pin || '').trim() === getAdminPin_(ss);
      return jsonResponse_({ status: ok ? 'ok' : 'error', valid: ok });
    }

    if (action === 'register') {
      const sGuests = ss.getSheetByName(TABS.GUESTS);
      const rows = sGuests.getDataRange().getValues();
      const phone = String(body.phone || '').trim();
      for (let r = 1; r < rows.length; r++) {
        if (String(rows[r][1]) === year && String(rows[r][4]).trim() === phone) {
          return jsonResponse_({ status: 'duplicate', code: rows[r][2], message: 'Số điện thoại đã đăng ký năm ' + year });
        }
      }
      let countYear = 0;
      for (let r = 1; r < rows.length; r++) {
        if (String(rows[r][1]) === year) countYear++;
      }
      const code = 'GEMS' + year.slice(-2) + '-' + String(countYear + 1).padStart(4, '0');
      const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
      sGuests.appendRow([
        nowStr, year, code,
        String(body.name || '').trim().toUpperCase(),
        phone,
        String(body.email || '').trim(),
        String(body.province || '').trim(),
        String(body.ambLabel || '').trim(),
        String(body.wish || '').trim(),
        'eligible'
      ]);
      return jsonResponse_({ status: 'ok', code: code });
    }

    // Các thao tác quản trị yêu cầu đúng mã PIN Ban Tổ Chức
    if (String(body.pin || '').trim() !== getAdminPin_(ss)) {
      return jsonResponse_({ status: 'error', message: 'Không có quyền Ban Tổ Chức' });
    }

    if (action === 'saveWinner') {
      const sWin = ss.getSheetByName(TABS.WINNERS);
      const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
      sWin.appendRow([
        nowStr, year, body.prizeId, body.prizeName, body.batch,
        body.code, body.name, body.phone, body.ambLabel
      ]);
      updateGuestStatus_(ss, year, body.code, 'won');
      return jsonResponse_({ status: 'ok' });
    }

    if (action === 'markAbsent') {
      updateGuestStatus_(ss, year, body.code, 'absent');
      return jsonResponse_({ status: 'ok' });
    }

    if (action === 'updateConfig') {
      upsertEventConfig_(ss, year, body);
      if (body.newAdminPin) {
        const sSec = ss.getSheetByName(TABS.SECURITY);
        sSec.getRange(2, 2).setValue(String(body.newAdminPin).trim());
      }
      return jsonResponse_({ status: 'ok' });
    }

    return jsonResponse_({ status: 'error', message: 'Action không hợp lệ' });
  } catch (err) {
    return jsonResponse_({ status: 'error', message: err.message });
  } finally {
    lock.releaseLock();
  }
}

/* ===================== HÀM HỖ TRỢ ===================== */

function getOrCreateSheet_(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function styleHeader_(sheet, cols, color) {
  sheet.getRange(1, 1, 1, cols).setBackground(color).setFontColor('#FFFFFF').setFontWeight('bold').setHorizontalAlignment('center');
}

function getAdminPin_(ss) {
  const s = ss.getSheetByName(TABS.SECURITY);
  if (!s || s.getLastRow() < 2) return 'GEMS2026';
  return String(s.getRange(2, 2).getValue() || 'GEMS2026').trim();
}

function readEventConfig_(ss, year) {
  const s = ss.getSheetByName(TABS.CONFIG);
  const rows = s ? s.getDataRange().getValues() : [];
  for (let r = 1; r < rows.length; r++) {
    if (String(rows[r][0]).trim() === year) {
      return {
        eventTitle: String(rows[r][1] || ''),
        eventTime: String(rows[r][2] || ''),
        zoomId: String(rows[r][3] || ''),
        zoomPass: String(rows[r][4] || ''),
        zoomUrl: String(rows[r][5] || 'https://zoom.us'),
        prizeFolderId: String(rows[r][6] || ''),
        publicSettings: {
          showWinners: rows[r][7] === true || String(rows[r][7]).toUpperCase() === 'TRUE',
          showPrizes: rows[r][8] === true || String(rows[r][8]).toUpperCase() === 'TRUE',
          showTimeline: rows[r][9] === true || String(rows[r][9]).toUpperCase() === 'TRUE',
          showStats: rows[r][10] === true || String(rows[r][10]).toUpperCase() === 'TRUE'
        },
        formStatus: String(rows[r][11] || 'OPEN')
      };
    }
  }
  return {
    eventTitle: 'CHƯƠNG TRÌNH TỔNG KẾT NĂM ' + year + ' – ĐÓN XUÂN ' + (Number(year) + 1),
    eventTime: 'Đang cập nhật lịch sự kiện năm ' + year,
    zoomId: 'Đang cập nhật',
    zoomPass: 'GEMS' + year,
    zoomUrl: 'https://zoom.us',
    prizeFolderId: '',
    publicSettings: { showWinners: false, showPrizes: false, showTimeline: true, showStats: false },
    formStatus: 'OPEN'
  };
}

function upsertEventConfig_(ss, year, body) {
  const s = ss.getSheetByName(TABS.CONFIG);
  const rows = s.getDataRange().getValues();
  const pub = body.publicSettings || {};
  const rowData = [
    year, body.eventTitle || '', body.eventTime || '',
    body.zoomId || '', body.zoomPass || '', body.zoomUrl || 'https://zoom.us',
    body.prizeFolderId || '', !!pub.showWinners, !!pub.showPrizes, !!pub.showTimeline, !!pub.showStats,
    body.formStatus || 'OPEN'
  ];
  for (let r = 1; r < rows.length; r++) {
    if (String(rows[r][0]).trim() === year) {
      s.getRange(r + 1, 1, 1, rowData.length).setValues([rowData]);
      return;
    }
  }
  s.appendRow(rowData);
}

function readAmbassadors_(ss) {
  const s = ss.getSheetByName(TABS.AMBASSADORS);
  if (!s || s.getLastRow() < 2) return [];
  return s.getDataRange().getValues().slice(1).filter(r => r[0] && r[2]).map(r => ({
    code: String(r[0]).trim(),
    fullCode: String(r[1] || r[0]).trim(),
    name: String(r[2]).trim(),
    group: String(r[3] || '').trim()
  }));
}

function extractDriveId_(val) {
  const s = String(val || '').trim();
  if (!s) return '';
  if (/^[a-zA-Z0-9_-]{20,}$/.test(s)) return s;
  const m1 = s.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (m1) return m1[1];
  const m2 = s.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (m2) return m2[1];
  const m3 = s.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (m3) return m3[1];
  return '';
}

function normalizeSlug_(str) {
  return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

function buildDriveImageUrls_(fileId) {
  if (!fileId) return { imageUrl: '', fallbackUrl: '' };
  return {
    imageUrl: 'https://lh3.googleusercontent.com/d/' + fileId + '=w1000',
    fallbackUrl: 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1000'
  };
}

function scanPrizeDriveFolder_(folderIdOrUrl, year) {
  const map = { byName: {}, byPrefix: {}, folderUrl: '' };
  const rootId = extractDriveId_(folderIdOrUrl || PRIZE_DRIVE_ROOT_ID);
  if (!rootId) return map;
  try {
    let targetFolder = DriveApp.getFolderById(rootId);
    map.folderUrl = targetFolder.getUrl();
    // Tự động tìm thư mục con đúng năm (ví dụ: 2026, 2027...) nếu có
    const subs = targetFolder.getFoldersByName(String(year));
    if (subs.hasNext()) {
      targetFolder = subs.next();
      map.folderUrl = targetFolder.getUrl();
    }
    const files = targetFolder.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      const mime = String(f.getMimeType() || '');
      const name = String(f.getName() || '');
      if (!mime.startsWith('image/') && !/\.(png|jpe?g|webp|gif)$/i.test(name)) continue;
      const urls = buildDriveImageUrls_(f.getId());
      const lower = name.toLowerCase();
      const base = lower.replace(/\.[^.]+$/, '');
      const slug = normalizeSlug_(base);
      map.byName[lower] = urls;
      map.byName[base] = urls;
      map.byName[slug] = urls;
      const prefix = base.split(/[_\-\s]+/)[0];
      if (prefix && !map.byPrefix[prefix]) map.byPrefix[prefix] = urls;
    }
  } catch (err) {
    // Bỏ qua nếu chưa cấp quyền Drive hoặc thư mục chưa tồn tại
  }
  return map;
}

function readPrizes_(ss, year, driveFolderConfig) {
  const s = ss.getSheetByName(TABS.PRIZES);
  if (!s || s.getLastRow() < 2) return [];
  const driveMap = scanPrizeDriveFolder_(driveFolderConfig, year);
  return s.getDataRange().getValues().slice(1).filter(r => String(r[0]).trim() === year).map(r => {
    const id = String(r[1] || '').trim();
    const batch = String(r[2] || '').trim();
    const name = String(r[3] || '').trim();
    const qty = Number(r[4] || 1);
    const rawImg = String(r[5] || '').trim();
    let imageUrl = '';
    let fallbackUrl = '';

    if (/^https?:\/\//i.test(rawImg)) {
      const fid = extractDriveId_(rawImg);
      if (fid) {
        const u = buildDriveImageUrls_(fid);
        imageUrl = u.imageUrl;
        fallbackUrl = u.fallbackUrl;
      } else {
        imageUrl = rawImg;
      }
    } else if (rawImg) {
      const key = rawImg.toLowerCase();
      const hit = driveMap.byName[key] || driveMap.byName[normalizeSlug_(rawImg)];
      if (hit) { imageUrl = hit.imageUrl; fallbackUrl = hit.fallbackUrl; }
    }

    // Nếu ô ảnh để trống -> tự động dò khớp theo Mã giải (p1, p2, p5...) hoặc tên giải trong thư mục Google Drive của năm đó
    if (!imageUrl) {
      const idLow = id.toLowerCase();
      const slugName = normalizeSlug_(name);
      const hit = driveMap.byName[idLow] || driveMap.byPrefix[idLow] || driveMap.byName[slugName];
      if (hit) { imageUrl = hit.imageUrl; fallbackUrl = hit.fallbackUrl; }
    }

    return { id, batch, name, qty, imageUrl, fallbackUrl, driveFolderUrl: driveMap.folderUrl };
  });
}

function readGuests_(ss, year) {
  const s = ss.getSheetByName(TABS.GUESTS);
  if (!s || s.getLastRow() < 2) return [];
  return s.getDataRange().getValues().slice(1).filter(r => String(r[1]).trim() === year).map(r => ({
    time: String(r[0]),
    code: String(r[2]),
    name: String(r[3]),
    phone: String(r[4]),
    email: String(r[5]),
    province: String(r[6]),
    ambLabel: String(r[7]),
    wish: String(r[8]),
    status: String(r[9] || 'eligible')
  })).reverse();
}

function readWinners_(ss, year) {
  const s = ss.getSheetByName(TABS.WINNERS);
  if (!s || s.getLastRow() < 2) return [];
  return s.getDataRange().getValues().slice(1).filter(r => String(r[1]).trim() === year).map(r => ({
    time: String(r[0]),
    prizeId: String(r[2]),
    prizeName: String(r[3]),
    batch: String(r[4]),
    code: String(r[5]),
    name: String(r[6]),
    phone: String(r[7]),
    ambLabel: String(r[8])
  })).reverse();
}

function updateGuestStatus_(ss, year, code, status) {
  const s = ss.getSheetByName(TABS.GUESTS);
  const rows = s.getDataRange().getValues();
  for (let r = 1; r < rows.length; r++) {
    if (String(rows[r][1]).trim() === year && String(rows[r][2]).trim() === String(code).trim()) {
      s.getRange(r + 1, 10).setValue(status);
      return;
    }
  }
}

function maskPhone_(p) {
  const s = String(p || '').trim();
  return s.length < 7 ? s : s.slice(0, 3) + '****' + s.slice(-3);
}


function extractPlaylistId_(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  const m = s.match(/[?&]list=([a-zA-Z0-9_-]+)/);
  if (m) return m[1];
  if (/^(PL|UU|OL|RD)[a-zA-Z0-9_-]{10,}$/.test(s)) return s;
  return '';
}

/**
 * Chỉ trả về các năm đã có Playlist YouTube hợp lệ hoặc đã có kết quả trúng thưởng
 * (Tự động ẩn hoàn toàn các năm trống để tránh lỗi hiển thị trên GitHub Pages)
 */
function readValidArchives_(ss, currentYear) {
  const sArc = ss.getSheetByName(TABS.ARCHIVE_YT);
  if (!sArc || sArc.getLastRow() < 2) return [];
  const rows = sArc.getDataRange().getValues().slice(1);
  const result = [];
  rows.forEach(r => {
    const yr = String(r[0] || '').trim();
    const title = String(r[1] || '').trim();
    const plId = extractPlaylistId_(r[2]);
    const desc = String(r[3] || '').trim();
    const isPublic = r[4] === true || String(r[4]).toUpperCase() === 'TRUE';
    if (!yr || !isPublic) return;
    const pastWinners = readWinners_(ss, yr).map(w => ({ ...w, phone: maskPhone_(w.phone) }));
    // Chỉ hiển thị nếu có Playlist YouTube hợp lệ HOẶC có danh sách trúng thưởng
    if (plId || pastWinners.length > 0) {
      result.push({ year: yr, title, playlistId: plId, desc, winners: pastWinners });
    }
  });
  return result.sort((a, b) => Number(b.year) - Number(a.year));
}

function readVideoCues_(ss, year) {
  const sCue = ss.getSheetByName(TABS.VIDEO_CUES);
  if (!sCue || sCue.getLastRow() < 2) return [];
  return sCue.getDataRange().getValues().slice(1)
    .filter(r => String(r[1] || '').trim() === year)
    .map(r => ({
      stt: Number(r[0] || 0),
      year: String(r[1] || ''),
      time: String(r[2] || ''),
      title: String(r[3] || ''),
      url: String(r[4] || '').trim(),
      duration: String(r[5] || ''),
      note: String(r[6] || ''),
      status: String(r[7] || 'Chờ chiếu')
    }))
    .sort((a, b) => a.stt - b.stt);
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
