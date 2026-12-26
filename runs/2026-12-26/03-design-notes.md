# Ghi chú thiết kế: mockup HookSure bản gọn

Designer, 26/12/2026. Chuyển cho chief-of-staff để duyệt lần 1, rồi builder.

**Ý chính.** Bảng điểm giống nhãn sau của chai mỹ phẩm, mỗi dòng kẻ cũng là thanh điểm. Màu nhấn duy nhất là đỏ son, chỉ dùng cho rủi ro, trần điểm và lỗi.

## Biến để dùng lại (có trong `:root`)

| Màu | Giá trị | Dùng cho | Tương phản |
|---|---|---|---|
| `--ink` | #2A1A28 | Chữ, nút chính, viền focus | 16,5 trên trắng |
| `--ink-soft` | #665762 | Chữ phụ | 6,0 trên petal |
| `--paper` / `--petal` | #FFFFFF / #F4F1F4 | Nền trang / nền bảng điểm | |
| `--hair` / `--edge` | #DAD2D8 / #857681 | Kẻ mảnh / viền ô nhập | viền ô 4,3 |
| `--rouge` / `--rouge-tint` | #B0123E / #FBE6EC | Rủi ro, lỗi / nền cụm từ | 5,9 trên tint |

| Cỡ chữ (px) | Điểm | H1 | H2 | Bài quảng cáo | Thân bài | Nhỏ |
|---|---|---|---|---|---|---|
| Dưới 900px | 104 | 32 | 22 | 19 | 17 | 15 |
| Từ 900px | 136 | 42 | 25 | 20 | 17 | 15 |

- **Font:** tiêu đề Optima, Candara, rồi font hệ thống. Thân bài `system-ui`.
- **Khoảng cách `--s1` tới `--s8`:** 4, 8, 12, 16, 24, 32, 48, 64. Nút cao 48px, bo góc 3px.
- **Bố cục:** từ 900px có 2 cột, cột bảng điểm rộng 392px. Dưới đó 1 cột: bài, điểm, câu bị gắn, gửi hoặc trả lời.
- **Mức rủi ro:** High risk là nhãn đặc, Check là nhãn viền. Luôn ghi bằng chữ.

## Chỗ tự quyết, cần duyệt
1. Ô ghi chú luôn hiện ở trang duyệt. Approve cũng gửi kèm ghi chú nếu có.
2. Hai câu lỗi đặc tả chưa có: "Write what should change first." và "Your note is over 500 characters. Shorten it."
3. Khi bị trần có thêm dòng "Sum before the cap", vì cộng 7 dòng không ra tổng.
4. Màn nhận câu trả lời ghi thêm "It is not a signature.", theo mục 7 của đặc tả.

## Builder cần biết
- Bỏ phần chỉ của mockup: `.bar`, `.mock`, dòng "Mockup, sample data", link `example.com`, câu báo số mẫu.
- Mockup không chấm thật, không copy thật, không đọc phần sau `#`. Năm bài mẫu có số tính tay theo mục 3. Bài khác hiện số của bài A, có ghi là số mẫu.
- Bài A thêm cả hai câu rủi ro thì Call to action còn 0, vì "Try" không còn ở hai câu cuối. Tổng trước trần 68, sau trần vẫn 29.
- Khi gõ chữ đừng vẽ lại ô nhập, con trỏ sẽ nhảy.

## Đã kiểm và chưa kiểm
- **Đã kiểm:** `node --check` qua. Chạy bằng trang giả lập trong Node: 24 trạng thái, luồng hai vai, 1500 và 1501 ký tự, thẻ HTML hiện thành chữ. Tương phản tính theo công thức WCAG.
- **Chưa kiểm:** chưa xem bằng mắt, vì máy không có trình duyệt. Cần mở ở 390px và 1280px.
