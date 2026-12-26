# Bàn giao: builder · footnote-digits · 2026-12-26 23:29

## Mục tiêu và điều đã chốt
- Mục tiêu: app không bỏ lọt câu rủi ro khi số chú thích dính vào chữ.
- Đã chốt, không hỏi lại: app không gọi mạng, không thêm thư viện, không đổi thang điểm và luật trần 49/29 trong đặc tả.

## Trạng thái
| Việc | Trạng thái | Bằng chứng |
|---|---|---|
| App HookSure bản gọn | xong | reviewer kết luận ĐẠT ở `runs/2026-12-26/05-review-3.md`, test 87/87 |
| Số mũ kiểu `¹` dính vào chữ | xong | `runs/2026-12-26/05-review-3.md` |
| Số thường dính vào chữ, `Clinically proven1` | chưa làm | mục hạn chế 1 của báo cáo lượt 3 |
| Số chú thích sau dấu chấm làm hai câu thành một | chưa làm | cùng báo cáo, app ra 49, đúng phải 29 |

## Đang dở ở đâu
- File sẽ sửa: `app/score.js`, `app/test/score.test.js`. Chưa sửa gì.
- Lệnh để thấy lại trạng thái (đã chạy thử): `cd app && node --test`. Kết quả lúc bàn giao: 87 test, 87 đạt.

## Đã thử mà không được
- Sửa đúng từng ca được báo. Cách này làm bài bị trả về 2 lần, nên giờ dùng skill `hunt-error-class`.

## Chưa kiểm
- Chưa ai mở app trên trình duyệt thật.

## Chạy nền
- Không có.

## Giới hạn và quyền
- Đã được phép: sửa hai file ở trên, viết `runs/2026-12-26b/01-build-report.md`.
- Còn phải hỏi: đổi đặc tả, cài thêm thư viện, đưa ra ngoài.

## Việc đầu tiên của phiên mới
Theo `.claude/skills/hunt-error-class/SKILL.md`, viết test đỏ cho `Clinically proven1`, rồi làm tiếp tới hết hai lỗi ở trên.
