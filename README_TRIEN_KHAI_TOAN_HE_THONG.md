# HỆ THỐNG QUẢN LÝ SỰ KIỆN & DỮ LIỆU GỐC TẬP ĐOÀN GEMS – VIỆN LIMES

## 1. Cấu trúc đường dẫn chuẩn trên GitHub Pages (`TapDoanGEMS/YEP`)
Sau khi tải toàn bộ thư mục này lên kho GitHub (ví dụ tài khoản `TapDoanGEMS`, repository `YEP`) và bật **Settings → Pages → Branch: main / root**, bạn sẽ có ngay hệ thống đường dẫn phân cấp chuyên nghiệp:

- **Link gửi Khách mời (tối giản, chỉ hiển thị năm thực tế, không lộ nút BTC)**:
  `https://tapdoangems.github.io/YEP/Khachmoi/`
- **Link nội bộ Ban Tổ Chức (đăng nhập mã PIN `GEMS2026`, toàn quyền quay thưởng & bật/tắt Public)**:
  `https://tapdoangems.github.io/YEP/BanToChuc/`
- **Link Bản đồ 64 Tỉnh Thành & Quần đảo Hoàng Sa – Trường Sa**:
  `https://tapdoangems.github.io/YEP/BanDoDaiSu/`

## 2. Phân tầng quản lý toàn diện (4 tầng)
1. **Tầng Dữ liệu gốc (Google Drive & Sheets)**:
   - `00_He_Thong_Du_Lieu_Goc_Dai_Su`: Lưu danh sách 46 Đại sứ chuẩn, ảnh chân dung tự động đổi tên theo `[Mã số] - [Họ tên]` và phân theo năm (`2026`, `2027`...).
   - `2026_YEP_Tong_Ket` / `2027_YEP_Tong_Ket`: Lưu kế hoạch, kịch bản MC, banner, ảnh giải thưởng và bảng chốt giải theo từng năm.
2. **Tầng API Đồng bộ (Google Apps Script)**:
   - `backend/Code_HeThong_DaiSu_GEMS_Chuan_2026.gs`: Quản lý Form Đại sứ & JSON API cho Bản đồ 64 tỉnh thành.
   - `backend/Code_YEP_MultiYear.gs`: Quản lý đăng ký khách mời YEP, đồng bộ ảnh giải thưởng từ Drive và chốt danh sách trúng thưởng.
3. **Tầng Giao diện WebApp (GitHub Pages)**:
   - Tách riêng hoàn toàn `Khachmoi/` (chỉ năm hiện tại, 12 con giáp tự động theo thời gian thực) và `BanToChuc/` (bảo mật PIN, bật/tắt công khai kết quả sau chương trình).
4. **Tầng Vận hành Đa niên**:
   - Bước sang năm mới (2027, 2028...), giao diện tự nhận diện năm thực tế, tự đổi tiêu đề `TỔNG KẾT NĂM YYYY`, `HAPPY NEW YEAR YYYY+1` và tự bật đúng cặp Linh thú Con Giáp tương ứng mà không cần thiết kế lại web.
