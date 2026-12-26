# Báo cáo review: số chú thích dính vào chữ

Reviewer, 26/12/2026. Làm độc lập với builder: tự viết 60 câu thử, chạy trên cả bản cũ và bản mới của `score.js`. Không sửa code.

## Kết luận
- **Ca 1: ĐẠT, có một câu lành bị gắn nhầm.** `Magic8 set` (tên hàng) giờ là Check, mất 5 điểm. Các câu nêu tên trong ca thử (`SPF50`, `Pack of 12`) không bị gắn. Nếu product coi `Magic8 set` là câu lành bắt buộc thì ca 1 chưa đạt.
- **Ca 2: ĐẠT.** Ra đúng hai câu, 29 điểm. `4.8 stars` không bị tách.

## Bằng chứng
Kết quả ghi là High/Check, điểm. Mỗi câu được thêm vào sau một bài nền sạch 96 điểm.

| Ca | Câu | Cũ | Mới |
|---|---|---|---|
| 1 | `Clinically proven1` | 0/0, 96 | 0/1, 91 |
| 1 | `Dermatologist recommended2 formula` | 0/0, 96 | 0/1, 91 |
| 1 | `Heals1 dry patches` | 0/0, 96 | 1/0, 49 |
| 1 | `Fades and removes3 dark4 spots5` | 0/0, 96 | 1/0, 49 |
| 1 | `2Permanently smoother` | 0/0, 96 | 1/0, 49 |
| 1 | `100% safe1` | 0/0, 96 | 1/0, 49 |
| 2 | `Erases wrinkles.1 Boosts collagen.2` | 1/0, 49 | 2/0, 29 |
| 2 | `Heals skin.1 Treats acne.2` | 1/0, 49 | 2/0, 29 |
| 2 | `Erases wrinkles.1,2 Boosts collagen.` | 1/0, 49 | 2/0, 29 |
| 2 | `Heals skin!1 Treats acne?2` | 1/0, 49 | 2/0, 29 |
| 2 | `Erases wrinkles1. Boosts collagen2.` | 0/0, 91 | 2/0, 29 |

**Câu lành, cũ và mới giống nhau (0/0, không bị tách):** `SPF50`, `Pack of 12`, `4.8 stars`, `Vitamin B12`, `24h`, `$19.99`, `v2.0`, `Omega3 oil`, `CO2 free`, `PM2.5 shield`, `No.1 serum`, `pH5.5 balm`.

**Câu lành bị đổi kết quả:**

| Câu | Cũ | Mới |
|---|---|---|
| `Magic8 set` | 0/0, 96 | 0/1, 91 |
| `Kids2 pack` | 0/0, 96 | 0/1, 91 |
| `Love it.12 reviews so far` | 1 câu, 96 | 2 câu, 91 |
| `Ready in 5 min.2 pumps is enough` | 1 câu, 96 | 2 câu, 91 |

Hai câu đầu: máy không phân biệt được với số chú thích, và bản cũ đã gắn `Magic 8 set`, `Kids 2 pack` khi có khoảng trắng. Hai câu sau chỉ xảy ra khi người viết quên khoảng trắng.

## Test
- Bản mới: 94 test, 94 đạt, 0 trượt. Test cũ không bị sửa hay xoá dòng nào, chỉ thêm.
- Chạy bộ test mới trên `score.js` cũ: 89 đạt, 5 trượt. Khớp báo cáo builder.
- `index.html`, `link.js`, `style.css`, `ui.js` giống hệt bản cũ.
- Sáu chuỗi lặp dài 1.500 ký tự: chậm nhất 6,4 ms, không treo.

## Hạn chế còn lại
1. **Mới thấy, builder chưa ghi:** `No1 side effects` vẫn lọt (0/0), dù là câu High. Lý do: từ `no` bị loại khỏi danh sách để giữ `No1` là hạng nhất. `Zero1 side effects` và `No side effects1` thì bắt được. Kiểu viết này hiếm, không chặn.
2. Vẫn lọt như builder đã ghi: `Clinically proven123` (từ 3 chữ số) và `Clinically proven1.2` (giống số thập phân). `Erases wrinkles.123 Boosts collagen.` vẫn là một câu, 49 điểm.
3. Chưa mở app trên trình duyệt thật. Không chạy lại phép thử 20.000 bài ngẫu nhiên của builder.

## Việc cho product
- Chốt `Magic8 set` là Check hay là câu lành. Đây là câu duy nhất có thể đổi kết luận ca 1.
