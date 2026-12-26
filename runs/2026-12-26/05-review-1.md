CHƯA ĐẠT

Reviewer, 26/12/2026, lượt 1. Chuyển cho: builder. Có 1 lỗi phải sửa: nó làm sai điểm và bỏ lọt câu High.

## Lỗi phải sửa
**L1. NẶNG. `app/score.js`: emoji có ký tự ẩn U+FE0F (✔️ ❤️ ⚡️ ☀️ ⬇️ 1️⃣) bị tính như chữ.**
Vì sao: `WORD` và hai đầu của `phraseSource` có `\p{M}`. U+FE0F và khung phím U+20E3 thuộc nhóm đó. ✨ và ✅ không có ký tự này nên chạy đúng, và test chỉ thử ✨ 😀.

| Cách làm lại | App ra | Đúng phải là |
|---|---|---|
| Bài A, xuống dòng `✔️Heals skin`, xuống dòng `✔️Boosts collagen` | 88, 0 High, "No risky phrases found" (cả trang duyệt) | 29, 2 High (thay ✔️ bằng ✨ thì ra đúng 29) |
| `treats ❤️ ❤️ ❤️ acne` | không gắn | High nhóm 2 |
| Bài A, thêm hai dòng `❤️` và `☀️` | 88, mất 5 điểm Call to action | 93 |
| Dòng đầu `❤️`, rồi bài A | 87, mất 6 điểm Hook | 93 |

Dấu ✔️ gạch đầu dòng rất hay gặp trong quảng cáo, và chủ shop sẽ duyệt nhầm bài có câu High. Sửa xong cần test cho: emoji dính trước cụm từ, nằm giữa cụm "+", đứng riêng ở dòng đầu và cuối. Giữ nguyên câu gốc khi hiện, và chữ có dấu rời (e + U+0301) vẫn là một từ.

## Không chặn, chuyển product xem (app làm đúng chữ của đặc tả)
- **P1. Vừa.** `"It erases wrinkles." "It boosts collagen."` chỉ tính 1 High (trần 49), vì sau dấu chấm là ngoặc kép, không phải khoảng trắng. Lời khách trong ngoặc kép rất hay gặp.
- **P2. Vừa.** Câu an toàn bị gắn High: "No fillers, no fragrance.", "30-day money-back guarantee.", "My forever serum.", "I was embarrassed by how many half-used creams I had." (trần 49). "Once the kids are asleep" bị Check.
- **P3. Nhẹ.** Bài tiếng Anh thật bị báo không phải tiếng Anh: "Dry skin loves oat. Soft after one wash. Order today." Có nút Score anyway nên không kẹt.
- **P4. Nhẹ.** Không bị gắn: "before-and-after", "FDA–approved" (gạch dài), chữ kiểu 𝗖𝘂𝗿𝗲𝘀. "1.7 fl oz" không được điểm Specifics.

## Ca đã thử
| Ca | Kết quả |
|---|---|
| Chạy lại test của builder (Node 22.24.0) | 58/58 xanh |
| 1500 / 1501, cả bài toàn emoji; ô toàn khoảng trắng lạ | Đúng |
| 3 câu High cùng dòng; `!!!`, `?!`; High và Check cùng câu | Đúng |
| Phủ định "Not a cure" | Bị gắn, đúng mục 7 đặc tả |
| 14 bài skincare đời thường | Không lỗi code; gắn nhầm ghi ở P2, P3 |
| 21 link sai kiểu (mảng, null, `__proto__`, thừa chữ, 501 ký tự) | Không ca nào làm sập, sai kiểu đều báo hỏng |
| 20.000 bài ghép ngẫu nhiên: câu gốc, trần, link đi và về | 0 sai lệch, nhưng phép thử này không bắt được L1 |
| Bài xấu nhất cho tốc độ, 1500 ký tự | 65 ms |
| 6 luồng giao diện tự viết: HTML trong bài và ghi chú, copy hỏng, sửa sau khi chấm | Đạt |
| Quét khoá, email, dữ liệu riêng, lời gọi ra ngoài trong `app/` | Không có |

**Xong khi:** dòng 2 đến 8, 10, 11 đạt. Dòng 1, 9, 12, 13 đạt phần code, chưa xem trên trình duyệt. Dòng 14 chưa đạt vì L1.

## Content-Security-Policy với file cục bộ (suy luận, chưa chạy thật)
- Trang `file://` không có nguồn gốc rõ ràng, nên riêng `'self'` có thể không khớp, tuỳ trình duyệt.
- `file:` khớp theo giao thức. CSP3 mục 1.3 đòi ghi rõ giao thức khác http(s), và app đã ghi. **Mức chắc chắn: cao** là `score.js`, `link.js`, `ui.js`, `style.css` không bị chặn.
- Độ rộng thanh điểm đặt bằng `style.setProperty`, không bị `style-src` chặn. **Mức chắc chắn: cao.**

## Không kiểm được
- Bấm đúp thật, tab Network, cửa sổ ẩn danh, copy thật, hình thức ở 390px và 1280px.
- Safari trước 16.4 không hiểu cú pháp `(?<=` trong `score.js`, nên nhiều khả năng vùng chính trống. Suy luận từ kiến thức, chưa thử. Đặc tả không nêu trình duyệt tối thiểu.
- Reviewer cùng hãng model với builder, nên có thể cùng bỏ sót một kiểu lỗi.
