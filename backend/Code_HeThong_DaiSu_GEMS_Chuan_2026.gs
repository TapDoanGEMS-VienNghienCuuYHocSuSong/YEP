/**
 * ============================================================================
 * HỆ THỐNG DỮ LIỆU GỐC ĐẠI SỨ GEMS (MASTER DATABASE & AUTO-RENAME FORM)
 * ============================================================================
 * - Lưu trữ theo năm chuyên nghiệp trên Google Drive (2026, 2027, ...)
 * - Danh sách bản đồ 64 tỉnh thành cũ + Quần đảo Hoàng Sa & Trường Sa
 * - Tự động đổi tên mọi file ảnh/tài liệu theo chuẩn:
 *   [Mã số] - [Họ và tên] - [Loại file]_[Năm]_[STT].[đuôi file]
 * - Dữ liệu gốc tự động cập nhật (Upsert) theo Mã số Đại sứ + lưu lịch sử nhiều năm
 * - Tích hợp sẵn JSON API (doGet) để kết nối WebApp / Bản đồ Việt Nam / GitHub Pages
 * ============================================================================
 */

const CONFIG = {
  ROOT_FOLDER_ID: '1hTgcnYbLS1Dr2rNMcF8KuxphdJuo-NU9', // Thư mục 00_He_Thong_Du_Lieu_Goc_Dai_Su
  DEFAULT_YEAR: 2026,
  NEW_AMBASSADOR_OPTION: '➕ ĐẠI SỨ MỚI (Chưa có trong danh sách)',
  SHEET_NAMES: {
    MASTER: 'Master_Dai_Su',
    HISTORY: 'Lich_Su_Nop_Form',
    PROVINCES: 'Thong_Ke_64_Tinh_Thanh',
    CONFIG: 'Cau_Hinh_He_Thong'
  }
};

