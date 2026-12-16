# HỆ THỐNG GEMS YEP v7 – BẢO MẬT TUYỆT ĐỐI & TỰ ĐỘNG ĐỒNG BỘ MIỄN PHÍ (GITHUB ACTIONS)
## Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống

### 1. Kiến trúc Bảo mật Tách biệt (Zero-Leak)
- `/Khachmoi/` – Chỉ dành cho Khách mời. Đã gỡ bỏ hoàn toàn nút Ban Tổ Chức và popup đăng nhập BTC.
- `/BanToChuc/` – Chỉ truy cập bằng đường dẫn trực tiếp. Không hiển thị gợi ý mật khẩu; mã PIN chỉ lưu duy nhất tại Google Sheet (`Bao_Mat_BTC` ô `B2`) và xác thực qua Apps Script.
- Trang chủ gốc (`/`) tự động chuyển thẳng sang `/Khachmoi/`, không lộ danh sách trang nội bộ.

### 2. Tự động tải sẵn dữ liệu từ Drive/Sheet lên GitHub (100% Miễn phí)
- Tệp `.github/workflows/sync-gems-data.yml` tự động chạy mỗi 15 phút trên GitHub Actions, kéo dữ liệu công khai mới nhất vào `data/public_snapshot.json` (tuyệt đối không lưu mã PIN hay SĐT riêng tư).
- Khách mời truy cập tải tức thì qua CDN của GitHub Pages (<0.1 giây, chịu tải hàng chục nghìn người cùng lúc).
