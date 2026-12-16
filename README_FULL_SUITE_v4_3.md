# HỆ THỐNG YEP ONLINE ĐA NIÊN (FULL SUITE v4.3 - LÀM 1 LẦN DÙNG NHIỀU NĂM)
**Tập Đoàn GEMS - Viện Nghiên Cứu Y Học Sự Sống**

## Điểm hoàn thiện ở phiên bản v4.3
- **Cơ chế trượt danh sách 3D vật lý mượt từng pixel (`translate3d`) đồng bộ 1:1 với đồng hồ 16.0 → 0.0 giây**: Danh sách khách mời đăng ký cuộn liên tục, giảm tốc tự nhiên dần về cuối (không bị đứng sớm hay chốt đột ngột). Đúng khoảnh khắc `0.0 giây`, tên cuối cùng trượt vào giữa khung vàng phát sáng chính là tên người trúng giải, giữ sáng 1.3 giây cùng pháo giấy + nhạc chiến thắng rồi mở mượt bảng xác minh 3D chi tiết.
- **Kiến trúc làm 1 lần, tái sử dụng nhiều năm**: Tự động lấy năm thực tế, tự quét ảnh giải thưởng từ Google Drive theo thư mục năm (`01_Anh_Giai_Thuong_Theo_Nam/2026`, `2027`...), tự đồng bộ khách đăng ký từ Google Sheet `YEP_MultiYear_Database_GEMS` mà không cần sửa code.
