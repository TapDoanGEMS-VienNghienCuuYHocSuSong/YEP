const QA_TAB_NAME = 'Kiem_Thu_Truoc_Su_Kien';
const MASTER_AMB_SHEET_ID = '1rfIixzXblB0ymQTxMtnUUJtQZg2dA5DES_rSsods8pM';
const MASTER_AMB_FORM_PUBLIC_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSe5gT0-zhS1ELEleqPonj5LS5D6kscs66-oI_qGBQR6VavL6A/viewform';
const MASTER_AMB_FORM_EDIT_URL = 'https://docs.google.com/forms/d/15L0KHl6vF2yPxWDi-WYZVB_oN8tv7kTcicrZZyJy-vc/edit';
const PRIZE_DRIVE_2026_ID = '1iP4fqu_XKoVq6DwSWG6Gp9l38tnDN4hE';
const CONTROL_TAB_NAME = '00_BANG_DIEU_KHIEN_VA_HUONG_DAN';

/**
 * ============================================================================
 * BACKEND CMS ĐA NIÊN – TẬP ĐOÀN GEMS - VIỆN NGHIÊN CỨU Y HỌC SỰ SỐNG
 * Phiên bản: v13 (Đồng bộ với GEMS_YEP_GitHub_Enterprise_v13_RedTetBanner)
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

const PRIZE_DRIVE_ROOT_ID = '1fXuGCegpNBD64jyv6ysJmFLg1R785Hwk';
const AMB_DRIVE_ROOT_ID = '1hTgcnYbLS1Dr2rNMcF8KuxphdJuo-NU9'; // Thư mục 00_He_Thong_Du_Lieu_Goc_Dai_Su // Thư mục 01_Anh_Giai_Thuong_Theo_Nam trên Google Drive

const TABS = {
  CONFIG: 'Cau_Hinh_Su_Kien',
  AMBASSADORS: 'Danh_Sach_Dai_Su',
  PRIZES: 'Co_Cau_Giai_Thuong',
  GUESTS: 'Dang_Ky_Khach_Moi',
  WINNERS: 'Ket_Qua_Chot_Giai',
  SECURITY: 'Bao_Mat_BTC',
  ARCHIVE_YT: 'Luu_Tru_Playlist_YouTube',
  VIDEO_CUES: 'Kich_Ban_Chieu_Video',
  AMB_SCHEMA: 'Cau_Hinh_Truong_Dai_Su',
  VIP_GUESTS: 'Khach_Moi_Danh_Du'
};

const INITIAL_46_AMBASSADORS = [
  [
    "03TSGEMS",
    "03TSGEMS",
    "RUBY TRẦN",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0301DS",
    "0301DSVUTHIHOA",
    "VŨ THỊ HOA",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0302DS",
    "0302DSTRANTHITHANH",
    "TRẦN THỊ THANH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0304DS",
    "0304DSNGUYENTHINGOCLINH",
    "NGUYỄN NGỌC LINH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0305DS",
    "0305DSNGUYENTHITHANH",
    "NGUYỄN THỊ THẢNH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0307DS",
    "0307DSNGUYENTHILINH",
    "NGUYỄN THỊ LINH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0308DS",
    "0308DSNGUYENVANGIOI",
    "NGUYỄN VĂN GIỚI",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0309DS",
    "0309DSHODUYBAC",
    "HỒ DUY BẮC",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0310DS",
    "0310DSLETHIMYLE",
    "LÊ THỊ MỸ LỆ",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0311DS",
    "0311DSNGUYENTHIYEN",
    "NGUYỄN THỊ YẾN",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0317DS",
    "0317DSNGUYENTHITUQUYNH",
    "NGUYỄN THỊ TÚ QUỲNH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0318DS",
    "0318DSLEHOANGNAM",
    "LÊ HOÀNG NAM",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0319DS",
    "0319DSVOTHANHNGOAN",
    "VÕ THANH NGOAN",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0320DS",
    "0320DSBUITHIMUI",
    "BÙI THỊ MÙI",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0321DS",
    "0321DSTRANTHILIEM",
    "TRẦN THỊ LIÊM",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0322DS",
    "0322DSTRANTHICHINH",
    "TRẦN THỊ CHINH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0323DS",
    "0323DSNGUYENTIENSY",
    "NGUYỄN TIẾN SỸ",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0324DS",
    "0324DSLETHIHONGMINH",
    "LÊ THỊ HỒNG MINH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0325DS",
    "0325DSNGUYENHAIANH",
    "NGUYỄN HẢI ANH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0326DS",
    "0326DSNGUYENTHITHU",
    "NGUYỄN THỊ THƯ",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0327DS",
    "0327DSLAITRUONGMINH",
    "LẠI TRƯỜNG MINH",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0328DS",
    "0328DSHUYNHTHICHAUPHU",
    "HUỲNH THỊ CHÂU PHÚ",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0329DS",
    "0329DSLENGOCDIEMCHAU",
    "LÊ NGỌC DIỄM CHÂU",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0330DS",
    "0330DSLUUHAIHA",
    "LƯU HẢI HÀ",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "0331DS",
    "0331DSNGUYENANHKIET",
    "NGUYỄN ANH KIỆT",
    "Nhóm Tổng Đại Sứ 03"
  ],
  [
    "02TSGEMS",
    "02TSGEMS",
    "YẾN TRẦN",
    "Nhóm Tổng Đại Sứ 02"
  ],
  [
    "0201TS",
    "0201TSTHAINHANSAM",
    "THÁI NHÂN SÂM",
    "Nhóm Tổng Đại Sứ 02"
  ],
  [
    "0202DS",
    "0202DSLEMINHTHONG",
    "LÊ MINH THÔNG",
    "Nhóm Tổng Đại Sứ 02"
  ],
  [
    "0205DS",
    "0205DSDOTHITHAOLY",
    "ĐỖ THỊ THẢO LY",
    "Nhóm Tổng Đại Sứ 02"
  ],
  [
    "0207DS",
    "0207DSLEVANKHUONG",
    "LÊ VĂN KHƯƠNG",
    "Nhóm Tổng Đại Sứ 02"
  ],
  [
    "0208DS",
    "0208DSTRIEUKIMNGOC",
    "TRIỆU KIM NGỌC",
    "Nhóm Tổng Đại Sứ 02"
  ],
  [
    "01TSGEMS",
    "01TSGEMS",
    "LÊ THỊ BÍCH PHƯƠNG",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0101DS",
    "0101DSHOANGTHANHHUE",
    "HOÀNG THANH HUỆ",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0104DS",
    "0104DSTRANKIMVANG",
    "TRẦN KIM VÀNG",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0105DS",
    "0105DSDAOTHINGOCPHAN",
    "ĐÀO THỊ NGỌC PHẤN",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0106DS",
    "0106DSTRANTHAILENA ( LÊ THIỆN)",
    "TRẦN THÁI LÊ NA",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0107DS",
    "0107DSNGUYENMINHHOANG",
    "NGUYỄN MINH HOÀNG",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0108DS",
    "0108DSNGUYENTHITHUY",
    "NGUYỄN THỊ THÚY",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0109DS",
    "0109DSDANGTHITHUHUYEN",
    "ĐẶNG THỊ THU HUYỀN",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0111DS",
    "0111DSNGUYENHUULIENHUONG",
    "NGUYỄN HỮU LIÊN HƯƠNG",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0112DS",
    "0112DSNHATHOANG",
    "NHẬT HOÀNG",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0114DS",
    "0114DSDINHTHITHUYVAN",
    "ĐINH THỊ THÚY VÂN",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0116DS",
    "0116DSNGUYENMINHNHAT",
    "NGUYỄN MINH NHẬT",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0118DS",
    "0118DSNGOTHIMAI",
    "NGÔ THỊ MÃI",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0119DS",
    "0119DSTATHIHIEN",
    "TẠ THỊ HIÊN",
    "Nhóm Tổng Đại Sứ 01"
  ],
  [
    "0120DS",
    "0120DSHUYNHTHIPHUONGMAI",
    "HUỲNH THỊ PHƯƠNG MAI",
    "Nhóm Tổng Đại Sứ 01"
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
      ['2026', 'CHƯƠNG TRÌNH TỔNG KẾT NĂM 2026 – ĐÓN XUÂN ĐINH MÙI 2027', 'Chủ Nhật, 03/01/2027 · 19:15 – 21:30', '924 0009 4334', 'GEMS2026', 'https://zoom.us/j/92400094334?pwd=MqIna6PXwD3B5akeGE2P7Q1g96VSn6.1', '1RWjzrUDHyNxeZFe-S242BeVSB89wvxIy', false, false, true, false, 'OPEN'],
      ['2027', 'CHƯƠNG TRÌNH TỔNG KẾT NĂM 2027 – ĐÓN XUÂN MẬU THÂN 2028', 'Tháng 01/2028 · 19:15 – 21:30', 'Đang cập nhật', 'GEMS2027', 'https://zoom.us/j/92400094334?pwd=MqIna6PXwD3B5akeGE2P7Q1g96VSn6.1', '', false, false, true, false, 'OPEN']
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
    const actionParam = String((e && e.parameter && e.parameter.action) || '').trim();
    if (actionParam === 'publicSnapshot') {
      return jsonResponse_(buildPublicSnapshot_(ss, year));
    }
    const pin = String((e && e.parameter && e.parameter.pin) || '').trim();
    const adminPin = getAdminPin_(ss);
    const isAdmin = pin !== '' && pin === adminPin;

    const eventCfg = readEventConfig_(ss, year);
    const ambassadors = readAmbassadorsFull_(ss, isAdmin);
    const ambassadorSchema = readAmbassadorSchema_(ss);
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
      health: kiemTraSucKhoeHeThong_(ss, year),
      qaChecklist: getQaChecklist_(ss, year),
      isAdmin: isAdmin,
      eventConfig: eventCfg,
      ambassadors: ambassadors,
      prizes: (isAdmin || eventCfg.publicSettings.showPrizes) ? prizes : [],
      totalRegistrations: allGuests.filter(function(g){ return String(g.name || '').indexOf('[TEST]') === -1; }).length,
      registeredPhoneHashes: buildGuestFieldHashes_(allGuests, 'phone'),
      registeredEmailHashes: buildGuestFieldHashes_(allGuests, 'email'),
      participants: isAdmin ? allGuests : [],
      winners: safeWinners,
      archives: archives,
      videoCues: videoCues,
      ambassadorSchema: ambassadorSchema,
      vipGuests: readVipGuests_(ss)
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

    if (action === 'upsertAmbassador') {
      return jsonResponse_(upsertAmbassador_(ss, body, year));
    }
    if (action === 'verifyAdmin' || action === 'verifyPin') {
      const ok = verifyAdminPin_(ss, body.pin);
      return jsonResponse_({ status: 'ok', valid: ok, message: ok ? 'Xác thực Ban Tổ Chức thành công!' : 'Mã PIN Ban Tổ Chức không chính xác!' });
    }
    if (action === 'resetWinners') {
      if (!verifyAdminPin_(ss, body.pin)) return jsonResponse_({ status: 'error', message: 'Sai mã PIN Ban Tổ Chức!' });
      const rOut = resetWinnersForYear_(ss, year, Boolean(body.deleteTestGuests));
      rOut.health = kiemTraSucKhoeHeThong_(ss, year);
      return jsonResponse_(rOut);
    }
    if (action === 'seedTestGuests') {
      if (!verifyAdminPin_(ss, body.pin)) return jsonResponse_({ status: 'error', message: 'Sai mã PIN Ban Tổ Chức!' });
      const sOut = seedTestGuestsForYear_(ss, year);
      sOut.health = kiemTraSucKhoeHeThong_(ss, year);
      return jsonResponse_(sOut);
    }
    if (action === 'saveQaItem') {
      if (!verifyAdminPin_(ss, body.pin)) return jsonResponse_({ status: 'error', message: 'Sai mã PIN Ban Tổ Chức!' });
      const items = updateQaItem_(ss, year, body.itemId, body.passed);
      return jsonResponse_({ status: 'ok', qaChecklist: items, message: 'Đã lưu trạng thái kiểm thử!' });
    }
    if (action === 'syncMasterAmbassadors') {
      const rSync = dongBoTuMasterDaiSu_(ss);
      const hSync = kiemTraSucKhoeHeThong_(ss, year);
      initQaChecklistTab_(ss, new Date().getFullYear());
  capNhatBangDieuKhienVaCanhBao_(ss);
      return jsonResponse_({ status: rSync.status, synced: rSync.synced, health: hSync, message: rSync.message || ('Đã đồng bộ ' + rSync.synced + ' Đại sứ từ Dữ liệu gốc!') });
    }
    if (action === 'manageAmbassador') {
      if (String(body.pin || '').trim() !== getAdminPin_(ss)) {
        return jsonResponse_({ status: 'error', message: 'Sai mã PIN Ban Tổ Chức' });
      }
      return jsonResponse_(setAmbassadorStatusOrDelete_(ss, body));
    }
    if (action === 'verifyAdmin') {
      const ok = String(body.pin || '').trim() === getAdminPin_(ss);
      return jsonResponse_({ status: ok ? 'ok' : 'error', valid: ok });
    }

    if (action === 'register') {
      const sGuests = getOrCreateSheet_(ss, TABS.GUESTS);
      if (sGuests.getLastRow() === 0) {
        sGuests.appendRow(['Thoi_Gian', 'Nam', 'Ma_Du_Thuong', 'Ho_Va_Ten', 'So_Dien_Thoai', 'Email', 'Tinh_Thanh', 'Dai_Su_Moi', 'Loi_Chuc', 'Trang_Thai']);
        styleHeader_(sGuests, 10, '#0284C7');
      }
      const rows = sGuests.getDataRange().getValues();
      const rawPhone = String(body.phone || '').trim();
      const normPhone = rawPhone.replace(/[^0-9]/g, '');
      const rawEmail = String(body.email || '').trim();
      const normEmail = rawEmail.toLowerCase();
      if (rawEmail && !/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(rawEmail)) {
        return jsonResponse_({
          status: 'error',
          field: 'email',
          message: 'Email chưa đúng định dạng @gmail.com (VD: tenban@gmail.com) – không thể gửi thư xác nhận qua Gmail!'
        });
      }
      const existingCount = rows.slice(1).filter(x => String(x[1] || '').trim() === year && String(x[3] || '').indexOf('[TEST]') === -1).length;
      for (let r = 1; r < rows.length; r++) {
        const rYear = String(rows[r][1] || '').trim();
        if (rYear !== year) continue;
        const rPhoneNorm = String(rows[r][4] || '').trim().replace(/[^0-9]/g, '');
        const rEmailNorm = String(rows[r][5] || '').trim().toLowerCase();
        const rCode = String(rows[r][2] || '').trim();
        if (normPhone && rPhoneNorm && rPhoneNorm === normPhone) {
          return jsonResponse_({
            status: 'duplicate',
            field: 'phone',
            code: rCode,
            totalRegistrations: existingCount,
            message: 'Số điện thoại này đã đăng ký nhận mã ' + rCode + '. Mỗi SĐT chỉ được đăng ký 1 lần!'
          });
        }
        if (normEmail && rEmailNorm && rEmailNorm === normEmail) {
          return jsonResponse_({
            status: 'duplicate',
            field: 'email',
            code: rCode,
            totalRegistrations: existingCount,
            message: 'Địa chỉ Gmail này đã đăng ký nhận mã ' + rCode + '. Mỗi Gmail chỉ được đăng ký 1 lần!'
          });
        }
      }
      let maxSeq = 0;
      let countReal = 0;
      for (let r = 1; r < rows.length; r++) {
        if (String(rows[r][1] || '').trim() === year) {
          const cStr = String(rows[r][2] || '').trim();
          const mSeq = cStr.match(/(\d+)$/);
          if (mSeq) {
            const n = parseInt(mSeq[1], 10);
            if (!isNaN(n) && n > maxSeq) maxSeq = n;
          }
          if (String(rows[r][3] || '').indexOf('[TEST]') === -1) countReal++;
        }
      }
      const nextSeq = maxSeq + 1;
      const code = 'GEMS' + year.slice(-2) + '-' + String(nextSeq).padStart(4, '0');
      const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
      const guestName = String(body.name || '').trim().toUpperCase();
      sGuests.appendRow([
        nowStr, year, code,
        guestName,
        rawPhone,
        String(body.email || '').trim(),
        String(body.province || '').trim(),
        String(body.ambLabel || '').trim(),
        String(body.wish || '').trim(),
        'eligible'
      ]);
      SpreadsheetApp.flush();
      const newRealCount = guestName.indexOf('[TEST]') === -1 ? (countReal + 1) : countReal;
      let emailSent = false;
      try {
        emailSent = sendGuestConfirmationEmail_(ss, year, {
          code: code,
          name: guestName,
          phone: rawPhone,
          email: String(body.email || '').trim(),
          province: String(body.province || '').trim(),
          ambLabel: String(body.ambLabel || '').trim()
        });
      } catch (mailErr) {
        Logger.log('Email confirmation skipped: ' + mailErr.message);
      }
      return jsonResponse_({ status: 'ok', code: code, totalRegistrations: newRealCount, emailSent: emailSent });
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
        zoomUrl: String(rows[r][5] || 'https://zoom.us/j/92400094334?pwd=MqIna6PXwD3B5akeGE2P7Q1g96VSn6.1'),
        prizeFolderId: String(rows[r][6] || ''),
        publicSettings: {
          showWinners: rows[r][7] === true || String(rows[r][7]).toUpperCase() === 'TRUE',
          showPrizes: rows[r][8] === true || String(rows[r][8]).toUpperCase() === 'TRUE',
          showTimeline: rows[r][9] === true || String(rows[r][9]).toUpperCase() === 'TRUE',
          showStats: rows[r][10] === true || String(rows[r][10]).toUpperCase() === 'TRUE',
          showGuestWall: rows[r].length > 12 ? (rows[r][12] === true || String(rows[r][12]).toUpperCase() === 'TRUE') : true,
          showPrizeUnitPrice: rows[r].length > 13 ? (rows[r][13] === true || String(rows[r][13]).toUpperCase() === 'TRUE') : true,
          showPrizeTotalValue: rows[r].length > 14 ? (rows[r][14] === true || String(rows[r][14]).toUpperCase() === 'TRUE') : true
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
    zoomUrl: 'https://zoom.us/j/92400094334?pwd=MqIna6PXwD3B5akeGE2P7Q1g96VSn6.1',
    prizeFolderId: '',
    publicSettings: { showWinners: false, showPrizes: true, showTimeline: true, showStats: true, showGuestWall: true, showPrizeUnitPrice: true, showPrizeTotalValue: true },
    formStatus: 'OPEN'
  };
}

function upsertEventConfig_(ss, year, body) {
  const s = ss.getSheetByName(TABS.CONFIG);
  const rows = s.getDataRange().getValues();
  const pub = body.publicSettings || {};
  const rowData = [
    year, body.eventTitle || '', body.eventTime || '',
    body.zoomId || '', body.zoomPass || '', body.zoomUrl || 'https://zoom.us/j/92400094334?pwd=MqIna6PXwD3B5akeGE2P7Q1g96VSn6.1',
    body.prizeFolderId || '', !!pub.showWinners, !!pub.showPrizes, !!pub.showTimeline, !!pub.showStats,
    body.formStatus || 'OPEN',
    pub.showGuestWall !== false,
    pub.showPrizeUnitPrice !== false,
    pub.showPrizeTotalValue !== false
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
    const subs = targetFolder.getFoldersByName(String(year));
    if (subs.hasNext()) {
      targetFolder = subs.next();
      map.folderUrl = targetFolder.getUrl();
    }
    // Thu thập tất cả ảnh và SẮP XẾP theo thời gian cập nhật TĂNG DẦN để ảnh MỚI NHẤT luôn ghi đè ảnh cũ
    const fileList = [];
    const files = targetFolder.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      if (f.isTrashed()) continue;
      const mime = String(f.getMimeType() || '');
      const name = String(f.getName() || '');
      if (!mime.startsWith('image/') && !/\.(png|jpe?g|webp|gif)$/i.test(name)) continue;
      fileList.push({ file: f, name: name, updatedMs: f.getLastUpdated().getTime() });
    }
    fileList.sort(function(a, b) { return a.updatedMs - b.updatedMs; });
    fileList.forEach(function(item) {
      const f = item.file;
      const name = item.name;
      const urls = buildDriveImageUrls_(f.getId());
      const ver = '&v=' + item.updatedMs;
      const stamped = {
        imageUrl: urls.imageUrl + (urls.imageUrl.indexOf('?') > -1 ? ver : '?v=' + item.updatedMs),
        fallbackUrl: urls.fallbackUrl + (urls.fallbackUrl.indexOf('?') > -1 ? ver : '?v=' + item.updatedMs),
        updatedMs: item.updatedMs,
        fileName: name
      };
      const lower = name.toLowerCase();
      const baseName = lower.replace(/\.[^.]+$/, '');
      const slug = normalizeSlug_(baseName);
      map.byName[lower] = stamped;
      map.byName[baseName] = stamped;
      map.byName[slug] = stamped;
      const prefix = baseName.split(/[_\-\s]+/)[0];
      if (prefix) map.byPrefix[prefix] = stamped;
    });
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

    // ƯU TIÊN SỐ 1: Luôn dò ảnh MỚI NHẤT trong thư mục Google Drive năm hiện tại theo tên/mã/số thứ tự giải thưởng
    const pNum = String(id).replace(/\D/g, '');
    const pPad = pNum ? ('0' + pNum).slice(-2) : '';
    const nameSlug = normalizeSlug_(name);
    let driveHit = null;
    if (rawImg && !/^https?:\/\//i.test(rawImg)) {
      driveHit = driveMap.byName[rawImg.toLowerCase()] || driveMap.byName[normalizeSlug_(rawImg)] || null;
    }
    if (!driveHit && pPad && driveMap.byPrefix[pPad]) driveHit = driveMap.byPrefix[pPad];
    if (!driveHit && id && driveMap.byPrefix[id.toLowerCase()]) driveHit = driveMap.byPrefix[id.toLowerCase()];
    if (!driveHit && nameSlug) {
      Object.keys(driveMap.byName).forEach(function(k) {
        if (!driveHit && k.indexOf(nameSlug) > -1) driveHit = driveMap.byName[k];
      });
    }
    if (driveHit) {
      imageUrl = driveHit.imageUrl;
      fallbackUrl = driveHit.fallbackUrl;
    } else if (/^https?:\/\//i.test(rawImg)) {
      const fid = extractDriveId_(rawImg);
      if (fid) {
        const u = buildDriveImageUrls_(fid);
        imageUrl = u.imageUrl;
        fallbackUrl = u.fallbackUrl;
      } else {
        imageUrl = rawImg;
      }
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


// ============================================================================
// PHÂN HỆ QUẢN LÝ ĐẠI SỨ ĐA NIÊN & TRƯỜNG THÔNG TIN ĐỘNG (v5)
// ============================================================================

function initAmbassadorSchemaTab_(ss) {
  let s = ss.getSheetByName(TABS.AMB_SCHEMA);
  if (!s) {
    s = ss.insertSheet(TABS.AMB_SCHEMA);
    s.appendRow(['Ma_Truong', 'Nhan_Hien_Thi', 'Loai_Nhap', 'Bat_Buoc', 'Hien_Thi', 'Tuy_Chon_Dropdown', 'Goi_Y']);
    s.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#0369A1').setFontColor('#FFFFFF');
    const defaults = [
      ['cccd', 'Số Căn cước công dân (CCCD)', 'text', 'TRUE', 'TRUE', '', 'Nhập đủ 12 số Căn cước công dân'],
      ['zalo', 'Số Zalo / Link Facebook', 'text', 'FALSE', 'TRUE', '', 'Nhập số Zalo hoặc link Facebook cá nhân'],
      ['address', 'Địa chỉ chi tiết (Phường/Xã, Quận/Huyện)', 'text', 'FALSE', 'TRUE', '', 'Ví dụ: TP. Thủ Đức, TP. Hồ Chí Minh'],
      ['roleTitle', 'Vai trò / Cấp bậc Đại sứ', 'select', 'FALSE', 'TRUE', 'Đại Sứ GEMS|Tân Đại Sứ|Trưởng Nhóm Tổng Đại Sứ|Ban Điều Hành', 'Chọn vai trò hiện tại'],
      ['note', 'Ghi chú / Thông điệp năm mới', 'textarea', 'FALSE', 'TRUE', '', 'Chia sẻ ngắn gọn hoặc định hướng năm mới']
    ];
    s.getRange(2, 1, defaults.length, 7).setValues(defaults);
  }
  // Đảm bảo tab Danh_Sach_Dai_Su có đủ 14 cột mở rộng chuẩn hóa
  const sAmb = ss.getSheetByName(TABS.AMBASSADORS);
  if (sAmb && sAmb.getLastColumn() < 14) {
    const fullHeaders = [
      'Ma_Dai_Su', 'Ma_Chuan_Hoa', 'Ho_Va_Ten', 'Cum_Nhom',
      'Tinh_Thanh_64', 'So_Dien_Thoai', 'Email', 'Vai_Tro',
      'Nam_Hoat_Dong', 'Trang_Thai', 'Anh_Dai_Dien_URL', 'Thong_Tin_Mo_Rong_JSON', 'Lan_Cap_Nhat_Cuoi', 'Link_File_Drive'
    ];
    sAmb.getRange(1, 1, 1, fullHeaders.length).setValues([fullHeaders]).setFontWeight('bold').setBackground('#0369A1').setFontColor('#FFFFFF');
    const lr = sAmb.getLastRow();
    if (lr >= 2) {
      const vals = sAmb.getRange(2, 1, lr - 1, fullHeaders.length).getValues();
      const updated = vals.map(r => {
        if (!r[8]) r[8] = String(new Date().getFullYear());
        if (!r[9]) r[9] = 'Đang hoạt động';
        return r;
      });
      sAmb.getRange(2, 1, updated.length, fullHeaders.length).setValues(updated);
    }
  }
}

function readAmbassadorSchema_(ss) {
  const s = ss.getSheetByName(TABS.AMB_SCHEMA);
  if (!s || s.getLastRow() < 2) return [];
  return s.getDataRange().getValues().slice(1)
    .filter(r => String(r[0] || '').trim() && (r[4] === true || String(r[4]).toUpperCase() === 'TRUE'))
    .map(r => ({
      key: String(r[0]).trim(),
      label: String(r[1] || r[0]).trim(),
      type: String(r[2] || 'text').trim().toLowerCase(),
      required: r[3] === true || String(r[3]).toUpperCase() === 'TRUE',
      options: String(r[5] || '').split('|').map(x => x.trim()).filter(Boolean),
      placeholder: String(r[6] || '').trim()
    }));
}

function readAmbassadorsFull_(ss, includeInactive) {
  const s = ss.getSheetByName(TABS.AMBASSADORS);
  if (!s || s.getLastRow() < 2) return [];
  const rows = s.getDataRange().getValues().slice(1);
  return rows.map((r, idx) => {
    let extra = {};
    try { extra = r[11] ? JSON.parse(String(r[11])) : {}; } catch (e) { extra = {}; }
    const status = String(r[9] || 'Đang hoạt động').trim();
    return {
      rowIndex: idx + 2,
      code: String(r[0] || '').trim(),
      fullCode: String(r[1] || '').trim(),
      name: String(r[2] || '').trim(),
      group: String(r[3] || '').trim(),
      province: String(r[4] || '').trim(),
      phone: String(r[5] || '').trim(),
      email: String(r[6] || '').trim(),
      roleTitle: String(r[7] || '').trim(),
      activeYear: String(r[8] || new Date().getFullYear()).trim(),
      status: status,
      photoUrl: String(r[10] || '').trim(),
      extra: extra,
      updatedAt: String(r[12] || '').trim(),
      driveFileUrl: String(r[13] || '').trim()
    };
  }).filter(a => {
    if (!a.name) return false;
    if (includeInactive) return true;
    return a.status.toLowerCase() !== 'ngừng hoạt động';
  });
}

function buildStandardAmbassadorFileName_(code, name, ext) {
  const cleanCode = String(code || 'DAISU').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const cleanName = String(name || '').trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  const base = cleanName ? (cleanCode + '_' + cleanName) : cleanCode;
  return base + '.' + (ext || 'jpg');
}

function uploadAmbassadorPhotoToDrive_(base64DataUrl, code, name, year) {
  if (!base64DataUrl || !base64DataUrl.includes('base64,')) return null;
  const parts = base64DataUrl.split('base64,');
  const mimeMatch = parts[0].match(/data:([^;]+);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
  const ext = mime.includes('png') ? 'png' : 'jpg';
  const bytes = Utilities.base64Decode(parts[1]);
  const cleanCode = String(code || 'DAISU').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const fileName = buildStandardAmbassadorFileName_(cleanCode, name, ext);

  let root = DriveApp.getFolderById(AMB_DRIVE_ROOT_ID);
  const yrFolderName = String(year) + '_Du_Lieu_Dai_Su';
  let targetFolder = root;
  const sub = root.getFoldersByName(yrFolderName);
  if (sub.hasNext()) {
    targetFolder = sub.next();
  } else {
    targetFolder = root.createFolder(yrFolderName);
  }

  // Xóa mọi ảnh cũ của cùng mã số Đại sứ trong thư mục năm để luôn giữ duy nhất 1 ảnh chuẩn hóa
  const existingFiles = targetFolder.getFiles();
  const prefix = cleanCode + '_';
  while (existingFiles.hasNext()) {
    const f = existingFiles.next();
    const fn = f.getName().toUpperCase();
    if (fn === fileName.toUpperCase() || fn.startsWith(prefix)) {
      try { f.setTrashed(true); } catch (e) {}
    }
  }

  const blob = Utilities.newBlob(bytes, mime, fileName);
  const created = targetFolder.createFile(blob);
  try {
    created.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {}
  const fid = created.getId();
  return {
    fileName: fileName,
    photoUrl: 'https://lh3.googleusercontent.com/d/' + fid + '=w800',
    driveFileUrl: created.getUrl()
  };
}

function upsertAmbassador_(ss, payload, year) {
  initAmbassadorSchemaTab_(ss);
  const s = ss.getSheetByName(TABS.AMBASSADORS);
  const rows = s.getDataRange().getValues();
  const isNew = Boolean(payload.isNew);
  let code = String(payload.code || '').trim().toUpperCase();
  const name = String(payload.name || '').trim().toUpperCase();
  if (!name) return { status: 'error', message: 'Vui lòng nhập Họ và tên Đại sứ' };

  const noAccent = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Z0-9]/g, '');
  if (!code) {
    const seq = String(rows.length).padStart(3, '0');
    code = String(year).slice(-2) + seq + 'DS';
  }
  const fullCode = String(payload.fullCode || (code + noAccent)).trim().toUpperCase();

  let uploaded = null;
  if (payload.photoBase64) {
    uploaded = uploadAmbassadorPhotoToDrive_(payload.photoBase64, code, name, year);
  }

  const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm');
  let targetRow = -1;
  if (!isNew) {
    for (let r = 1; r < rows.length; r++) {
      if (String(rows[r][0]).trim().toUpperCase() === code || String(rows[r][1]).trim().toUpperCase() === fullCode) {
        targetRow = r + 1;
        break;
      }
    }
  }

  const prev = targetRow > 0 ? rows[targetRow - 1] : [];
  const rowData = [
    code,
    fullCode,
    name,
    String(payload.group || prev[3] || ('Tân Đại Sứ ' + year)).trim(),
    String(payload.province || prev[4] || '').trim(),
    String(payload.phone || prev[5] || '').trim(),
    String(payload.email || prev[6] || '').trim(),
    String(payload.roleTitle || prev[7] || (isNew ? 'Tân Đại Sứ' : 'Đại Sứ GEMS')).trim(),
    String(payload.activeYear || year).trim(),
    String(payload.status || (isNew ? 'Tân Đại Sứ' : (prev[9] || 'Đang hoạt động'))).trim(),
    uploaded ? uploaded.photoUrl : String(payload.photoUrl || prev[10] || '').trim(),
    JSON.stringify(payload.extra || {}),
    nowStr,
    uploaded ? uploaded.driveFileUrl : String(prev[13] || '').trim()
  ];

  if (targetRow > 0) {
    s.getRange(targetRow, 1, 1, rowData.length).setValues([rowData]);
  } else {
    s.appendRow(rowData);
  }
  return { status: 'ok', code, fullCode, name, photoFileName: uploaded ? uploaded.fileName : '', photoUrl: rowData[10], message: 'Đã cập nhật hồ sơ Đại sứ và lưu ảnh chuẩn hóa thành công!' };
}

function setAmbassadorStatusOrDelete_(ss, payload) {
  const s = ss.getSheetByName(TABS.AMBASSADORS);
  if (!s) return { status: 'error', message: 'Không tìm thấy bảng Đại sứ' };
  const rows = s.getDataRange().getValues();
  const code = String(payload.code || '').trim().toUpperCase();
  const fullCode = String(payload.fullCode || '').trim().toUpperCase();
  for (let r = 1; r < rows.length; r++) {
    if ((code && String(rows[r][0]).trim().toUpperCase() === code) || (fullCode && String(rows[r][1]).trim().toUpperCase() === fullCode)) {
      if (payload.deleteRow) {
        s.deleteRow(r + 1);
        return { status: 'ok', message: 'Đã xóa Đại sứ khỏi hệ thống!' };
      } else {
        s.getRange(r + 1, 10).setValue(String(payload.status || 'Ngừng hoạt động'));
        s.getRange(r + 1, 13).setValue(Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm'));
        return { status: 'ok', message: 'Đã cập nhật trạng thái hoạt động!' };
      }
    }
  }
  return { status: 'error', message: 'Không tìm thấy mã Đại sứ cần cập nhật' };
}


// =========================================================================
// V6 ENTERPRISE GOVERNANCE: ĐỒNG BỘ MASTER ĐẠI SỨ + TÔ MÀU + CẢNH BÁO LỖI
// =========================================================================

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('GEMS – QUẢN TRỊ HỆ THỐNG')
      .addItem('1. Khởi tạo & Tô màu toàn bộ bảng hướng dẫn (Chạy lần đầu)', 'khoiTaoVaDongBoHeThong_v6')
      .addItem('2. Đồng bộ ngay từ Master Dữ liệu gốc Đại sứ', 'dongBoTuMasterDaiSuThuCong')
      .addItem('3. Kiểm tra lỗi & Cập nhật Bảng Cảnh Báo', 'capNhatBangCanhBaoSucKhoe')
      .addSeparator()
      .addItem('4. Bật đồng bộ tự động mỗi 15 phút', 'batDongBoTuDong15Phut')
      .addSeparator()
      .addItem('5. Reset Kết quả Chốt giải (Sau khi chạy thử)', 'resetKetQuaChotGiaiThuCong')
      .addToUi();
  } catch (e) {}
}

function khoiTaoVaDongBoHeThong_v6() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (typeof khoiTaoHeThongYEP_v5 === 'function') {
    khoiTaoHeThongYEP_v5();
  }
  // Chuẩn hóa ID thư mục ảnh giải thưởng 2026 nếu đang trỏ ID cũ
  const cfgSheet = ss.getSheetByName(TABS.CONFIG);
  if (cfgSheet) {
    const vals = cfgSheet.getDataRange().getValues();
    for (let r = 1; r < vals.length; r++) {
      if (String(vals[r][0]).trim() === '2026') {
        cfgSheet.getRange(r + 1, 7).setValue(PRIZE_DRIVE_2026_ID);
      }
    }
  }
  dongBoTuMasterDaiSu_(ss);
  toMauTatCaCacTab_(ss);
  capNhatBangDieuKhienVaCanhBao_(ss);
  batDongBoTuDong15Phut();
  Logger.log('HOÀN TẤT KHỞI TẠO & ĐỒNG BỘ HỆ THỐNG GEMS v6!');
}

function dongBoTuMasterDaiSuThuCong() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const res = dongBoTuMasterDaiSu_(ss);
  capNhatBangDieuKhienVaCanhBao_(ss);
  try {
    SpreadsheetApp.getUi().alert('Đồng bộ hoàn tất: ' + res.synced + ' Đại sứ đã được cập nhật từ Master_Du_Lieu_Goc_Dai_Su_GEMS.');
  } catch (e) {}
}

function capNhatBangCanhBaoSucKhoe() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  capNhatBangDieuKhienVaCanhBao_(ss);
  try {
    SpreadsheetApp.getUi().alert('Đã cập nhật xong Bảng Cảnh Báo Lỗi tại tab ' + CONTROL_TAB_NAME + '!');
  } catch (e) {}
}

function batDongBoTuDong15Phut() {
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(t => {
    if (t.getHandlerFunction() === 'chayDongBoDinhKy_v6') {
      ScriptApp.deleteTrigger(t);
    }
  });
  ScriptApp.newTrigger('chayDongBoDinhKy_v6')
    .timeBased()
    .everyMinutes(15)
    .create();
}

function chayDongBoDinhKy_v6() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  dongBoTuMasterDaiSu_(ss);
  capNhatBangDieuKhienVaCanhBao_(ss);
}

function extractDriveImageUrl_(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  if (s.indexOf('lh3.googleusercontent.com/d/') > -1) return s;
  const m1 = s.match(/\/d\/([a-zA-Z0-9_-]{15,})/);
  if (m1) return 'https://lh3.googleusercontent.com/d/' + m1[1] + '=w800';
  const m2 = s.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
  if (m2) return 'https://lh3.googleusercontent.com/d/' + m2[1] + '=w800';
  return s;
}

function dongBoTuMasterDaiSu_(ss) {
  try {
    initAmbassadorSchemaTab_(ss);
    const dst = ss.getSheetByName(TABS.AMBASSADORS);
    if (!dst) return { status: 'error', synced: 0, message: 'Thiếu tab Danh_Sach_Dai_Su' };

    // Đảm bảo đủ 14 cột chuẩn v5/v6
    const targetHeaders = [
      'Ma_Rut_Gon','Ma_Nhan_Vien','Ho_Va_Ten','Cum_Nhom','Tinh_Thanh',
      'So_Dien_Thoai','Email','Chuc_Danh','Nam_Hoat_Dong','Trang_Thai',
      'Link_Anh_Chuan_Hoa','Thong_Tin_Mo_Rong_JSON','Cap_Nhat_Luc','Link_Drive_Goc'
    ];
    if (dst.getLastColumn() < targetHeaders.length) {
      dst.getRange(1, 1, 1, targetHeaders.length).setValues([targetHeaders]);
    }

    const masterSs = SpreadsheetApp.openById(MASTER_AMB_SHEET_ID);
    const src = masterSs.getSheetByName('Master_Dai_Su');
    if (!src) return { status: 'error', synced: 0, message: 'Không tìm thấy tab Master_Dai_Su trong Master Sheet' };

    const srcRows = src.getDataRange().getValues();
    const dstRows = dst.getDataRange().getValues();
    const dstMap = {};
    for (let r = 1; r < dstRows.length; r++) {
      const code = String(dstRows[r][0] || '').trim().toUpperCase();
      if (code) dstMap[code] = { rowIdx: r + 1, vals: dstRows[r] };
    }

    let synced = 0;
    const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm');

    for (let i = 1; i < srcRows.length; i++) {
      const m = srcRows[i];
      const code = String(m[0] || '').trim().toUpperCase();
      const fullCode = String(m[1] || '').trim().toUpperCase();
      const name = String(m[2] || '').trim().toUpperCase();
      if (!code && !name) continue;

      const group = String(m[3] || '').trim();
      const activeYear = String(m[4] || new Date().getFullYear()).trim();
      const province = String(m[5] || '').trim();
      const detailAddr = String(m[6] || '').trim();
      const phone = String(m[7] || '').trim();
      const email = String(m[8] || '').trim();
      const rawPhoto = String(m[9] || '').trim();
      const bio = String(m[12] || '').trim();
      const formStatus = String(m[13] || '').trim();
      const updatedAt = String(m[14] || nowStr).trim();

      const photoUrl = extractDriveImageUrl_(rawPhoto);
      const existing = dstMap[code];
      const prev = existing ? existing.vals : [];

      // Giữ trạng thái ngừng hoạt động nếu quản trị viên đã tắt trên WebApp
      let finalStatus = String(prev[9] || '').trim();
      if (!finalStatus) finalStatus = 'Đang hoạt động';
      if (formStatus.toLowerCase().indexOf('ngừng') > -1) finalStatus = 'Ngừng hoạt động';

      let extraObj = {};
      try { extraObj = JSON.parse(prev[11] || '{}'); } catch (e) {}
      if (detailAddr) extraObj.detailAddress = detailAddr;
      if (bio) extraObj.bio = bio;

      const merged = [
        code || prev[0] || '',
        fullCode || prev[1] || code,
        name || prev[2] || '',
        group || prev[3] || '',
        province || prev[4] || '',
        phone || prev[5] || '',
        email || prev[6] || '',
        String(prev[7] || 'Đại Sứ GEMS'),
        activeYear || prev[8] || String(new Date().getFullYear()),
        finalStatus,
        photoUrl || prev[10] || '',
        JSON.stringify(extraObj),
        updatedAt || prev[12] || nowStr,
        rawPhoto || prev[13] || ''
      ];

      if (existing) {
        dst.getRange(existing.rowIdx, 1, 1, merged.length).setValues([merged]);
      } else {
        dst.appendRow(merged);
      }
      synced++;
    }
    return { status: 'ok', synced: synced, updatedAt: nowStr };
  } catch (err) {
    return { status: 'error', synced: 0, message: err.message };
  }
}

function kiemTraSucKhoeHeThong_(ss, year) {
  const yrStr = String(year || new Date().getFullYear());
  const alerts = [];
  const addAlert = (level, module, title, detail, fixLocation) => {
    alerts.push({ level, module, title, detail, fixLocation });
  };

  // 1. Kiểm tra Cau_Hinh_Su_Kien (Zoom & Thời gian)
  const cfgSheet = ss.getSheetByName(TABS.CONFIG);
  let yrRow = null;
  if (cfgSheet) {
    const rows = cfgSheet.getDataRange().getValues();
    for (let r = 1; r < rows.length; r++) {
      if (String(rows[r][0]).trim() === yrStr) { yrRow = rows[r]; break; }
    }
  }
  if (!yrRow) {
    addAlert('ERROR', 'Sự kiện & Zoom', 'Chưa có cấu hình cho năm ' + yrStr, 'Thiếu dòng năm ' + yrStr + ' trong tab Cau_Hinh_Su_Kien.', 'Tab Cau_Hinh_Su_Kien (thêm 1 dòng năm ' + yrStr + ')');
  } else {
    const zoomId = String(yrRow[3] || '').trim();
    const zoomPass = String(yrRow[4] || '').trim();
    const zoomLink = String(yrRow[5] || '').trim();
    const missingZoom = [];
    if (!zoomId || zoomId.toLowerCase().indexOf('đang cập nhật') > -1) missingZoom.push('Zoom_ID');
    if (!zoomPass) missingZoom.push('Zoom_Pass');
    if (!zoomLink || zoomLink === 'https://zoom.us/j/92400094334?pwd=MqIna6PXwD3B5akeGE2P7Q1g96VSn6.1') missingZoom.push('Zoom_Link (đang là link mẫu)');
    if (missingZoom.length > 0) {
      addAlert('WARNING', 'Sự kiện & Zoom', 'Thông tin phòng Zoom năm ' + yrStr + ' chưa hoàn chỉnh', 'Cần kiểm tra: ' + missingZoom.join(', '), 'Tab Cau_Hinh_Su_Kien (cột D, E, F)');
    } else {
      addAlert('OK', 'Sự kiện & Zoom', 'Cấu hình Sự kiện & Zoom năm ' + yrStr + ' đầy đủ', 'Đã có tiêu đề, thời gian, ID/Pass và đường dẫn Zoom.', 'Tab Cau_Hinh_Su_Kien');
    }
  }

  // 2. Kiểm tra Cơ cấu giải & Ảnh giải trên Drive
  const prizeSheet = ss.getSheetByName(TABS.PRIZES);
  let totalPrizes = 0, totalSlots = 0, missingPrizeImg = 0, drivePrizeCount = 0;
  if (yrRow && yrRow[6]) {
    try {
      const pf = DriveApp.getFolderById(String(yrRow[6]).trim());
      const files = pf.getFiles();
      while (files.hasNext()) { files.next(); drivePrizeCount++; }
    } catch (e) {}
  }
  if (prizeSheet) {
    const rows = prizeSheet.getDataRange().getValues();
    for (let r = 1; r < rows.length; r++) {
      if (String(rows[r][0]).trim() === yrStr) {
        totalPrizes++;
        totalSlots += Number(rows[r][4] || 0);
        if (!String(rows[r][5] || '').trim()) missingPrizeImg++;
      }
    }
  }
  if (totalPrizes === 0) {
    addAlert('ERROR', 'Giải thưởng', 'Chưa khai báo cơ cấu giải năm ' + yrStr, 'Tab Co_Cau_Giai_Thuong chưa có dòng giải nào cho năm ' + yrStr + '.', 'Tab Co_Cau_Giai_Thuong');
  } else if (missingPrizeImg > 0 && drivePrizeCount === 0) {
    addAlert('WARNING', 'Giải thưởng', 'Thiếu ảnh giải thưởng năm ' + yrStr, totalPrizes + ' hạng mục giải (' + totalSlots + ' suất) chưa có ảnh trong cột F hoặc thư mục Drive 01_Anh_Giai_Thuong_Theo_Nam/' + yrStr + '.', 'Tải ảnh vào thư mục Drive 2026 hoặc dán link vào Tab Co_Cau_Giai_Thuong cột F');
  } else {
    addAlert('OK', 'Giải thưởng', 'Cơ cấu giải thưởng năm ' + yrStr + ' sẵn sàng', totalPrizes + ' hạng mục (' + totalSlots + ' suất quà), tìm thấy ' + drivePrizeCount + ' ảnh trên Drive.', 'Tab Co_Cau_Giai_Thuong');
  }

  // 3. Kiểm tra Dữ liệu gốc Đại sứ
  const ambSheet = ss.getSheetByName(TABS.AMBASSADORS);
  let activeAmb = 0, missPhoto = [], missProv = [], missPhone = [];
  if (ambSheet) {
    const rows = ambSheet.getDataRange().getValues();
    for (let r = 1; r < rows.length; r++) {
      const name = String(rows[r][2] || '').trim();
      const status = String(rows[r][9] || 'Đang hoạt động').trim();
      if (!name || status.toLowerCase().indexOf('ngừng') > -1) continue;
      activeAmb++;
      if (!String(rows[r][10] || '').trim()) missPhoto.push(name);
      if (!String(rows[r][4] || '').trim()) missProv.push(name);
      if (!String(rows[r][5] || '').trim()) missPhone.push(name);
    }
  }
  if (activeAmb === 0) {
    addAlert('ERROR', 'Dữ liệu Đại sứ', 'Chưa có Đại sứ nào đang hoạt động', 'Tab Danh_Sach_Dai_Su đang trống.', 'Chạy menu GEMS -> Đồng bộ từ Master Dữ liệu gốc Đại sứ');
  } else if (missPhoto.length > 0 || missProv.length > 0 || missPhone.length > 0) {
    const sample = missPhoto.slice(0, 5).join(', ') + (missPhoto.length > 5 ? '...' : '');
    addAlert('WARNING', 'Dữ liệu Đại sứ', 'Có Đại sứ chưa hoàn tất hồ sơ ảnh / tỉnh thành', 'Tổng ' + activeAmb + ' Đại sứ: thiếu ảnh (' + missPhoto.length + '), thiếu tỉnh thành (' + missProv.length + '), thiếu SĐT (' + missPhone.length + '). VD: ' + sample, 'Gửi link Form / trang /YEP/DaiSu/ nhắc Đại sứ bổ sung');
  } else {
    addAlert('OK', 'Dữ liệu Đại sứ', '100% Đại sứ đã đủ ảnh, khu vực và liên hệ', 'Tất cả ' + activeAmb + ' Đại sứ đang hoạt động đã đầy đủ dữ liệu gốc.', 'Tab Danh_Sach_Dai_Su');
  }

  // 4. Kiểm tra Kịch bản Chiếu Video BTC
  const vidSheet = ss.getSheetByName(TABS.VIDEO_PLAN);
  let vidTotal = 0, vidMissing = 0;
  if (vidSheet) {
    const rows = vidSheet.getDataRange().getValues();
    for (let r = 1; r < rows.length; r++) {
      if (String(rows[r][1]).trim() === yrStr) {
        vidTotal++;
        if (!String(rows[r][4] || '').trim()) vidMissing++;
      }
    }
  }
  if (vidTotal === 0) {
    addAlert('WARNING', 'Chiếu Video BTC', 'Chưa có kịch bản chiếu video năm ' + yrStr, 'Tab Kich_Ban_Chieu_Video chưa có tiết mục nào cho năm ' + yrStr + '.', 'Tab Kich_Ban_Chieu_Video');
  } else if (vidMissing > 0) {
    addAlert('WARNING', 'Chiếu Video BTC', 'Thiếu đường dẫn phát cho ' + vidMissing + '/' + vidTotal + ' video', 'Cần dán link YouTube hoặc Google Drive vào cột E trước giờ phát Zoom.', 'Tab Kich_Ban_Chieu_Video (cột E)');
  } else {
    addAlert('OK', 'Chiếu Video BTC', 'Kịch bản chiếu video năm ' + yrStr + ' sẵn sàng', 'Đủ ' + vidTotal + ' video có link phát chuẩn.', 'Tab Kich_Ban_Chieu_Video');
  }

  // 5. Kiểm tra Playlist Lưu trữ năm cũ
  const archSheet = ss.getSheetByName(TABS.ARCHIVE);
  let pubArchives = 0;
  if (archSheet) {
    const rows = archSheet.getDataRange().getValues();
    for (let r = 1; r < rows.length; r++) {
      if (String(rows[r][2] || '').trim() && String(rows[r][4]).toUpperCase() === 'TRUE') pubArchives++;
    }
  }
  if (pubArchives === 0) {
    addAlert('WARNING', 'Lưu trữ các năm', 'Chưa có Playlist năm trước đang bật công khai', 'Khách mời sẽ không thấy mục xem lại video năm trước cho đến khi có Playlist ID hợp lệ.', 'Tab Luu_Tru_Playlist_YouTube');
  } else {
    addAlert('OK', 'Lưu trữ các năm', 'Kho lưu trữ video năm trước đang hoạt động', 'Có ' + pubArchives + ' năm lưu trữ có Playlist YouTube hợp lệ.', 'Tab Luu_Tru_Playlist_YouTube');
  }

  // 6. Kiểm tra Danh sách Khách mời đăng ký vs Số suất giải
  const regSheet = ss.getSheetByName(TABS.GUESTS);
  let regCount = 0;
  if (regSheet) {
    const rows = regSheet.getDataRange().getValues();
    for (let r = 1; r < rows.length; r++) {
      if (String(rows[r][1]).trim() === yrStr) regCount++;
    }
  }
  if (regCount < totalSlots) {
    addAlert('WARNING', 'Khách mời đăng ký', 'Số khách mời (' + regCount + ') ít hơn tổng số suất giải (' + totalSlots + ')', 'Khi quay thưởng cần lượng khách đăng ký tối thiểu bằng hoặc lớn hơn tổng số suất quà.', 'Gửi link /YEP/Khachmoi/ để khách mời đăng ký');
  } else {
    addAlert('OK', 'Khách mời đăng ký', 'Danh sách khách mời năm ' + yrStr + ' đạt chuẩn quay thưởng', 'Đã có ' + regCount + ' khách mời đăng ký (tổng ' + totalSlots + ' suất giải).', 'Tab Dang_Ky_Khach_Moi');
  }

  // 7. Kiểm tra Trường động Biểu mẫu Đại sứ
  const schemaSheet = ss.getSheetByName(TABS.AMB_SCHEMA);
  const schemaCount = schemaSheet ? Math.max(0, schemaSheet.getLastRow() - 1) : 0;
  addAlert(schemaCount > 0 ? 'OK' : 'WARNING', 'Trường động Đại sứ', schemaCount > 0 ? ('Đang cấu hình ' + schemaCount + ' trường mở rộng linh hoạt') : 'Chưa có trường mở rộng nào', 'Thêm/sửa/ẩn trường ngay trên Sheet sẽ tự cập nhật giao diện /YEP/DaiSu/ không cần sửa code.', 'Tab Cau_Hinh_Truong_Dai_Su');

  // 8. Kiểm tra Mật khẩu Ban Tổ Chức
  const secSheet = ss.getSheetByName(TABS.SECURITY);
  const pinVal = secSheet ? String(secSheet.getRange('B2').getValue() || '').trim() : '';
  if (!pinVal) {
    addAlert('ERROR', 'Bảo mật BTC', 'Chưa thiết lập mã PIN Ban Tổ Chức', 'Ô B2 trong tab Bao_Mat_BTC đang trống.', 'Tab Bao_Mat_BTC (ô B2)');
  } else {
    addAlert('OK', 'Bảo mật BTC', 'Mã PIN quản trị Ban Tổ Chức đã kích hoạt', 'Có thể đổi mã PIN bất cứ lúc nào tại ô B2 mà không cần sửa code.', 'Tab Bao_Mat_BTC (ô B2)');
  }

  const summary = {
    ok: alerts.filter(a => a.level === 'OK').length,
    warning: alerts.filter(a => a.level === 'WARNING').length,
    error: alerts.filter(a => a.level === 'ERROR').length,
    checkedAt: Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss')
  };
  return { summary, alerts };
}

function capNhatBangDieuKhienVaCanhBao_(ss) {
  let s = ss.getSheetByName(CONTROL_TAB_NAME);
  if (!s) {
    s = ss.insertSheet(CONTROL_TAB_NAME, 0);
  } else {
    ss.setActiveSheet(s);
    ss.moveActiveSheet(1);
    s.clear();
  }

  const year = String(new Date().getFullYear());
  const health = kiemTraSucKhoeHeThong_(ss, year);

  // Banner
  s.getRange('A1:F1').merge().setValue('TẬP ĐOÀN GEMS - VIỆN NGHIÊN CỨU Y HỌC SỰ SỐNG | BẢNG ĐIỀU KHIỂN & CẢNH BÁO HỆ THỐNG ĐA NĂM (v6)')
    .setBackground('#0C4A6E').setFontColor('#FFFFFF').setFontWeight('bold').setFontSize(13).setHorizontalAlignment('center').setVerticalAlignment('middle');
  s.setRowHeight(1, 38);

  s.getRange('A2:F2').merge().setValue('Cập nhật tự động lúc: ' + health.summary.checkedAt + '  |  ĐẠT: ' + health.summary.ok + '  |  CẢNH BÁO: ' + health.summary.warning + '  |  THIẾU BẮT BUỘC: ' + health.summary.error)
    .setBackground('#E0F2FE').setFontColor('#0369A1').setFontWeight('bold').setHorizontalAlignment('center');

  // Phần 1: Quy ước màu sắc
  s.getRange('A4:F4').merge().setValue('I. QUY ƯỚC TÔ MÀU TOÀN BỘ FILE (NGƯỜI DÙNG PHỔ THÔNG NHÌN LÀ BIẾT SỬA Ở ĐÂU)')
    .setBackground('#0369A1').setFontColor('#FFFFFF').setFontWeight('bold');
  const legend = [
    ['MÀU XANH LÁ NHẠT', 'Ô QUẢN TRỊ VIÊN ĐƯỢC PHÉP SỬA TRỰC TIẾP', 'Đổi năm, Zoom, giải thưởng, video, trường biểu mẫu... Web tự cập nhật ngay, không cần sửa code.'],
    ['MÀU XÁM NHẠT', 'DỮ LIỆU HỆ THỐNG TỰ ĐỘNG SINH', 'Thời gian, mã dự thưởng, dữ liệu khách đăng ký, kết quả quay thưởng... Không nên sửa tay.'],
    ['MÀU VÀNG NHẠT', 'CẢNH BÁO THIẾU THÔNG TIN CẦN BỔ SUNG', 'Cần kiểm tra bổ sung trước giờ lên sóng Zoom (VD: thiếu ảnh giải, thiếu link video, Đại sứ chưa gửi ảnh).'],
    ['MÀU ĐỎ NHẠT', 'LỖI / THIẾU THÔNG TIN BẮT BUỘC', 'Cần xử lý ngay lập tức để WebApp và vòng quay hoạt động chính xác.']
  ];
  s.getRange(5, 1, 4, 3).setValues(legend);
  s.getRange('A5:C5').setBackground('#DCFCE7').setFontWeight('bold');
  s.getRange('A6:C6').setBackground('#F1F5F9');
  s.getRange('A7:C7').setBackground('#FEF9C3').setFontWeight('bold');
  s.getRange('A8:C8').setBackground('#FEE2E2').setFontWeight('bold');

  // Phần 2: Bảng Cảnh Báo Lỗi Tự Động
  s.getRange('A10:F10').merge().setValue('II. HỆ THỐNG CẢNH BÁO LỖI & KIỂM TRA SỨC KHỎE DỮ LIỆU (NĂM ' + year + ')')
    .setBackground('#0369A1').setFontColor('#FFFFFF').setFontWeight('bold');
  s.getRange('A11:F11').setValues([['Mức độ', 'Phân hệ', 'Nội dung kiểm tra', 'Chi tiết hiện trạng', 'Vị trí cần xử lý / bổ sung', 'Trạng thái']])
    .setBackground('#0C4A6E').setFontColor('#FFFFFF').setFontWeight('bold');

  let rowPtr = 12;
  health.alerts.forEach(a => {
    const label = a.level === 'ERROR' ? 'THIẾU BẮT BUỘC' : (a.level === 'WARNING' ? 'CẢNH BÁO' : 'ĐẠT CHUẨN');
    const bg = a.level === 'ERROR' ? '#FEE2E2' : (a.level === 'WARNING' ? '#FEF9C3' : '#DCFCE7');
    const fg = a.level === 'ERROR' ? '#991B1B' : (a.level === 'WARNING' ? '#854D0E' : '#166534');
    s.getRange(rowPtr, 1, 1, 6).setValues([[label, a.module, a.title, a.detail, a.fixLocation, a.level === 'OK' ? 'Sẵn sàng' : 'Cần xử lý']]);
    s.getRange(rowPtr, 1, 1, 6).setBackground(bg);
    s.getRange(rowPtr, 1).setFontColor(fg).setFontWeight('bold');
    rowPtr++;
  });

  // Phần 3: Bản đồ vị trí toàn bộ hệ thống
  rowPtr += 1;
  s.getRange(rowPtr, 1, 1, 6).merge().setValue('III. BẢN ĐỒ VỊ TRÍ TỪNG THÀNH PHẦN TRONG HỆ THỐNG (ĐỂ TÌM & SỬA NHANH KHÔNG CẦN CODE)')
    .setBackground('#0369A1').setFontColor('#FFFFFF').setFontWeight('bold');
  rowPtr++;
  s.getRange(rowPtr, 1, 1, 6).setValues([['STT', 'Tên Tab / Thành phần', 'Điều khiển trang Web nào?', 'Các cột ĐƯỢC PHÉP sửa trực tiếp', 'Cách vận hành khi sang năm mới', 'Đường dẫn / Vị trí']])
    .setBackground('#0C4A6E').setFontColor('#FFFFFF').setFontWeight('bold');
  rowPtr++;

  const mapRows = [
    [1, 'Cau_Hinh_Su_Kien', '/Khachmoi/, /BanToChuc/, /QuayThuong/', 'Cột A->L (Tiêu đề, Thời gian, Zoom ID/Pass/Link, Bật/Tắt Public)', 'Thêm 1 dòng năm mới (2027, 2028...)', 'Tab Cau_Hinh_Su_Kien'],
    [2, 'Co_Cau_Giai_Thuong', '/Khachmoi/, /QuayThuong/, /BanToChuc/', 'Cột A->F (Năm, Đợt quay, Tên giải, Số lượng, Link ảnh Drive)', 'Thêm dòng năm mới & tải ảnh vào thư mục Drive năm đó', 'https://drive.google.com/drive/folders/' + PRIZE_DRIVE_ROOT_ID],
    [3, 'Danh_Sach_Dai_Su', '/Khachmoi/, /DaiSu/, /BanDoDaiSu/, /QuayThuong/', 'Tự đồng bộ từ Master Sheet & /YEP/DaiSu/ (có thể sửa cột D->J)', 'Cập nhật trạng thái Tân Đại Sứ / Ngừng hoạt động', 'https://docs.google.com/spreadsheets/d/' + MASTER_AMB_SHEET_ID + '/edit'],
    [4, 'Cau_Hinh_Truong_Dai_Su', '/DaiSu/ (Biểu mẫu động)', 'Cột A->F (Thêm/sửa/ẩn trường câu hỏi thời gian thực)', 'Thêm hoặc ẩn dòng là form web tự đổi theo', 'Tab Cau_Hinh_Truong_Dai_Su'],
    [5, 'Kich_Ban_Chieu_Video', '/DieuPhoiVideo/ (BTC chiếu Zoom)', 'Cột A->H (Khung giờ, Tên video, Link YouTube/Drive, Ghi chú)', 'Thêm các dòng video của năm mới', 'Tab Kich_Ban_Chieu_Video'],
    [6, 'Luu_Tru_Playlist_YouTube', '/Khachmoi/ (Xem lại các năm trước)', 'Cột A->E (Năm, Tên, Playlist ID YouTube, Bật TRUE/FALSE)', 'Sau sự kiện dán Playlist ID & đổi sang TRUE', 'Tab Luu_Tru_Playlist_YouTube'],
    [7, 'Dang_Ky_Khach_Moi', '/Khachmoi/ -> nguồn cho /QuayThuong/', 'HỆ THỐNG TỰ GHI (Hạn chế sửa tay)', 'Tự động lưu theo cột Nam', 'Tab Dang_Ky_Khach_Moi'],
    [8, 'Ket_Qua_Chot_Giai', '/QuayThuong/ -> hiển thị /Khachmoi/', 'HỆ THỐNG TỰ GHI khi BTC bấm Chốt giải', 'Tự động lưu theo cột Nam', 'Tab Ket_Qua_Chot_Giai'],
    [9, 'Bao_Mat_BTC', 'Khóa PIN của /BanToChuc/, /DaiSu/, /DieuPhoiVideo/', 'Ô B2 (Mật khẩu Ban Tổ Chức)', 'Đổi mật khẩu mới tại ô B2 bất cứ lúc nào', 'Tab Bao_Mat_BTC'],
    [10, 'Google Form Đại sứ', 'Thu ảnh chân dung + ảnh hoạt động + tài liệu', 'Đã khóa cấu trúc chuẩn (tự đổ vào Master_Dai_Su)', 'Đổi NAM_HIEN_TAI trong Master Sheet khi sang năm mới', MASTER_AMB_FORM_PUBLIC_URL]
  ];
  s.getRange(rowPtr, 1, mapRows.length, 6).setValues(mapRows);
  s.getRange(rowPtr, 1, mapRows.length, 6).setBackground('#F8FAFC').setWrap(true);
  s.getRange(rowPtr, 4, mapRows.length, 1).setBackground('#DCFCE7');

  s.setColumnWidth(1, 140);
  s.setColumnWidth(2, 190);
  s.setColumnWidth(3, 240);
  s.setColumnWidth(4, 340);
  s.setColumnWidth(5, 290);
  s.setColumnWidth(6, 260);
  s.getRange(1, 1, rowPtr + mapRows.length, 6).setWrap(true).setVerticalAlignment('middle');
  s.setFrozenRows(2);
}

function toMauTatCaCacTab_(ss) {
  const editableColsByTab = {};
  editableColsByTab[TABS.CONFIG] = [1, 12];
  editableColsByTab[TABS.PRIZES] = [1, 6];
  editableColsByTab[TABS.AMBASSADORS] = [4, 10];
  editableColsByTab[TABS.AMB_SCHEMA] = [1, 6];
  editableColsByTab[TABS.VIDEO_PLAN] = [1, 8];
  editableColsByTab[TABS.ARCHIVE] = [1, 5];
  editableColsByTab[TABS.SECURITY] = [2, 2];

  Object.keys(TABS).forEach(k => {
    const name = TABS[k];
    const sh = ss.getSheetByName(name);
    if (!sh) return;
    const lastCol = Math.max(1, sh.getLastColumn());
    const lastRow = Math.max(2, sh.getLastRow());
    sh.getRange(1, 1, 1, lastCol).setBackground('#0C4A6E').setFontColor('#FFFFFF').setFontWeight('bold').setWrap(true);
    sh.setFrozenRows(1);
    // Nền xám nhạt mặc định cho vùng dữ liệu
    sh.getRange(2, 1, Math.min(200, lastRow + 15), lastCol).setBackground('#F8FAFC');
    // Tô xanh lá nhạt cho các cột quản trị viên được phép sửa trực tiếp
    if (editableColsByTab[name]) {
      const [cStart, cEnd] = editableColsByTab[name];
      const span = Math.min(lastCol, cEnd) - cStart + 1;
      if (span > 0) {
        sh.getRange(2, cStart, Math.min(200, lastRow + 15), span).setBackground('#F0FDF4');
      }
    }
  });
}

function verifyAdminPin_(ss, inputPin) {
  const sec = ss.getSheetByName(TABS.SECURITY);
  const realPin = getAdminPin_(ss);
  return String(inputPin || '').trim() === realPin;
}


// =========================================================================
// V6.1 PRE-SHOW QA CHECKLIST (TÍCH XANH) & SAFE RESET KẾT QUẢ CHẠY THỬ
// =========================================================================

const DEFAULT_QA_ITEMS = [
  ['qa_khachmoi_reg', 'Cổng Khách mời (/Khachmoi/)', 'Đăng ký thử 1 khách mời có chữ [TEST], xác nhận lưu đúng vào Sheet Dang_Ky_Khach_Moi', '../Khachmoi/'],
  ['qa_khachmoi_archive', 'Kho Video các năm trước (/Khachmoi/)', 'Mở mục xem lại năm 2025, kiểm tra phát mượt Playlist YouTube và ẩn các năm chưa có dữ liệu', '../Khachmoi/'],
  ['qa_daisu_form', 'Cổng Đại sứ (/DaiSu/) & Google Form', 'Thử chọn 63 tỉnh thành cũ + Hoàng Sa/Trường Sa, tải ảnh kiểm tra tự đổi tên <MaSo>_<HO_TEN>.jpg', '../DaiSu/'],
  ['qa_bando', 'Bản đồ Đại sứ (/BanDoDaiSu/)', 'Kiểm tra hiển thị đúng điểm Đại sứ trên bản đồ Việt Nam và lọc nhanh theo cụm/tỉnh', '../BanDoDaiSu/'],
  ['qa_quay_16s', 'Sân khấu Quay thưởng 16 giây (/QuayThuong/)', 'Quay thử 1 lượt, kiểm tra vòng quay mượt khớp đếm ngược 16 giây, âm thanh & popup 3D logo GEMS', '../QuayThuong/'],
  ['qa_quay_absent', 'Loại trừ khách vắng mặt trên Zoom', 'Thử bấm Vắng mặt – Loại & Quay lại, xác nhận người vắng bị loại vĩnh viễn khỏi các lượt sau', '../QuayThuong/'],
  ['qa_quay_reset', 'Reset sạch dữ liệu chạy thử trước giờ G', 'Bấm Reset Kết quả Chốt giải & Xóa khách [TEST], xác nhận danh sách trúng thưởng về 0', '#reset'],
  ['qa_video_btc', 'Bàn Điều phối Chiếu Video (/DieuPhoiVideo/)', 'Phát thử các video theo khung giờ kịch bản và kiểm tra chia sẻ âm thanh trên Zoom', '../DieuPhoiVideo/'],
  ['qa_zoom_info', 'Thông tin Zoom & Mã PIN Ban Tổ Chức', 'Xác nhận đúng ID/Pass Zoom chính thức ở Cau_Hinh_Su_Kien và mã PIN ở Bao_Mat_BTC', '#settings'],
  ['qa_public_lock', 'Khóa công bố kết quả trước giờ quay', 'Xác nhận công tắc Public Danh sách Trúng thưởng đang TẮT cho đến khi BTC chủ động bật', '#settings']
];

function initQaChecklistTab_(ss, year) {
  const yrStr = String(year || new Date().getFullYear());
  let sh = ss.getSheetByName(QA_TAB_NAME);
  if (!sh) {
    sh = ss.insertSheet(QA_TAB_NAME);
    sh.getRange(1, 1, 1, 7).setValues([['Nam', 'Ma_Kiem_Thu', 'Hang_Muc', 'Huong_Dan_Kiem_Thu', 'Duong_Dan', 'Trang_Thai_Pass', 'Thoi_Gian_Xac_Nhan']]);
    sh.getRange(1, 1, 1, 7).setBackground('#0C4A6E').setFontColor('#FFFFFF').setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  const rows = sh.getDataRange().getValues();
  const hasYr = rows.slice(1).some(r => String(r[0]).trim() === yrStr);
  if (!hasYr) {
    const seed = DEFAULT_QA_ITEMS.map(item => [yrStr, item[0], item[1], item[2], item[3], 'FALSE', '']);
    sh.getRange(sh.getLastRow() + 1, 1, seed.length, 7).setValues(seed);
  }
  return sh;
}

function getQaChecklist_(ss, year) {
  const yrStr = String(year || new Date().getFullYear());
  const sh = initQaChecklistTab_(ss, yrStr);
  const rows = sh.getDataRange().getValues();
  const items = [];
  for (let r = 1; r < rows.length; r++) {
    if (String(rows[r][0]).trim() !== yrStr) continue;
    items.push({
      id: String(rows[r][1] || '').trim(),
      title: String(rows[r][2] || '').trim(),
      guide: String(rows[r][3] || '').trim(),
      route: String(rows[r][4] || '').trim(),
      passed: String(rows[r][5] || '').toUpperCase() === 'TRUE',
      checkedAt: String(rows[r][6] || '').trim()
    });
  }
  return items;
}

function updateQaItem_(ss, year, itemId, passed) {
  const yrStr = String(year || new Date().getFullYear());
  const sh = initQaChecklistTab_(ss, yrStr);
  const rows = sh.getDataRange().getValues();
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm');
  for (let r = 1; r < rows.length; r++) {
    if (String(rows[r][0]).trim() === yrStr && String(rows[r][1]).trim() === String(itemId).trim()) {
      const isPass = Boolean(passed);
      sh.getRange(r + 1, 6).setValue(isPass ? 'TRUE' : 'FALSE');
      sh.getRange(r + 1, 7).setValue(isPass ? nowStr : '');
      sh.getRange(r + 1, 1, 1, 7).setBackground(isPass ? '#DCFCE7' : '#F8FAFC');
      break;
    }
  }
  return getQaChecklist_(ss, yrStr);
}

function resetWinnersForYear_(ss, year, deleteTestGuests) {
  const yrStr = String(year || new Date().getFullYear());
  let removedWinners = 0;
  let restoredGuests = 0;
  let removedTestGuests = 0;

  // 1. Xóa toàn bộ kết quả chốt giải của năm đang chọn
  const wSheet = ss.getSheetByName(TABS.WINNERS);
  if (wSheet) {
    const wRows = wSheet.getDataRange().getValues();
    for (let r = wRows.length - 1; r >= 1; r--) {
      if (String(wRows[r][1]).trim() === yrStr) {
        wSheet.deleteRow(r + 1);
        removedWinners++;
      }
    }
  }

  // 2. Mở lại trạng thái Chờ quay cho tất cả khách mời của năm đó (và xóa khách [TEST] nếu yêu cầu)
  const gSheet = ss.getSheetByName(TABS.GUESTS);
  if (gSheet) {
    const gRows = gSheet.getDataRange().getValues();
    for (let r = gRows.length - 1; r >= 1; r--) {
      if (String(gRows[r][1]).trim() !== yrStr) continue;
      const gName = String(gRows[r][3] || '').toUpperCase();
      if (deleteTestGuests && (gName.indexOf('[TEST]') > -1 || gName.indexOf('TEST ') === 0)) {
        gSheet.deleteRow(r + 1);
        removedTestGuests++;
      } else {
        const st = String(gRows[r][9] || '').trim();
        if (st && st !== 'Chờ quay') {
          gSheet.getRange(r + 1, 10).setValue('Chờ quay');
          restoredGuests++;
        }
      }
    }
  }

  capNhatBangDieuKhienVaCanhBao_(ss);
  return {
    status: 'ok',
    removedWinners: removedWinners,
    restoredGuests: restoredGuests,
    removedTestGuests: removedTestGuests,
    message: 'Đã reset ' + removedWinners + ' kết quả chốt giải, khôi phục ' + restoredGuests + ' khách mời về Chờ quay' + (removedTestGuests > 0 ? (' và xóa ' + removedTestGuests + ' khách [TEST]') : '') + '!'
  };
}

function seedTestGuestsForYear_(ss, year) {
  const yrStr = String(year || new Date().getFullYear());
  const gSheet = ss.getSheetByName(TABS.GUESTS);
  if (!gSheet) return { status: 'error', message: 'Không tìm thấy bảng Dang_Ky_Khach_Moi' };
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm');
  const samples = [
    [nowStr, yrStr, 'TEST-' + yrStr.slice(-2) + '01', '[TEST] NGUYỄN VĂN AN', '0901000001', 'test1@gems.vn', 'TP. Hồ Chí Minh', '0301DS - VŨ THỊ HOA', 'Chạy thử hệ thống quay thưởng', 'Chờ quay'],
    [nowStr, yrStr, 'TEST-' + yrStr.slice(-2) + '02', '[TEST] TRẦN THỊ BÌNH', '0901000002', 'test2@gems.vn', 'Hà Nội', '0101DS - HOÀNG THANH HUỆ', 'Chạy thử hệ thống quay thưởng', 'Chờ quay'],
    [nowStr, yrStr, 'TEST-' + yrStr.slice(-2) + '03', '[TEST] LÊ HOÀNG CƯỜNG', '0901000003', 'test3@gems.vn', 'Đà Nẵng', 'Khách mời Tự do', 'Chạy thử hệ thống quay thưởng', 'Chờ quay']
  ];
  gSheet.getRange(gSheet.getLastRow() + 1, 1, samples.length, 10).setValues(samples);
  return { status: 'ok', added: samples.length, message: 'Đã tạo 3 khách mời mẫu [TEST] để kiểm thử vòng quay!' };
}

function resetKetQuaChotGiaiThuCong() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.alert('Xác nhận Reset Kết quả Chốt giải', 'Thao tác này sẽ xóa toàn bộ danh sách trúng thưởng của năm hiện tại và khôi phục khách mời về trạng thái Chờ quay (dùng sau khi chạy thử). Bạn có chắc chắn muốn thực hiện?', ui.ButtonSet.YES_NO);
  if (res === ui.Button.YES) {
    const out = resetWinnersForYear_(SpreadsheetApp.getActiveSpreadsheet(), new Date().getFullYear(), false);
    ui.alert(out.message);
  }
}


// =========================================================================
// V7 PUBLIC SNAPSHOT CHO GITHUB ACTIONS (TẢI SẴN LÊN CDN - 0% LỘ DỮ LIỆU KÍN)
// =========================================================================
function buildPublicSnapshot_(ss, year) {
  const yrStr = String(year || new Date().getFullYear());
  const eventCfg = readEventConfig_(ss, yrStr);
  const prizes = readPrizes_(ss, yrStr, eventCfg ? eventCfg.prizeDriveFolder : '');
  const ambassadors = readAmbassadorsFull_(ss, false);
  const ambSchema = readAmbassadorSchema_(ss);
  const archives = readValidArchives_(ss, yrStr);
  const allGuestsSnap = readGuests_(ss, yrStr);
  const allWinners = readWinners_(ss, yrStr);
  const publicWinners = (eventCfg && eventCfg.publicSettings && eventCfg.publicSettings.showWinners)
    ? allWinners.map(w => ({ ...w, phone: maskPhone_(w.phone) }))
    : [];

  return {
    status: 'ok',
    totalRegistrations: allGuestsSnap.filter(function(g){ return String(g.name || '').indexOf('[TEST]') === -1; }).length,
    registeredPhoneHashes: buildGuestFieldHashes_(allGuestsSnap, 'phone'),
    registeredEmailHashes: buildGuestFieldHashes_(allGuestsSnap, 'email'),
    vipGuests: readVipGuests_(ss),
    snapshotVersion: 'v13',
    generatedAt: Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm:ss'),
    year: yrStr,
    eventConfig: eventCfg,
    prizes: prizes,
    ambassadors: ambassadors,
    ambassadorSchema: ambSchema,
    archives: archives,
    publicWinners: publicWinners
  };
}


function ensureVipGuestsSheet_(ss) {
  let s = ss.getSheetByName(TABS.VIP_GUESTS);
  if (!s) {
    s = ss.insertSheet(TABS.VIP_GUESTS);
    const headers = ['Nam', 'ThuTu', 'HoTen', 'ChucDanh', 'TrangThai'];
    s.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold').setBackground('#07193D').setFontColor('#FCE8A6');
    const seed = [["2025", 1, "Ths. Vũ Thị Thảo", "Hiệu trưởng Trường Cao Đẳng Y Dược Cộng Đồng", "Đang hiển thị"], ["2025", 2, "Đại tá - Bác Sĩ TTND Quách Văn Mích", "Nguyên Giám Đốc Viện Y Học Hàng Không", "Đang hiển thị"], ["2025", 3, "Thầy Chân Không Không", "Ủy viên BCH Trung Ương · Trưởng Ban Từ Thiện Hội Giáo Dục Chăm Sóc Sức Khỏe Cộng Đồng Việt Nam", "Đang hiển thị"], ["2025", 4, "Đại Đức Thích Minh Mẫn", "Chủ nhiệm CLB Thiện Nguyện Sen Hồng", "Đang hiển thị"], ["2025", 5, "Thầy Phước Minh", "Người sáng lập Cộng Đồng Tỉnh Thức Beli", "Đang hiển thị"], ["2025", 6, "Bùi Xuân Tiệp", "Chủ phòng khám siêu âm", "Đang hiển thị"], ["2025", 7, "Anh Trường Đoàn", "Sáng lập Mother Nature", "Đang hiển thị"], ["2025", 8, "Ngô Thuần Oanh", "Bác sĩ Thuần Chay · Chuyên gia trị liệu tự nhiên", "Đang hiển thị"], ["2025", 9, "Bs. Đỗ Thị Hồng Hưởng", "Phó Viện Trưởng Viện Y Dược Chữa Lành", "Đang hiển thị"], ["2025", 10, "Thầy Phạm Đức Định", "Lương Y · Tác giả · Diễn giả · Kỷ lục gia", "Đang hiển thị"], ["2025", 11, "Lương Y Huyền Chân Tử", "Khách mời Danh dự", "Đang hiển thị"], ["2025", 12, "Lê Thị Hồng Nhung", "Nhà Giáo", "Đang hiển thị"], ["2025", 13, "Metta Coach Diệu Minh", "Metta Coach", "Đang hiển thị"], ["2025", 14, "Đầu bếp Trần Cao Trí", "Chuyên gia Ẩm thực", "Đang hiển thị"], ["2025", 15, "Phạm Thị Thu Hiền", "Health Coach", "Đang hiển thị"], ["2025", 16, "Trần Thanh Nga", "Bác sĩ Thuần Chay", "Đang hiển thị"], ["2025", 17, "Tiến sĩ Trần Thị Kim Liên", "Health Coach", "Đang hiển thị"], ["2025", 18, "Đỗ Như Hoa", "Chuyên gia Sức khỏe", "Đang hiển thị"], ["2025", 19, "Đặng Tiến Thành", "Life Coach", "Đang hiển thị"], ["2025", 20, "Mr. Trần Việt Quân", "Founder Viện Đào Tạo Bách Khoa BKE", "Đang hiển thị"], ["2025", 21, "Lương Y Cao Ngọc Lâm", "Khách mời Danh dự", "Đang hiển thị"], ["2025", 22, "Phạm Nam Thanh", "Nhà sáng lập thương hiệu Sữa Hạt Biết Ơn", "Đang hiển thị"], ["2025", 23, "Chị Mai Trần", "Master Mentor Wit", "Đang hiển thị"], ["2025", 24, "Metta Hoài Song", "Khách mời Danh dự", "Đang hiển thị"], ["2025", 25, "Thương Tuệ An", "Master Tâm Y Dung", "Đang hiển thị"], ["2025", 26, "Lê Văn Trung", "Khách mời Danh dự", "Đang hiển thị"], ["2025", 27, "Gs. Ts. Bs Nguyễn Công Khanh", "Viện trưởng Viện IPPED", "Đang hiển thị"], ["2025", 28, "Lương Y Nguyễn Văn Chung", "Khách mời Danh dự", "Đang hiển thị"], ["2025", 29, "Tiến sĩ Nguyễn Ngọc Tùng", "Khách mời Danh dự", "Đang hiển thị"], ["2025", 30, "Mrs. Nguyễn Đoàn Kim Sơn", "Khách mời Danh dự", "Đang hiển thị"], ["2025", 31, "Tiến sĩ Thích Đồng Lực", "Trụ trì Chùa Giác Phong", "Đang hiển thị"], ["2025", 32, "Mrs. Phùng Thị Thùy Dung", "Giám đốc Trung tâm An Việt", "Đang hiển thị"], ["2025", 33, "Mrs. Trần Thị Thủy", "Khách mời Danh dự", "Đang hiển thị"], ["2025", 34, "Mrs. Vương Lợi", "Master Mentor Wit", "Đang hiển thị"], ["2025", 35, "Mrs. Tại Thị Minh Huệ", "CEO Công ty Cổ phần TMĐT 5K", "Đang hiển thị"], ["2025", 36, "Mrs. Lan Ý", "Phó Tổng Giám đốc Công ty Cổ phần TMĐT 5K", "Đang hiển thị"], ["2025", 37, "Mr. Lê Thế Công", "Nhà sáng lập Công ty Cổ phần TMĐT 5K", "Đang hiển thị"], ["2025", 38, "Thầy Thích Diệu Quang", "Trụ trì Chùa Quán Thế Âm Thế Trạch Hà Nội", "Đang hiển thị"]];
    if (seed.length) s.getRange(2, 1, seed.length, headers.length).setValues(seed);
    s.setFrozenRows(1);
    s.setColumnWidths(1, 5, 180);
    s.setColumnWidth(3, 280);
    s.setColumnWidth(4, 380);
  }
  return s;
}

function readVipGuests_(ss) {
  const s = ensureVipGuestsSheet_(ss);
  const rows = s.getDataRange().getValues();
  const out = [];
  for (let r = 1; r < rows.length; r++) {
    const name = String(rows[r][2] || '').trim();
    // Hỗ trợ cả bố cục 5 cột (TrangThai ở cột 5) và 7 cột cũ (TrangThai ở cột 6)
    const status = String((rows[r].length >= 6 ? rows[r][5] : rows[r][4]) || 'Đang hiển thị').trim();
    if (!name || status.toLowerCase().indexOf('ẩn') !== -1) continue;
    out.push({
      year: String(rows[r][0] || new Date().getFullYear()).trim(),
      order: Number(rows[r][1]) || r,
      name: name,
      title: String(rows[r][3] || '').trim(),
      status: status
    });
  }
  return out;
}


/**
 * Tự động gửi Email xác nhận đăng ký chuyên nghiệp có Logo GEMS căn giữa phía trên
 */
