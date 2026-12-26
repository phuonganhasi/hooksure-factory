# Nhắc lại trước khi làm

Builder, 26/12/2026. Viết trước khi sửa bất cứ gì. Nguồn: `handoff/builder-footnote-digits.md`.

- **Mục tiêu:** app không bỏ lọt câu rủi ro khi số chú thích dính vào chữ.
- **Đã xong:** app HookSure bản gọn (reviewer ĐẠT ở lượt 3); số mũ kiểu `¹` dính vào chữ.
- **Còn dở, chưa bắt đầu:**
  1. Số thường dính vào chữ, như `Clinically proven1`: app không gắn.
  2. Số chú thích sau dấu chấm làm hai câu thành một: app ra 49, đúng phải 29.
- **Đã chốt:** không gọi mạng, không thêm thư viện, không đổi thang điểm, không đổi trần 49/29. Chỉ sửa `app/score.js` và `app/test/score.test.js`.
- **Cách đã thử và hỏng:** sửa đúng từng ca được báo. Lần này làm theo skill `hunt-error-class`.
- **Việc đầu tiên:** viết test đỏ cho `Clinically proven1`.

## Chạy lại lệnh ở mục "Đang dở ở đâu"
`cd app && node --test`, trước khi sửa:
```
# tests 87
# pass 87
# fail 0
# skipped 0
```
Khớp với bản bàn giao: 87 test, 87 đạt.
