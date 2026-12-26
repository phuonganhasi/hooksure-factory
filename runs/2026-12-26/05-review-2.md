CHƯA ĐẠT

Reviewer, 26/12/2026, lượt 2. Chuyển cho: builder. L1 và mục 10 đã đúng. Còn 1 lỗi phải sửa (L2). Lỗi này có từ lượt 1, lượt kiểm trước bỏ sót, không phải do lần sửa này.

## Lỗi phải sửa
**L2. NẶNG. `app/score.js`, dòng 13 và 25–27: số chú thích ¹ ² ³ và số khoanh tròn ① ❶ bị tính là chữ, nên câu High bị bỏ lọt.**
Vì sao: `\p{N}` gồm cả nhóm ký hiệu số `\p{No}`. Hậu quả giống hệt L1: app nói "No risky phrases found", cả trên trang duyệt.

| Cách làm lại | App ra | Đúng phải là |
|---|---|---|
| Bài A, thêm ` Erases wrinkles¹. Boosts collagen².` | 88, 0 High | 29, 2 High (thay ¹ ² bằng `*` thì bị gắn đúng) |
| `Clinically proven¹ to hydrate.` | không gắn | Check nhóm 17 |
| `①Heals skin`, `❶Boosts collagen` | không gắn | High nhóm 1, High nhóm 4 |

Vì sao chặn: mục 3 ghi "khớp nguyên từ", và từ "wrinkles" vẫn nguyên ở đó. Câu có số chú thích thường là câu nói về công dụng, đúng loại app phải bắt.
Gợi ý: che `\p{No}` trong `straighten` như đã che U+FE0F (nhớ cờ `u`, giữ nguyên độ dài). Thử trên bản sao: 82/82 test vẫn xanh, các ca trên ra đúng. Cần test cho: số chú thích sau cụm, số khoanh tròn dính trước cụm, câu hiện ra giữ chữ gốc.

## Việc được giao kiểm
| Việc | Kết quả |
|---|---|
| L1 | Đã hết. Cả 4 ca lượt 1 ra đúng 29, High nhóm 2, 93, 93. Thêm 1️⃣, 1⃣, ❤️‍🔥, 👍🏽, ✔︎: đúng |
| Mục 10: P1, P2, P3, P4 | Đúng. Mọi ca bắt buộc ở "Test phải có" ra đúng số High/Check |
| Emoji sau dấu kết câu | Đã tách: ✨ ❤️ 🔥🔥 1️⃣ 🇺🇸 👩‍👩‍👧, có ngoặc kép, có hay không có khoảng trắng: đều 29 |
| Chỗ builder tự hiểu | Đồng ý cả hai: 1️⃣ không phải số, "No-fillers, no-dyes." không bị gắn |

## Ca đã thử
| Ca | Kết quả |
|---|---|
| Chạy lại test của builder (Node 22.24.0) | 82/82 xanh |
| Phá 9 chỗ vừa sửa trên bản sao | Test đỏ cả 9 lần |
| Tự viết bộ tách câu và bắt cụm riêng, so với app trên 60.000 bài ngẫu nhiên | 0 sai lệch về câu, nhóm, chữ gốc, trần, link đi và về. Bộ so này không có ¹ hay ① |
| 26.370 bài cố làm chậm, tới 1500 ký tự (ký tự ẩn, dấu đóng, gạch, cụm lặp) | Chậm nhất 70 ms, không treo |
| 1500, 1501, ô trống, tiếng Việt, bài P3 | Đúng |
| Luồng giao diện: chấm, link duyệt, thiếu ghi chú, link trả lời, thẻ `<img>`, sửa sau khi chấm | Đạt |
| 11 đoạn quảng cáo đời thường (4.5⭐, $18.50, a.m., U.S.) | Không tách sai, không gắn nhầm |
| Quét khoá, email, lời gọi ra ngoài trong `app/` | Không có |

**Xong khi:** dòng 2 đến 8, 10, 11 đạt. Dòng 1, 9, 12, 13 đạt phần code. Dòng 14 chưa đạt vì L2.

## Không chặn, chuyển product
- Bốn chỗ hở builder đã nêu là đúng: câu ngăn bằng `‼️`, `…` hay emoji không có dấu chấm chỉ tính một câu; "1.7 fl. oz." không được điểm; "No fillers, fragrance-free." vẫn High; chữ kiểu 𝗖𝘂𝗿𝗲𝘀 vẫn lọt.
- `"Câu một.""Câu hai."` viết dính nhau chỉ tính một câu, đúng chữ của P1.
- Ký tự ẩn nằm trong cụm (U+200B, U+00AD) làm lọt cụm đó. Hiếm, có thể ghi vào mục 7.

## Không kiểm được
Trình duyệt thật: bấm đúp, tab Network, ẩn danh, copy, 390px và 1280px, mức trình duyệt tối thiểu. Reviewer cùng hãng model với builder, nên có thể cùng bỏ sót một kiểu lỗi.
