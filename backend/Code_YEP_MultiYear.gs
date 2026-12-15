/********************************************************************************
 * BACKEND GOOGLE APPS SCRIPT CHO HỆ THỐNG YEP ĐA NIÊN (GEMS & LIMES)
 * - Tự động tạo bảng dữ liệu tách theo từng năm: [Năm]_DangKy, [Năm]_GiaiThuong, [Năm]_TrungThuong
 * - Tự động lấy ảnh giải thưởng từ Google Drive (chỉ cần điền File ID hoặc Link Drive)
 * - Cung cấp API JSON (doGet / doPost) để kết nối trực tiếp với Web App trên GitHub Pages
 ********************************************************************************/

const YEP_CONFIG = {
  ROOT_DRIVE_FOLDER_ID: '', // (Tùy chọn) Dán ID thư mục Drive gốc chứa dữ liệu YEP nhiều năm
  DEFAULT_YEAR: '2026'
};

/**
 * CHẠY HÀM NÀY 1 LẦN DUY NHẤT để khởi tạo Google Sheet tổng hợp đa niên
 */
function caiDatHeThongDaNien() {
  const ss = SpreadsheetApp.create('GEMS_YEP_MultiYear_Database');
  khoiTaoNamMoi(ss, YEP_CONFIG.DEFAULT_YEAR);

  const defaultSheet = ss.getSheetByName('Trang tính1') || ss.getSheetByName('Sheet1');
  if (defaultSheet && ss.getSheets().length > 1) ss.deleteSheet(defaultSheet);

  if (YEP_CONFIG.ROOT_DRIVE_FOLDER_ID) {
    const folder = DriveApp.getFolderById(YEP_CONFIG.ROOT_DRIVE_FOLDER_ID);
    DriveApp.getFileById(ss.getId()).moveTo(folder);
  }

  PropertiesService.getScriptProperties().setProperty('YEP_SHEET_ID', ss.getId());
  Logger.log('Đã tạo Database đa niên: ' + ss.getUrl());
}

function khoiTaoNamMoi(ss, year) {
  const regName = `${year}_DangKy`;
  const prizeName = `${year}_GiaiThuong`;
  const winName = `${year}_TrungThuong`;

  if (!ss.getSheetByName(regName)) {
    const s = ss.insertSheet(regName);
    s.appendRow(['ID', 'Mã số', 'Họ và tên', 'Nhóm / Lớp', 'SĐT / Zalo', 'Tỉnh / TP', 'Địa chỉ nhận quà', 'Lời chúc', 'Trạng thái', 'Thời gian ĐK']);
    s.getRange(1, 1, 1, 10).setBackground('#124E96').setFontColor('#FFFFFF').setFontWeight('bold');
    s.setFrozenRows(1);
  }

  if (!ss.getSheetByName(prizeName)) {
    const s = ss.insertSheet(prizeName);
    s.appendRow(['ID Giải', 'Đợt quay', 'Tên giải thưởng', 'Số lượng', 'Còn lại', 'Đơn giá (VNĐ)', 'Link / ID Ảnh Google Drive']);
    s.getRange(1, 1, 1, 7).setBackground('#C89B3C').setFontColor('#0F2E54').setFontWeight('bold');
    s.setFrozenRows(1);
  }

  if (!ss.getSheetByName(winName)) {
    const s = ss.insertSheet(winName);
    s.appendRow(['ID Chốt', 'Đợt quay', 'Tên giải thưởng', 'Mã số', 'Họ và tên', 'Nhóm / Lớp', 'SĐT / Zalo', 'Tỉnh / TP', 'Địa chỉ nhận quà', 'Thời gian chốt', 'Trạng thái gửi quà']);
    s.getRange(1, 1, 1, 11).setBackground('#154734').setFontColor('#FFFFFF').setFontWeight('bold');
    s.setFrozenRows(1);
  }
}

/**
 * API GET: Web App trên GitHub gọi ?action=getYearData&year=2026 để tải danh sách & giải thưởng
 */
function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'getYearData';
  const year = (e && e.parameter && e.parameter.year) || YEP_CONFIG.DEFAULT_YEAR;

  try {
    const sheetId = PropertiesService.getScriptProperties().getProperty('YEP_SHEET_ID');
    const ss = SpreadsheetApp.openById(sheetId);
    khoiTaoNamMoi(ss, year);

    if (action === 'getYearData') {
      const regSheet = ss.getSheetByName(`${year}_DangKy`);
      const prizeSheet = ss.getSheetByName(`${year}_GiaiThuong`);
      const winSheet = ss.getSheetByName(`${year}_TrungThuong`);

      const participants = readRows(regSheet).map(r => ({
        id: r[0], code: r[1], name: r[2], group: r[3],
        phone: String(r[4] || ''), province: r[5], address: r[6], wish: r[7],
        status: r[8] || 'eligible'
      }));

      const prizes = readRows(prizeSheet).map(r => ({
        id: r[0], batch: r[1], name: r[2],
        quantity: Number(r[3] || 1), remaining: Number(r[4] || 1),
        valueVnd: Number(r[5] || 0), imageUrl: String(r[6] || '')
      }));

      const winners = readRows(winSheet).map(r => ({
        id: r[0], batch: r[1], prizeName: r[2], code: r[3], name: r[4],
        group: r[5], phone: String(r[6] || ''), province: r[7], address: r[8],
        confirmedAt: String(r[9] || '')
      }));

      return jsonResponse({ status: 'ok', year: year, participants: participants, prizes: prizes, winners: winners });
    }

    return jsonResponse({ status: 'error', message: 'Action không hợp lệ' });
  } catch (err) {
    return jsonResponse({ status: 'error', message: err.message });
  }
}

/**
 * API POST: Nhận dữ liệu Đăng ký khách mời mới hoặc Chốt người trúng giải từ Web App
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const body = JSON.parse(e.postData.contents);
    const year = body.year || YEP_CONFIG.DEFAULT_YEAR;
    const sheetId = PropertiesService.getScriptProperties().getProperty('YEP_SHEET_ID');
    const ss = SpreadsheetApp.openById(sheetId);
    khoiTaoNamMoi(ss, year);

    if (body.action === 'registerGuest' && body.guest) {
      const g = body.guest;
      ss.getSheetByName(`${year}_DangKy`).appendRow([
        g.id, g.code, g.name, g.group, "'" + (g.phone || ''), g.province, g.address, g.wish, 'eligible', new Date()
      ]);
      return jsonResponse({ status: 'ok' });
    }

    if (body.action === 'saveWinner' && body.winner) {
      const w = body.winner;
      ss.getSheetByName(`${year}_TrungThuong`).appendRow([
        w.id, w.batch, w.prizeName, w.code, w.name, w.group, "'" + (w.phone || ''), w.province, w.address, w.confirmedAt, 'Chưa gửi'
      ]);
      return jsonResponse({ status: 'ok' });
    }

    return jsonResponse({ status: 'error', message: 'Action POST không hợp lệ' });
  } catch (err) {
    return jsonResponse({ status: 'error', message: err.message });
  } finally {
    lock.releaseLock();
  }
}

function readRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  return sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