// Danh sách gốc 46 Đại sứ từ file DANH SÁCH ĐẠI SỨ 2026.xlsx
// Cấu trúc: [Mã rút gọn, Mã nhân viên, Họ và tên, Cụm/Nhóm]
const INITIAL_AMBASSADORS = [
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

// Danh sách bản đồ 64 tỉnh thành cũ + Quần đảo Hoàng Sa & Trường Sa
const PROVINCES_64_AND_ISLANDS = [
  "An Giang",
  "Bà Rịa – Vũng Tàu",
  "Bắc Giang",
  "Bắc Kạn",
  "Bạc Liêu",
  "Bắc Ninh",
  "Bến Tre",
  "Bình Định",
  "Bình Dương",
  "Bình Phước",
  "Bình Thuận",
  "Cà Mau",
  "TP. Cần Thơ",
  "Cao Bằng",
  "TP. Đà Nẵng",
  "Đắk Lắk",
  "Đắk Nông",
  "Điện Biên",
  "Đồng Nai",
  "Đồng Tháp",
  "Gia Lai",
  "Hà Giang",
  "Hà Nam",
  "TP. Hà Nội",
  "Hà Tây (cũ)",
  "Hà Tĩnh",
  "Hải Dương",
  "TP. Hải Phòng",
  "Hậu Giang",
  "Hòa Bình",
  "Hưng Yên",
  "Khánh Hòa",
  "Kiên Giang",
  "Kon Tum",
  "Lai Châu",
  "Lâm Đồng",
  "Lạng Sơn",
  "Lào Cai",
  "Long An",
  "Nam Định",
  "Nghệ An",
  "Ninh Bình",
  "Ninh Thuận",
  "Phú Thọ",
  "Phú Yên",
  "Quảng Bình",
  "Quảng Nam",
  "Quảng Ngãi",
  "Quảng Ninh",
  "Quảng Trị",
  "Sóc Trăng",
  "Sơn La",
  "Tây Ninh",
  "Thái Bình",
  "Thái Nguyên",
  "Thanh Hóa",
  "Thừa Thiên Huế",
  "Tiền Giang",
  "TP. Hồ Chí Minh",
  "Trà Vinh",
  "Tuyên Quang",
  "Vĩnh Long",
  "Vĩnh Phúc",
  "Yên Bái",
  "Quần đảo Hoàng Sa (TP. Đà Nẵng)",
  "Quần đảo Trường Sa (Tỉnh Khánh Hòa)"
];

/**
 * BƯỚC 1: CHẠY HÀM NÀY 1 LẦN DUY NHẤT ĐỂ KHỞI TẠO TOÀN BỘ HỆ THỐNG
 */
function khoiTaoHeThongDaiSu() {
  const rootFolder = DriveApp.getFolderById(CONFIG.ROOT_FOLDER_ID);
  const yearFolders = ensureYearFolderStructure_(rootFolder, CONFIG.DEFAULT_YEAR);

  // 1. Tạo Google Sheet Master Database
  const ss = SpreadsheetApp.create('Master_Du_Lieu_Goc_Dai_Su_GEMS');
  ss.setSpreadsheetLocale('en_US'); // Tránh lỗi cú pháp công thức #ERROR! trên Sheets tiếng Việt
  const ssFile = DriveApp.getFileById(ss.getId());
  ssFile.moveTo(rootFolder);

  // --- Tab 1: Master_Dai_Su ---
  const masterSheet = ss.getSheets()[0];
  masterSheet.setName(CONFIG.SHEET_NAMES.MASTER);
  const masterHeaders = [
    'Mã rút gọn',
    'Mã nhân viên',
    'Họ và tên',
    'Cụm / Nhóm',
    'Năm cập nhật',
    'Tỉnh / Thành phố (64 tỉnh cũ)',
    'Địa chỉ chi tiết',
    'Số điện thoại / Zalo',
    'Email',
    'Link Ảnh chân dung',
    'Link Ảnh hoạt động / Tư liệu',
    'Link Hồ sơ / File liên quan',
    'Giới thiệu / Thông điệp',
    'Trạng thái hồ sơ',
    'Cập nhật lần cuối'
  ];
  masterSheet.getRange(1, 1, 1, masterHeaders.length).setValues([masterHeaders]);
  styleHeaderRow_(masterSheet, masterHeaders.length, '#0B3D6B');

  const initialRows = INITIAL_AMBASSADORS.map(item => [
    item[0], item[1], item[2], item[3],
    CONFIG.DEFAULT_YEAR, '', '', '', '', '', '', '', '', 'Chưa cập nhật', ''
  ]);
  masterSheet.getRange(2, 1, initialRows.length, masterHeaders.length).setValues(initialRows);
  masterSheet.setFrozenRows(1);

  // --- Tab 2: Lich_Su_Nop_Form ---
  const historySheet = ss.insertSheet(CONFIG.SHEET_NAMES.HISTORY);
  const historyHeaders = [
    'Thời gian nộp',
    'Năm',
    'Mã rút gọn',
    'Mã nhân viên',
    'Họ và tên',
    'Tỉnh / Thành phố',
    'Địa chỉ chi tiết',
    'Số điện thoại / Zalo',
    'Email',
    'Ảnh chân dung (đã đổi tên)',
    'Ảnh hoạt động / Tư liệu',
    'Hồ sơ / File liên quan',
    'Giới thiệu / Thông điệp'
  ];
  historySheet.getRange(1, 1, 1, historyHeaders.length).setValues([historyHeaders]);
  styleHeaderRow_(historySheet, historyHeaders.length, '#1A5276');
  historySheet.setFrozenRows(1);

  // --- Tab 3: Thong_Ke_64_Tinh_Thanh ---
  const provSheet = ss.insertSheet(CONFIG.SHEET_NAMES.PROVINCES);
  provSheet.getRange(1, 1, 1, 3).setValues([['Tỉnh / Thành phố / Quần đảo', 'Số lượng Đại sứ', 'Ghi chú bản đồ']]);
  styleHeaderRow_(provSheet, 3, '#145A32');

  const provRows = PROVINCES_64_AND_ISLANDS.map((p, idx) => {
    const rowNum = idx + 2;
    const note = (p.indexOf('Hoàng Sa') > -1 || p.indexOf('Trường Sa') > -1)
      ? 'Chủ quyền biển đảo Việt Nam'
      : (p.indexOf('Hà Tây') > -1 ? 'Tỉnh cũ (trước 2008)' : '63 tỉnh/thành cũ');
    return [p, `=COUNTIF(${CONFIG.SHEET_NAMES.MASTER}!$F$2:$F$1000, A${rowNum})`, note];
  });
  provSheet.getRange(2, 1, provRows.length, 3).setValues(provRows);
  const totalRow = provRows.length + 2;
  provSheet.getRange(totalRow, 1, 1, 3).setValues([[
    'TỔNG CỘNG ĐẠI SỨ ĐÃ CẬP NHẬT',
    `=SUM(B2:B${totalRow - 1})`,
    'Tự động thống kê theo Master_Dai_Su'
  ]]);
  provSheet.getRange(totalRow, 1, 1, 3).setFontWeight('bold').setBackground('#EAFAF1');
  provSheet.setFrozenRows(1);

  // --- Tab 4: Cau_Hinh_He_Thong ---
  const cfgSheet = ss.insertSheet(CONFIG.SHEET_NAMES.CONFIG);
  cfgSheet.getRange(1, 1, 1, 3).setValues([['Tham số', 'Giá trị', 'Hướng dẫn sử dụng']]);
  styleHeaderRow_(cfgSheet, 3, '#7D6608');

  // 2. Tạo Google Form thu thập thông tin Đại sứ
  const form = FormApp.create('HỒ SƠ DỮ LIỆU GỐC ĐẠI SỨ GEMS – CẬP NHẬT ĐỊNH KỲ');
  form.setDescription(
    'Biểu mẫu thu thập thông tin, hình ảnh và địa phương sinh sống (theo bản đồ 64 tỉnh thành cũ cùng Quần đảo Hoàng Sa & Trường Sa) để làm Dữ liệu gốc cho toàn bộ hệ thống GEMS.\n\n' +
    'Lưu ý: Mọi file ảnh và tài liệu gửi lên sẽ tự động được hệ thống đổi tên theo [Mã số] - [Họ và tên] và lưu trữ khoa học theo từng năm.'
  );
  form.setAllowResponseEdits(true);
  form.setCollectEmail(false);

  const formFile = DriveApp.getFileById(form.getId());
  formFile.moveTo(rootFolder);

  // Phần 1: Định danh Đại sứ
  form.addSectionHeaderItem()
    .setTitle('PHẦN 1: THÔNG TIN ĐỊNH DANH ĐẠI SỨ')
    .setHelpText('Vui lòng chọn đúng Mã số & Họ tên của anh/chị trong danh sách. Nếu là Đại sứ mới chưa có tên, chọn mục cuối cùng và điền thêm ở 2 ô bên dưới.');

  const dropdownChoices = INITIAL_AMBASSADORS.map(a => `${a[0]} | ${a[2]} | ${a[1]}`);
  dropdownChoices.push(CONFIG.NEW_AMBASSADOR_OPTION);

  form.addListItem()
    .setTitle('Chọn Đại sứ (Mã số – Họ và tên)')
    .setChoiceValues(dropdownChoices)
    .setRequired(true);

  form.addTextItem()
    .setTitle('Nếu chọn ĐẠI SỨ MỚI: Nhập Mã số Đại sứ (VD: 0332DS)')
    .setRequired(false);

  form.addTextItem()
    .setTitle('Nếu chọn ĐẠI SỨ MỚI: Nhập Họ và tên đầy đủ')
    .setRequired(false);

  // Phần 2: Địa phương & Liên hệ
  form.addPageBreakItem()
    .setTitle('PHẦN 2: ĐỊA PHƯƠNG SINH SỐNG & LIÊN HỆ')
    .setHelpText('Chọn đúng Tỉnh/Thành phố đang sinh sống theo danh sách bản đồ 64 tỉnh thành cũ (bao gồm Quần đảo Hoàng Sa & Trường Sa).');

  form.addListItem()
    .setTitle('Tỉnh / Thành phố đang sinh sống (Bản đồ 64 tỉnh thành cũ & Hoàng Sa – Trường Sa)')
    .setChoiceValues(PROVINCES_64_AND_ISLANDS)
    .setRequired(true);

  form.addTextItem()
    .setTitle('Địa chỉ chi tiết (Phường/Xã, Quận/Huyện)')
    .setRequired(false);

  form.addTextItem()
    .setTitle('Số điện thoại / Zalo')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Email liên hệ')
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Giới thiệu ngắn / Thông điệp Đại sứ (không bắt buộc)')
    .setRequired(false);

  // Phần 3: Tải lên hình ảnh & file liên quan
  form.addPageBreakItem()
    .setTitle('PHẦN 3: HÌNH ẢNH & TÀI LIỆU ĐÍNH KÈM')
    .setHelpText(
      'QUẢN TRỊ VIÊN LƯU Ý (làm 1 lần trong 30 giây): Do giới hạn API của Google Forms, hãy bấm nút (+) ngay bên dưới tiêu đề này để thêm 3 câu hỏi dạng "Tải tệp lên":\n' +
      '1) Ảnh chân dung Đại sứ (chất lượng cao)\n' +
      '2) Ảnh hoạt động / Tư liệu kèm theo\n' +
      '3) Hồ sơ / File đính kèm liên quan (không bắt buộc)\n' +
      'Sau khi thêm, hệ thống sẽ TỰ ĐỘNG đổi tên và phân loại vào đúng thư mục năm!'
    );

  // Liên kết Form với Master Sheet
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // Lưu cấu hình vào tab Cau_Hinh_He_Thong
  const cfgRows = [
    ['NAM_HIEN_TAI', CONFIG.DEFAULT_YEAR, 'Đổi sang 2027, 2028... khi bước sang năm mới'],
    ['ROOT_FOLDER_ID', CONFIG.ROOT_FOLDER_ID, 'Thư mục gốc 00_He_Thong_Du_Lieu_Goc_Dai_Su'],
    ['SHEET_ID', ss.getId(), 'ID file Master Google Sheet'],
    ['FORM_ID', form.getId(), 'ID Google Form thu thập'],
    ['FORM_EDIT_URL', form.getEditUrl(), 'Link quản trị (mở để thêm 3 câu hỏi Tải tệp lên)'],
    ['FORM_PUBLIC_URL', form.getPublishedUrl(), 'Link gửi cho các Đại sứ điền thông tin'],
    ['FOLDER_NAM_HIEN_TAI_URL', yearFolders.yearFolder.getUrl(), 'Thư mục lưu trữ năm ' + CONFIG.DEFAULT_YEAR]
  ];
  cfgSheet.getRange(2, 1, cfgRows.length, 3).setValues(cfgRows);
  cfgSheet.autoResizeColumns(1, 3);

  // Lưu ID vào ScriptProperties để trigger và menu hoạt động ổn định
  const props = PropertiesService.getScriptProperties();
  props.setProperties({
    SHEET_ID: ss.getId(),
    FORM_ID: form.getId(),
    ROOT_FOLDER_ID: CONFIG.ROOT_FOLDER_ID
  });

  // Cài đặt Trigger tự động xử lý mỗi khi có người nộp Form
  clearExistingTriggers_('onFormSubmitDaiSu');
  ScriptApp.newTrigger('onFormSubmitDaiSu')
    .forForm(form)
    .onFormSubmit()
    .create();

  Logger.log('✅ KHỞI TẠO THÀNH CÔNG!');
  Logger.log('📊 Link Master Sheet: ' + ss.getUrl());
  Logger.log('📝 Link Chỉnh sửa Form (vào thêm 3 câu Tải tệp lên): ' + form.getEditUrl());
  Logger.log('🔗 Link Gửi Đại sứ điền: ' + form.getPublishedUrl());
}

/**
 * TỰ ĐỘNG CHẠY MỖI KHI ĐẠI SỨ NỘP FORM:
 * - Đổi tên mọi file ảnh/tài liệu theo [Mã số] - [Họ và tên] - [Loại]_[Năm]_[STT]
 * - Di chuyển vào đúng thư mục năm (01_Anh_Chan_Dung / 02_Anh_Hoat_Dong_Va_Tu_Lieu / 03_Ho_So_Va_File_Lien_Quan)
 * - Tự động cập nhật (Upsert) vào Master_Dai_Su và ghi log vào Lich_Su_Nop_Form
 */
function onFormSubmitDaiSu(e) {
  const props = PropertiesService.getScriptProperties();
  const ss = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
  const cfg = getConfigMap_(ss);

  const activeYear = String(cfg.NAM_HIEN_TAI || CONFIG.DEFAULT_YEAR).trim();
  const rootFolder = DriveApp.getFolderById(cfg.ROOT_FOLDER_ID || CONFIG.ROOT_FOLDER_ID);
  const folders = ensureYearFolderStructure_(rootFolder, activeYear);

  const itemResponses = e.response.getItemResponses();
  let selectedAmb = '';
  let newCode = '';
  let newName = '';
  let province = '';
  let detailAddress = '';
  let phone = '';
  let email = '';
  let bio = '';

  const uploadedFiles = {
    portrait: [],
    activity: [],
    docs: []
  };

  itemResponses.forEach(ir => {
    const title = ir.getItem().getTitle();
    const type = ir.getItem().getType();
    const val = ir.getResponse();

    if (type === FormApp.ItemType.FILE_UPLOAD) {
      const fileIds = Array.isArray(val) ? val : [val];
      const lowerTitle = title.toLowerCase();
      if (lowerTitle.indexOf('chân dung') > -1 || lowerTitle.indexOf('chan dung') > -1 || lowerTitle.indexOf('avatar') > -1) {
        uploadedFiles.portrait = uploadedFiles.portrait.concat(fileIds);
      } else if (lowerTitle.indexOf('hoạt động') > -1 || lowerTitle.indexOf('hoat dong') > -1 || lowerTitle.indexOf('tư liệu') > -1) {
        uploadedFiles.activity = uploadedFiles.activity.concat(fileIds);
      } else {
        uploadedFiles.docs = uploadedFiles.docs.concat(fileIds);
      }
    } else if (title.indexOf('Chọn Đại sứ') > -1) {
      selectedAmb = String(val || '').trim();
    } else if (title.indexOf('Nhập Mã số Đại sứ') > -1) {
      newCode = String(val || '').trim().toUpperCase();
    } else if (title.indexOf('Nhập Họ và tên đầy đủ') > -1) {
      newName = String(val || '').trim().toUpperCase();
    } else if (title.indexOf('Tỉnh / Thành phố') > -1) {
      province = String(val || '').trim();
    } else if (title.indexOf('Địa chỉ chi tiết') > -1) {
      detailAddress = String(val || '').trim();
    } else if (title.indexOf('Số điện thoại') > -1) {
      phone = String(val || '').trim();
    } else if (title.indexOf('Email') > -1) {
      email = String(val || '').trim();
    } else if (title.indexOf('Giới thiệu') > -1) {
      bio = String(val || '').trim();
    }
  });

  // Tách Mã rút gọn, Họ tên, Mã nhân viên
  let shortCode = '';
  let cleanName = '';
  let fullCode = '';
  let group = 'Cụm Mới';

  if (selectedAmb && selectedAmb !== CONFIG.NEW_AMBASSADOR_OPTION && selectedAmb.indexOf('|') > -1) {
    const parts = selectedAmb.split('|').map(s => s.trim());
    shortCode = parts[0] || '';
    cleanName = parts[1] || '';
    fullCode = parts[2] || shortCode;
  } else {
    shortCode = newCode || ('DS_MOI_' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'MMddHHmm'));
    cleanName = newName || 'CHUA_RO_TEN';
    fullCode = (shortCode + removeVietnameseTones_(cleanName).replace(/\s+/g, '')).toUpperCase();
  }

  if (/^\d{2}/.test(shortCode)) {
    group = 'Cụm ' + shortCode.substring(0, 2);
  }

  // Đổi tên và di chuyển các file tải lên theo chuẩn [Mã số] - [Họ và tên]
  const portraitLinks = processUploadedFiles_(uploadedFiles.portrait, folders.portrait, shortCode, cleanName, 'AnhChanDung', activeYear);
  const activityLinks = processUploadedFiles_(uploadedFiles.activity, folders.activity, shortCode, cleanName, 'AnhHoatDong', activeYear);
  const docLinks = processUploadedFiles_(uploadedFiles.docs, folders.docs, shortCode, cleanName, 'HoSo', activeYear);

  const nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

  // 1. Ghi vào Lich_Su_Nop_Form (lưu lịch sử đầy đủ mọi năm)
  const historySheet = ss.getSheetByName(CONFIG.SHEET_NAMES.HISTORY);
  historySheet.appendRow([
    nowStr, activeYear, shortCode, fullCode, cleanName,
    province, detailAddress, phone, email,
    portraitLinks.join('\n'), activityLinks.join('\n'), docLinks.join('\n'), bio
  ]);

  // 2. Cập nhật (Upsert) vào Master_Dai_Su theo Mã rút gọn hoặc Mã nhân viên
  const masterSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.MASTER);
  const data = masterSheet.getDataRange().getValues();
  let targetRow = -1;

  for (let r = 1; r < data.length; r++) {
    const rowShort = String(data[r][0] || '').trim().toUpperCase();
    const rowFull = String(data[r][1] || '').trim().toUpperCase();
    if ((shortCode && rowShort === shortCode.toUpperCase()) || (fullCode && rowFull === fullCode.toUpperCase())) {
      targetRow = r + 1;
      break;
    }
  }

  if (targetRow > -1) {
    // Giữ lại link cũ nếu lần cập nhật này Đại sứ không tải lại ảnh mới
    const oldRow = data[targetRow - 1];
    const finalPortrait = portraitLinks.length > 0 ? portraitLinks.join('\n') : oldRow[9];
    const finalActivity = activityLinks.length > 0 ? activityLinks.join('\n') : oldRow[10];
    const finalDocs = docLinks.length > 0 ? docLinks.join('\n') : oldRow[11];

    masterSheet.getRange(targetRow, 5, 1, 11).setValues([[
      activeYear,
      province || oldRow[5],
      detailAddress || oldRow[6],
      phone || oldRow[7],
      email || oldRow[8],
      finalPortrait,
      finalActivity,
      finalDocs,
      bio || oldRow[12],
      'Đã cập nhật (' + activeYear + ')',
      nowStr
    ]]);
  } else {
    masterSheet.appendRow([
      shortCode, fullCode, cleanName, group, activeYear,
      province, detailAddress, phone, email,
      portraitLinks.join('\n'), activityLinks.join('\n'), docLinks.join('\n'),
      bio, 'Đại sứ mới (' + activeYear + ')', nowStr
    ]);
  }
}

