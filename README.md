# Tích hợp mô hình thật (chưa kèm trọng số)

1. Mở https://teachablemachine.withgoogle.com/ và tạo Image Project.
2. Dùng nhãn ID theo danh sách `data/science.js` (ví dụ `bottle`, `cup`, `bag`, `carton`, `peel`, `food`, `can`, `battery`, `mixed`, `unknown`). Không bắt buộc đủ mọi ID; chỉ huấn luyện những nhãn có dữ liệu. Ảnh pin chỉ sử dụng mẫu an toàn hoặc ảnh có quyền sử dụng; không mở pin.
3. Chia tập huấn luyện và kiểm thử theo vật thể/phiên chụp độc lập; tránh ảnh gần trùng nhau xuất hiện ở cả hai tập.
4. Train Model → Export Model → TensorFlow.js → Download. Giải nén file `model.json`, `metadata.json`, và mọi tệp trọng số được model.json tham chiếu vào đây. Không tự tạo trọng số giả.
5. Mở trang bằng Live Server. Vào Nhận diện AI, giữ `./model/`, chọn Nạp mô hình. Có thể dùng URL thư mục mô hình do Teachable Machine cung cấp.
6. TensorFlow.js và Teachable Machine image được tải từ CDN khi bấm Nạp mô hình. Cần mạng để tải thư viện; ảnh được truyền vào mô hình trong trình duyệt. Chỉ nạp mô hình từ nguồn tin cậy.
7. Nạp và kiểm thử thực tế trên thiết bị của nhóm. Ngưỡng 75% chỉ là mặc định thử nghiệm, không bảo đảm nhận diện đúng hay phát hiện vật ngoài tập nhãn. Điều chỉnh sau khi đánh giá độc lập.

Các chức năng còn lại chạy mà không cần AI. Không có mô hình đã huấn luyện trong bộ source này.
