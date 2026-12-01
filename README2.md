# ECO SORT AI — bản nguyên mẫu V3.0

Không gian học tập STEM về khoa học vật liệu, chất thải và bảo vệ môi trường. Thiết kế lại từ EcoSort & CarbonTrace và ba tab tài liệu khoa học của nhóm. Không sửa đè source cũ.

## Chạy website

- Giải nén toàn bộ ZIP. Mở `index.html` bằng Chrome/Edge để xem các module không cần AI.
- Để chỉnh sửa: VS Code → File → Open Folder → EcoSort_AI. Cài Live Server nếu chưa có, nhấp chuột phải index.html → Open with Live Server. Có thể dùng `python -m http.server 8000` tại thư mục project rồi mở http://localhost:8000/.
- Camera cần trình duyệt cấp quyền và môi trường localhost/HTTPS. AI cần model Teachable Machine đã huấn luyện và mạng tải thư viện. Xem `model/README.md`.
- Website dùng HTML, CSS, JavaScript thuần, SVG; không cần npm, backend hay tài khoản.

## Cấu trúc

| File | Vai trò |
|---|---|
| index.html | Toàn bộ giao diện tĩnh, 4 module và thư viện nguồn |
| css/style.css | Màu, layout, responsive, in báo cáo |
| data/science.js | 19 hồ sơ vật dụng, 11 hồ sơ vật liệu, nhóm khoa học và nguồn |
| js/core.js | Hàm chung, quyết định phân loại, lưu và xuất dữ liệu |
| js/scan.js | Tải ảnh, camera, tích hợp model, xác nhận phân loại |
| js/materials.js | Mô hình SVG vật liệu, tách lớp bao bì |
| js/decomposition.js | Giai đoạn biến đổi định tính, thang thời gian tham khảo |
| js/carbon.js | Quy đổi methane, so sánh dòng chất thải, CO2e có hệ số nhập |
| js/solutions.js | Thùng ủ ảo, dây chuyền tái chế, bài toán thiết kế |
| js/ai-lab.js | Nhập kết quả kiểm thử, confusion matrix, precision/recall |
| js/school.js | Nhật ký, biểu đồ, CSV, thiết kế điểm thu gom |
| js/report.js | CER, xuất JSON, in/lưu PDF, bật lưu cục bộ |
| js/app.js | Điều hướng và khởi tạo |

## Nguồn và giới hạn

- Tài liệu nhóm: https://docs.google.com/document/d/1b2U0CiqVNjD3aSGhgP9WPl17eC48Ph7Cxdd48SXchWs/edit?tab=t.0 (ba tab D, H, STEM). Ưu tiên cách trình bày thận trọng của H; nguồn gốc được gắn theo hồ sơ. Mốc NOAA là ví dụ rác biển. Không gán thời gian chung cho rác hỗn hợp.
- Ba nhóm pháp lý khác với năm nhóm vật liệu học tập. Cần xác nhận quy định địa phương và điều kiện thu gom thực tế. Chất thải nguy hại có cảnh báo riêng; không hướng dẫn học sinh trực tiếp thao tác.
- Mô hình SVG là sơ đồ giáo dục, không phải mô hình phân tử 3D hoặc mô hình dự báo động học. Biến số đưa ra phản hồi định tính. Hệ số GWP100 = 28 theo IPCC AR5 trong trường hợp ghi rõ; không tính lượng methane từ khối lượng rác.
- Không sử dụng các hệ số phát thải không rõ nguồn trong bản cũ. Muốn tính CO2e kịch bản, nhập hệ số tương thích và nguồn; hệ số không được hệ thống kiểm định. Không tự gán hệ số WARM cho đốt lộ thiên.
- AI chưa kèm model/weights; các mẫu học tập và ma trận minh họa không phải kết quả AI thực. Độ chính xác chỉ có ý nghĩa với tập kiểm thử độc lập và nhãn đúng. Ngưỡng không bảo đảm an toàn.
- Mặc định dữ liệu trong bộ nhớ phiên; tùy chọn lưu trên thiết bị ở Giải pháp xanh → Mở rộng: hồ sơ nghiên cứu STEM. Không lưu ảnh vào hồ sơ. Thông tin được nhập thủ công không được tự động xác minh. Xuất JSON/CSV để giữ dữ liệu. Không có tính năng đăng nhập/đồng bộ.
- Các module phù hợp định hướng KHTN 6/8, mở rộng Tin học 10/12, Toán và hoạt động trải nghiệm. Đánh giá CER kiểm tra đủ trường, không chấm đúng sai.
- Nhóm cần kiểm tra nguồn gốc/hiệu lực pháp lý, kiểm thử trên thiết bị thật, và hoàn thiện bài học trước khi dự thi.

## V3.0 – Bốn module

- EcoScan: nhận diện, phân loại, vật liệu; kiểm chứng AI nằm trong phần mở rộng.
- EcoImpact: tác động theo vật dụng, phân hủy và carbon.
- EcoSolution: gợi ý dựa trên kết quả xác nhận AI hoặc thủ công và cơ sở dữ liệu; compost, tái chế, khảo sát và hồ sơ mở rộng. Chưa tích hợp LLM/chatbot tạo sinh.
- EcoPlay: kéo thả hoặc chọn vật dụng rồi chọn điểm thu gom, phản hồi và điểm số.
- Sơ đồ trang chủ: SVG 5 nhóm khoa học, không đại diện tỷ lệ thực đo.