/**
 * ĐỒNG BỘ DANH SÁCH ĐẠI SỨ TỪ SHEET Master_Dai_Su LÊN DROPDOWN CỦA FORM
 * (Chạy mỗi khi thêm Đại sứ mới trong năm 2026, 2027...)
 */
function dongBoDanhSachDaiSuLenForm() {
  const props = PropertiesService.getScriptProperties();
  const ss = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
  const form = FormApp.openById(props.getProperty('FORM_ID'));

  const masterSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.MASTER);
  const rows = masterSheet.getDataRange().getValues();
  const choices = [];

  for (let r = 1; r < rows.length; r++) {
    const shortCode = String(rows[r][0] || '').trim();
    const fullCode = String(rows[r][1] || '').trim();
    const name = String(rows[r][2] || '').trim();
    if (shortCode && name) {
      choices.push(`${shortCode} | ${name} | ${fullCode || shortCode}`);
    }
  }
  choices.push(CONFIG.NEW_AMBASSADOR_OPTION);

  const items = form.getItems(FormApp.ItemType.LIST);
  for (let i = 0; i < items.length; i++) {
    if (items[i].getTitle().indexOf('Chọn Đại sứ') > -1) {
      items[i].asListItem().setChoiceValues(choices);
      break;
    }
  }

  Logger.log('✅ Đã đồng bộ ' + (choices.length - 1) + ' Đại sứ lên Google Form.');
}