function sendGuestConfirmationEmail_(ss, year, info) {
  const toEmail = String((info && info.email) || '').trim();
  if (!toEmail || !/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(toEmail)) return false;

  const cfg = readEventConfig_(ss, year) || {};
  const eventTitle = cfg.eventTitle || 'KẾT TINH HÀNH TRÌNH – VƯƠN TẦM SỨ MỆNH';
  const eventTime = cfg.eventTime || '19h30, Chủ nhật, 03/01/2027 (Đón khách từ 19h15)';
  const zoomId = cfg.zoomId || '924 0009 4334';
  const zoomPass = cfg.zoomPass || '777777';
  const zoomUrl = cfg.zoomUrl || 'https://zoom.us/j/92400094334?pwd=MqIna6PXwD3B5akeGE2P7Q1g96VSn6.1';
  const logoUrl = 'https://tapdoangems-viennghiencuuyhocsusong.github.io/YEP/assets/gems_logo.png';
  const esc = function(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };

  const subject = '[GEMS - LIMES] Xác nhận đăng ký & Mã dự thưởng ' + info.code + ' – ' + eventTitle;
  const htmlBody =
    '<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"></head>' +
    '<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:\'Be Vietnam Pro\',\'Segoe UI\',Arial,sans-serif;color:#1e293b;">' +
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:28px 12px;">' +
    '<tr><td align="center">' +
    '<table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #dbeafe;box-shadow:0 12px 32px rgba(2,132,199,0.12);">' +
      '<tr><td align="center" style="background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%);padding:28px 24px 24px;text-align:center;">' +
        '<div style="display:inline-block;background:#ffffff;border-radius:50%;padding:6px;box-shadow:0 4px 14px rgba(0,0,0,0.18);margin-bottom:12px;">' +
          '<img src="' + logoUrl + '" alt="Logo Tập Đoàn GEMS" width="76" height="76" style="display:block;border-radius:50%;object-fit:contain;" />' +
        '</div>' +
        '<div style="font-size:12px;font-weight:700;letter-spacing:1.2px;color:#e0f2fe;text-transform:uppercase;">CÔNG TY CỔ PHẦN TẬP ĐOÀN GEMS &amp; VIỆN NGHIÊN CỨU Y HỌC SỰ SỐNG</div>' +
        '<div style="font-size:21px;font-weight:900;color:#ffffff;margin-top:8px;line-height:1.3;">' + esc(eventTitle) + '</div>' +
        '<div style="font-size:13px;color:#fde68a;font-weight:600;margin-top:6px;">Tổng kết ' + esc(year) + ' – Định hướng ' + esc(Number(year) + 1) + '</div>' +
      '</td></tr>' +
      '<tr><td style="padding:28px 28px 20px;">' +
        '<p style="margin:0 0 12px;font-size:15px;line-height:1.6;">Kính chào Quý khách <strong style="color:#0369a1;">' + esc(info.name) + '</strong>,</p>' +
        '<p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#475569;">Ban Tổ Chức trân trọng xác nhận Quý vị đã đăng ký tham dự thành công chương trình. Dưới đây là <strong>Mã dự thưởng chính thức</strong> dùng để tham gia 3 đợt quay số may mắn trực tiếp trên Zoom:</p>' +
        '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:linear-gradient(180deg,#f0f9ff 0%,#e0f2fe 100%);border:2px solid #38bdf8;border-radius:14px;margin-bottom:22px;">' +
          '<tr><td align="center" style="padding:20px 16px;text-align:center;">' +
            '<div style="font-size:11px;font-weight:800;letter-spacing:1.4px;color:#0369a1;text-transform:uppercase;">MÃ DỰ THƯỞNG CHÍNH THỨC CỦA BẠN</div>' +
            '<div style="font-size:32px;font-weight:900;letter-spacing:2px;color:#0284c7;margin:8px 0 6px;">' + esc(info.code) + '</div>' +
            '<div style="font-size:12px;color:#334155;">Vui lòng lưu lại mã này và có mặt trực tiếp trên Zoom trong khung giờ quay thưởng.</div>' +
          '</td></tr>' +
        '</table>' +
        '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:22px;font-size:13.5px;">' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748b;width:40%;">Họ và tên</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0f172a;">' + esc(info.name) + '</td></tr>' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748b;">Số điện thoại / Zalo</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0f172a;">' + esc(info.phone) + '</td></tr>' +
          (info.province ? '<tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748b;">Tỉnh / Thành phố</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0f172a;">' + esc(info.province) + '</td></tr>' : '') +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748b;">Đại sứ mời / Nhóm</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0369a1;">' + esc(info.ambLabel || 'Khách mời tự do') + '</td></tr>' +
        '</table>' +
        '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fffbeb;border:1px solid #fcd34d;border-radius:14px;margin-bottom:22px;">' +
          '<tr><td style="padding:18px 20px;">' +
            '<div style="font-size:13px;font-weight:800;color:#92400e;text-transform:uppercase;margin-bottom:8px;">THÔNG TIN THAM GIA PHÒNG ZOOM</div>' +
            '<div style="font-size:13.5px;line-height:1.7;color:#1e293b;">' +
              '<strong>Thời gian:</strong> ' + esc(eventTime) + '<br/>' +
              '<strong>ID cuộc họp:</strong> <span style="color:#0369a1;font-weight:800;">' + esc(zoomId) + '</span><br/>' +
              '<strong>Mật mã:</strong> <span style="color:#0369a1;font-weight:800;">' + esc(zoomPass) + '</span>' +
            '</div>' +
            '<div style="text-align:center;margin-top:14px;">' +
              '<a href="' + esc(zoomUrl) + '" style="display:inline-block;background:linear-gradient(135deg,#0284c7,#0369a1);color:#ffffff;text-decoration:none;font-weight:800;font-size:13.5px;padding:11px 26px;border-radius:9999px;">Vào phòng Zoom trực tuyến</a>' +
            '</div>' +
          '</td></tr>' +
        '</table>' +
        '<p style="margin:0;font-size:13px;color:#64748b;text-align:center;font-style:italic;">Gieo hạt tri thức – Nối mạch yêu thương. Kính chúc Quý vị một năm mới An Khang &amp; Thịnh Vượng!</p>' +
      '</td></tr>' +
      '<tr><td align="center" style="background:#f8fafc;padding:16px 24px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">' +
        '<strong>CÔNG TY CỔ PHẦN TẬP ĐOÀN GEMS</strong> – Kiến tạo nguồn sống xanh<br/>Email xác nhận tự động từ Hệ thống Sự kiện GEMS – Viện Nghiên cứu Y học Sự sống' +
      '</td></tr>' +
    '</table>' +
    '</td></tr></table></body></html>';

  MailApp.sendEmail({
    to: toEmail,
    subject: subject,
    name: 'Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống',
    htmlBody: htmlBody
  });
  return true;
}


function sha256Hex_(str) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(str || ''), Utilities.Charset.UTF_8);
  return bytes.map(function(b) {
    const v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? '0' + v : v;
  }).join('');
}

function buildGuestFieldHashes_(guests, field) {
  const seen = {};
  const out = [];
  (guests || []).forEach(function(g) {
    let val = '';
    if (field === 'phone') val = String(g.phone || '').replace(/[^0-9]/g, '');
    else if (field === 'email') val = String(g.email || '').trim().toLowerCase();
    if (!val) return;
    const h = sha256Hex_(val);
    if (!seen[h]) { seen[h] = true; out.push(h); }
  });
  return out;
}
