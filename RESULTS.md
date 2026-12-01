# V3.0 – Kết quả kiểm thử

- Kiểm tra cú pháp Node.js: tất cả file JS và dữ liệu đạt.
- Kiểm tra HTML: mọi đường dẫn CSS/JS cục bộ tồn tại, không trùng ID.
- Chromium (bản HTML tích hợp, tests/smoke_v3.py): điều hướng 4 module; 5 nhóm; liên kết thông tin chai nhựa và pin giữa nhận diện/tác động/giải pháp; mô phỏng phân hủy, methane, compost; mô hình tách lớp; ma trận kiểm chứng; thư viện nguồn; trò chơi chọn và kéo thả, tính điểm, thử lại; không lỗi JS trong luồng kiểm thử.
- Kiểm tra chiều rộng 390px: trang chủ không tràn ngang.
- Chưa kiểm tra nạp mô hình thực, camera vật lý, chatbot AI tạo sinh hay thao tác trên điện thoại vật lý. Bản ZIP chưa chứa trọng số. Module giải pháp đang dùng quy tắc và dữ liệu đã xác nhận, không phải LLM. Chromium trong môi trường kiểm thử chặn file:// nên kiểm thử trình duyệt trên bản HTML tích hợp; cần thử Live Server trên máy nhóm.
- tests/smoke.py là kiểm thử lịch sử V2, thay bằng tests/smoke_v3.py cho V3.