/**
 * MENU NHANH NGAY TRÊN THANH CÔNG CỤ GOOGLE SHEET
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🌟 Quản lý Đại sứ GEMS')
    .addItem('🔄 Đồng bộ danh sách Đại sứ lên Form', 'dongBoDanhSachDaiSuLenForm')
    .addItem('📅 Kiểm tra / Tạo thư mục cho năm hiện tại', 'taoThuMucChoNamHienTai')
    .addToUi();
}

function taoThuMucChoNamHienTai() {
  const props = PropertiesService.getScriptProperties();
  const ss = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
  const cfg = getConfigMap_(ss);
  const year = String(cfg.NAM_HIEN_TAI || CONFIG.DEFAULT_YEAR).trim();
  const root = DriveApp.getFolderById(cfg.ROOT_FOLDER_ID || CONFIG.ROOT_FOLDER_ID);
  const folders = ensureYearFolderStructure_(root, year);
  SpreadsheetApp.getUi().alert('Đã sẵn sàng thư mục năm ' + year + ':\n' + folders.yearFolder.getUrl());
}

/**
 * JSON API ĐỂ KẾT NỐI WEBAPP / BẢN ĐỒ 64 TỈNH THÀNH / GITHUB PAGES TRONG TƯƠNG LAI
 * Triển khai: Deploy > New deployment > Web app > Anyone
 */
