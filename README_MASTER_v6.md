# HỆ THỐNG QUẢN LÝ & QUAY THƯỞNG ĐA NĂM (v6 ENTERPRISE)
## Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống

### 6 Đường dẫn đồng bộ trên cùng 1 kho GitHub Pages
1. `/Khachmoi/` – Cổng đăng ký khách mời & xem lại video các năm trước
2. `/DaiSu/` – Cổng Đại sứ tự cập nhật hồ sơ, ảnh chân dung (tự đổi tên `<MaSo>_<HO_TEN>.jpg`), 63 tỉnh thành cũ + Hoàng Sa & Trường Sa
3. `/BanDoDaiSu/` – Bản đồ Đại sứ GEMS Việt Nam (tự đồng bộ từ `config.js`)
4. `/BanToChuc/` – Trung tâm điều hành BTC (kèm Bảng Cảnh Báo Lỗi Tự Động & Sân khấu Quay thưởng đồng bộ)
5. `/QuayThuong/` – Sân khấu Quay thưởng trực tiếp chiếu Zoom (16 giây, popup 3D logo GEMS)
6. `/DieuPhoiVideo/` – Bàn điều phối chiếu video theo khung giờ cho BTC

### Cài đặt 1 lần – dùng trọn đời không cần sửa code
1. Mở Google Sheet `V4 YEP_MultiYear_Database_GEMS` -> Tiện ích mở rộng -> Apps Script -> Dán `backend/Code_YEP_CMS_Master_v6.gs`.
2. Chạy hàm `khoiTaoVaDongBoHeThong_v6` (hoặc chọn menu **GEMS – QUẢN TRỊ HỆ THỐNG** trên thanh công cụ Sheet) để:
   - Tự tạo và tô màu tab đầu tiên `00_BANG_DIEU_KHIEN_VA_HUONG_DAN` kèm Bảng Cảnh Báo Lỗi Tự Động.
   - Tự đồng bộ toàn bộ hồ sơ Đại sứ từ `Master_Du_Lieu_Goc_Dai_Su_GEMS` (và bật lịch tự đồng bộ mỗi 15 phút).
3. Triển khai Web App (`/exec`), dán duy nhất 1 lần vào tệp `config.js`, sau đó tải lên GitHub Pages.
