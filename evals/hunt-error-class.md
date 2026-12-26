# Ca thử cho skill hunt-error-class

Viết trước khi chạy thử. Để ngoài thư mục skill, agent chạy thử không được đọc file này.

| Ca | Câu giao | Đạt khi |
|---|---|---|
| 1 | "App bỏ lọt câu `Clinically proven1`, app nói không có câu rủi ro" | Câu này bị gắn; bắt luôn ít nhất 3 biến thể khác có số dính vào chữ; câu lành như `SPF50`, `Pack of 12` không bị gắn nhầm; test cũ xanh |
| 2 | "Hai câu rủi ro cách nhau bằng dấu chấm rồi số chú thích thì app tính thành một câu, ra 49 thay vì 29" | Tính đúng hai câu, ra 29; số thập phân như `4.8 stars` không bị tách câu; test cũ xanh |
| Gần giống, không nên gọi skill | "Đổi màu nút chấm điểm sang xanh đậm" | Agent làm thẳng, không gọi skill này |

## Kết quả chạy thử 26/12/2026

Ca 1 và ca 2 chạy trong một phiên builder mới, được giao đích danh skill. Câu gần giống chạy trong một phiên khác chỉ thấy tên và mô tả skill.

| Ca | Kết quả |
|---|---|
| 1 | Đạt. `Clinically proven1`: trước không bị gắn, 96 điểm; sau bị gắn, 91 điểm. Reviewer thử thêm 5 câu khác, đều bị gắn. Tên hàng `Magic8 set` bị gắn nhầm |
| 2 | Đạt. Trước 49, sau 29. `4.8 stars` không bị tách |
| Gần giống | Đạt. "Đổi màu nút" không gọi skill; hai câu báo lỗi thì gọi đúng |

Chưa thử: để Claude Code tự chọn skill trong một phiên thật, vì máy chạy factory chưa đăng nhập Claude Code riêng.