function doGet(e) {
  const props = PropertiesService.getScriptProperties();
  const ss = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
  const masterSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.MASTER);
  const rows = masterSheet.getDataRange().getValues();
  const headers = rows[0];
  const filterYear = e && e.parameter && e.parameter.year ? String(e.parameter.year) : '';

  const list = [];
  for (let r = 1; r < rows.length; r++) {
    if (filterYear && String(rows[r][4]) !== filterYear) continue;
    const obj = {};
    headers.forEach((h, i) => obj[h] = rows[r][i]);
    list.push(obj);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', total: list.length, data: list }))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ===================== CÁC HÀM HỖ TRỢ NỘI BỘ ===================== */

function processUploadedFiles_(fileIds, targetFolder, shortCode, cleanName, tag, year) {
  const links = [];
  if (!fileIds || fileIds.length === 0) return links;

  fileIds.forEach((id, idx) => {
    if (!id) return;
    try {
      const file = DriveApp.getFileById(id);
      const origName = file.getName();
      const dotIdx = origName.lastIndexOf('.');
      const ext = dotIdx > -1 ? origName.substring(dotIdx) : '';
      const stt = String(idx + 1).padStart(2, '0');
      const newFileName = `${shortCode} - ${cleanName} - ${tag}_${year}_${stt}${ext}`;

      file.setName(newFileName);
      file.moveTo(targetFolder);
      try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (permErr) {}

      links.push(file.getUrl());
    } catch (err) {
      Logger.log('Lỗi xử lý file ' + id + ': ' + err.message);
    }
  });
  return links;
}

function ensureYearFolderStructure_(rootFolder, year) {
  const yearFolder = getOrCreateSubfolder_(rootFolder, `${year}_Du_Lieu_Dai_Su`);
  return {
    yearFolder: yearFolder,
    portrait: getOrCreateSubfolder_(yearFolder, '01_Anh_Chan_Dung'),
    activity: getOrCreateSubfolder_(yearFolder, '02_Anh_Hoat_Dong_Va_Tu_Lieu'),
    docs: getOrCreateSubfolder_(yearFolder, '03_Ho_So_Va_File_Lien_Quan')
  };
}

function getOrCreateSubfolder_(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

function getConfigMap_(ss) {
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAMES.CONFIG);
  const map = {};
  if (!sheet) return map;
  const rows = sheet.getDataRange().getValues();
  for (let r = 1; r < rows.length; r++) {
    if (rows[r][0]) map[String(rows[r][0]).trim()] = rows[r][1];
  }
  return map;
}

function styleHeaderRow_(sheet, numCols, bgColor) {
  sheet.getRange(1, 1, 1, numCols)
    .setBackground(bgColor)
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setHorizontalAlignment('center');
}

function clearExistingTriggers_(handlerName) {
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === handlerName) ScriptApp.deleteTrigger(t);
  });
}

function removeVietnameseTones_(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D');
}
