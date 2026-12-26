# Đặc tả: HookSure bản gọn

Người làm: product. Ngày: 26/12/2026. Chuyển cho: designer, rồi builder.

Nguồn số: **[B]** brief, **[Y]** yêu cầu giao việc, **[M]** luật Meta và **[F]** FDA trong `01-research.md`, **[T]** tự đặt, chưa đo với khách.

## 1. Vấn đề và phần lõi
Freelancer viết quảng cáo skincare cần biết câu nào dễ gặp rủi ro trước khi khách xem. Lõi: dán bài, xem điểm, gửi link, nhận câu trả lời. Tất cả chạy trong trình duyệt, không ai cần tài khoản.

## 2. Luồng
```mermaid
flowchart TD
  subgraph S[Freelancer]
    A[Dán bài] -->|Score my ad| B{Bài hợp lệ?}
    B -->|Không| C[Báo lỗi, giữ nguyên chữ]
    C -->|Sửa| A
    B -->|Có| D[Điểm, câu rủi ro, cách sửa]
    D -->|Sửa bài| A
    D -->|Copy review link| E[Tự gửi link cho chủ shop]
    K[Thấy câu trả lời] -->|Score another ad| A
  end
  subgraph O[Chủ shop]
    F{Link đọc được?} -->|Không| G[Báo link hỏng]
    F -->|Có| H[Xem bài, điểm, câu rủi ro]
    H -->|Approve| I[Link trả lời]
    H -->|Ask for changes và ghi chú| I
    I -->|Score your own ad| L[Ô chấm trống]
  end
  E -->|Mở link| F
  I -->|Copy reply link, tự gửi lại| K
```

## 3. Cách chấm
Không phân biệt hoa thường. Đổi nháy cong thành nháy thẳng. Khớp nguyên từ. Câu kết thúc ở xuống dòng, hoặc ở `.` `!` `?` khi sau đó là khoảng trắng hay hết bài. Điểm tối đa theo [B], điểm từng dấu hiệu là [T].

| Tiêu chí | Tối đa | Dấu hiệu được điểm |
|---|---|---|
| Hook | 20 | Xét câu đầu. +8: tối đa 12 từ. +6: có số hoặc một trong: skin, face, dry, oily, dull, tight, flaky, greasy, redness, sunscreen, serum, cleanser, moisturizer. +6: không mở bằng introducing, welcome to, we are, our brand, buy now, shop now, check out |
| Real person | 15 | +8: có I, I'm, I've, my, me, hoặc lời trong ngoặc kép từ 4 từ. +7: có morning, night, tonight, shower, gym, work, bed, day, week, winter, summer |
| Benefit | 15 | +8: có feel, feels, look, looks, leaves, helps, soft, softer, smooth, smoother, hydrated, comfortable, lightweight. +7: có you, your |
| Proof | 15 | +8: có số, trong 3 từ kế tiếp có customers, people, users, buyers, reviews, stars. +7: có review, reviews, tested, study, survey, rated |
| Specifics | 10 | +4: có niacinamide, hyaluronic acid, vitamin c, retinol, ceramide, ceramides, oat, aloe, glycerin, spf, squalane, salicylic acid. +3: có số liền ml, oz, g, %, days, weeks, hours, minutes. +3: có dry skin, oily skin, sensitive skin, combination skin, gel, cream, balm, foam, fragrance-free |
| Call to action | 5 | +5: hai câu cuối có shop, try, order, get, see, tap, click, learn more |
| Safety | 20 | Bắt đầu 20. Mỗi câu High trừ 10, mỗi câu Check trừ 5, không dưới 0 |

**Trần điểm [Y]:** cộng đủ 7 tiêu chí rồi mới áp trần. 1 câu High: tối đa 49. Từ 2 câu High: tối đa 29. Câu Check không kéo trần. Đếm theo câu: một câu có nhiều cụm chỉ tính một lần, theo mức cao nhất. Khi trần làm giảm điểm, hiện "Capped at 49 because 1 line is high risk." hoặc "Capped at 29 because 2 or more lines are high risk."

## 4. Nhóm từ rủi ro
Dấu `+` nghĩa là từ sau nằm trong 3 từ kế tiếp. **DISEASE** = acne, eczema, rosacea, psoriasis, dermatitis, melasma. **MARKS** = wrinkle, wrinkles, fine lines, dark spots, scars. Cụm từ và mức đều là [T]. Cột Nguồn ghi luật mà nhóm đó suy ra từ.

| # | Mức | Cụm từ | Cách sửa hiện trong app | Nguồn |
|---|---|---|---|---|
| 1 | High | cure, cures, cured, heal, heals | Say how skin feels or looks. | T |
| 2 | High | treat, treats, treating + DISEASE | Remove the condition. Describe the skin type. | T |
| 3 | High | erase, erases, remove, removes, reverse, reverses, eliminate, eliminates + MARKS | Try "reduces the look of fine lines". | F |
| 4 | High | boost, boosts, increase, increases, stimulate, stimulates, rebuild, rebuilds + collagen | Try "skin looks firmer". | F |
| 5 | High | botox, filler, fillers, prescription strength | Remove the comparison with medicine. | T |
| 6 | High | do you have, suffer from, suffering from, struggling with, your + DISEASE hoặc MARKS | Talk about the product, not the reader. | M |
| 7 | High | ugly, disgusting, embarrassing, embarrassed, ashamed, hate your skin | Start with a positive moment. | M |
| 8 | High | guarantee, guaranteed, 100% effective, works for everyone | Remove the promise. Share a real review. | T |
| 9 | High | permanent, permanently, forever, once and for all | Say how long one use lasts, if tested. | T |
| 10 | High | no side effects, zero side effects, 100% safe | Try "patch test first". | T |
| 11 | High | fda approved, fda-approved | Remove this claim. | T |
| 12 | High | whitening, bleaching, fairer skin | Try "more even-looking skin". | T |
| 13 | Check | before and after, before & after, before/after | Describe one result in words. | M |
| 14 | Check | overnight, instantly, instant results | Give a realistic time, if tested. | T |
| 15 | Check | miracle, magic, magical | Name the ingredient instead. | T |
| 16 | Check | flawless, perfect skin, poreless | Try "smoother-looking skin". | T |
| 17 | Check | clinically proven, dermatologist recommended, doctor recommended | Name the test, or remove it. | T |
| 18 | Check | detox, toxin-free, chemical-free | List what is in the formula. | T |
| 19 | Check | teen, teens, teenager, teenagers, kids | Write for adults 18 or older. | M |

Mỗi câu bị gắn hiện: nguyên câu, cụm từ được tô, mức, cách sửa. Không có câu nào: "No risky phrases found from our list."

## 5. Trạng thái của ô dán bài
Bỏ khoảng trắng hai đầu, rồi đếm bằng `text.length`. Tối đa 1500 ký tự [Y]. Hiện bộ đếm "0 / 1500". Kiểm theo đúng thứ tự dưới đây.

| Trạng thái | Điều kiện | Hiện |
|---|---|---|
| Rỗng | 0 ký tự | "Paste your ad text first." |
| Quá dài | Trên 1500 | "Your ad is over 1,500 characters. Shorten it to score." Không tự cắt chữ |
| Không phải tiếng Anh | Trên 10% chữ cái nằm ngoài A-Z [T], hoặc bài từ 8 từ mà không có từ nào trong: the, and, with, is, are, this, that, you, your, my, for, of, it, our | "This does not look like English. HookSure only checks English ads." Kèm nút "Score anyway" |

Sửa chữ sau khi chấm thì ẩn điểm và link cũ, phải chấm lại.

## 6. Link duyệt và link trả lời
- Link duyệt: `<địa chỉ trang>#r=<dữ liệu>`, gồm `{v:1, t:bài}`.
- Link trả lời: `<địa chỉ trang>#a=<dữ liệu>`, gồm `{v:1, t:bài, d:"approve" hoặc "changes", n:ghi chú}`.
- Mã hoá: JSON, UTF-8, base64url. Phần sau `#` không gửi lên máy chủ nào.
- Không để điểm trong link. Trang tự chấm lại từ bài.
- Chữ lấy từ link chỉ hiện dạng văn bản, không bao giờ chạy như HTML.
- Đổi phần sau `#` khi trang đang mở thì trang phải hiện lại đúng màn.

**Trang duyệt** luôn hiện tên HookSure, nguyên bài, tổng điểm, câu rủi ro, và hai nút Approve, Ask for changes. Ask for changes bắt buộc có ghi chú, tối đa 500 ký tự [T].

**Sau khi trả lời:** nút "Copy reply link", dòng "Nothing is sent until you send this link back.", nút "Score your own ad". Muốn đổi câu trả lời thì mở lại link duyệt.

**Người gửi mở link trả lời:** thấy "Approved" hoặc "Changes requested", ghi chú và nguyên bài.

**Copy thất bại:** hiện link trong ô chọn sẵn, kèm "Copy this link manually."

**Link hỏng:** không giải mã được, thiếu trường, sai giá trị, bài rỗng hoặc quá dài, ghi chú quá dài. Hiện "This link is broken or incomplete. Ask the sender for a new one." và nút "Score an ad".

**Hiện cạnh nút copy link duyệt:** "Your client will see the ad, the score and the flagged lines. Anyone with this link can read the ad. It cannot be revoked."

**Câu bắt buộc trên mọi màn:** "This is a checklist. It is not a Meta approval and it does not predict sales."

## 7. Hạn chế phải biết
- Ai có link đều đọc được bài. Link không thu hồi được.
- Link trả lời có thể bị làm giả. Nó không phải chữ ký.
- Chưa đưa lên mạng thì link chỉ mở được trên máy có file này.
- Link dài có thể bị ứng dụng nhắn tin cắt mất.
- Máy chỉ khớp từ. "Not a miracle" vẫn bị gắn. Bài không bị gắn vẫn có thể sai luật.
- Máy không biết con số trong bài có thật không.

## 8. Không làm
Đăng nhập, thu tiền, AI, lưu lịch sử, thu thập dữ liệu, gửi email, tạo ảnh, tạo video, đăng quảng cáo, đưa lên mạng, tự viết lại bài, chép code của hooksure.com.

## 9. Xong khi
**Bài mẫu A:** "My skin felt tight after every shower. This oat cleanser leaves it soft. 214 customers left reviews. 150 ml, made for dry skin. Try it this week."

1. Bấm đúp `app/index.html` là dùng được. Tab Network không có yêu cầu ra ngoài.
2. Bài A được 93: Hook 20, Real person 15, Benefit 8, Proof 15, Specifics 10, Call to action 5, Safety 20.
3. Thêm "It erases wrinkles." vào cuối bài A: còn 49, có 1 câu High.
4. Thêm tiếp "It boosts collagen.": còn 29, có 2 câu High.
5. "Do you have acne?" bị gắn High ở nhóm 6.
6. Mỗi nhóm trong 19 nhóm có ít nhất một test.
7. 1500 ký tự thì chấm được. 1501 thì báo quá dài và chữ còn nguyên.
8. Ô rỗng, bài tiếng Việt và link bị cắt nửa đều hiện đúng câu ở mục 5 và 6.
9. Link duyệt mở ở cửa sổ ẩn danh cùng máy hiện đúng từng ký tự, kể cả emoji và xuống dòng.
10. Cả hai nút đều tạo được link trả lời. Mở link đó thấy đúng câu trả lời và ghi chú. Thiếu ghi chú thì Ask for changes chưa tạo link.
11. "Score your own ad" mở ô chấm trống.
12. Bài chứa `<img src=x onerror=alert(1)>` hiện thành chữ, không chạy.
13. Mọi màn có tên HookSure và câu bắt buộc ở mục 6.
14. Test chạy xanh, reviewer kết luận ĐẠT.

## 10. Sửa sau lượt kiểm 1
Ngoại lệ chỉ bỏ đúng lần khớp đó của đúng nhóm đó, cụm khác trong câu vẫn bị gắn. Danh sách từ và đơn vị thêm ở mục này là [T].
- **P1, sửa ngay (thay cho định nghĩa câu ở mục 3).** Câu kết thúc ở xuống dòng, hoặc ở `.` `!` `?` rồi đến 0 hay nhiều dấu đóng `"` `'` `”` `’` `)` `]`, khi sau đó là khoảng trắng hay hết bài. Dấu đóng thuộc câu trước.
- **P2, nhóm 5, sửa ngay (ngoại lệ cho mục 4).** Bỏ gắn filler, fillers khi từ đầu câu là no hoặc zero, và mọi từ trong câu đều thuộc: no, zero, added, and, or, filler, fillers, fragrance, fragrances, perfume, paraben, parabens, sulfate, sulfates, dye, dyes, silicone, silicones, alcohol, additives. "Plump lips, no fillers." vẫn High.
- **P2, nhóm 8, sửa ngay (ngoại lệ cho mục 4).** Bỏ gắn guarantee khi ngay trước nó là money-back hoặc money back, và câu không có DISEASE, MARKS, result, results, work, works. Từ guaranteed luôn High.
- **P2, nhóm 9, sửa ngay (ngoại lệ cho mục 4).** Bỏ gắn forever khi ngay trước là my và ngay sau là serum, cleanser, moisturizer, sunscreen, cream, balm, gel hoặc foam. "Smooth skin forever." vẫn High.
- **P2, embarrassed và kids, để sau.** Khớp từ không phân biệt được "embarrassed by creams" với "embarrassed by my skin". Giữ High ở nhóm 7, Check ở nhóm 19.
- **P3, sửa ngay (thay cho danh sách từ ở mục 5).** Thêm: after, before, from, when, every, made, dry, soft, feels. Ngưỡng 10% và 8 từ giữ nguyên.
- **P4, dấu gạch, sửa ngay (chỉ cho cụm ở mục 4, DISEASE, MARKS và ngoại lệ trên).** Chỗ có khoảng trắng hay gạch nối trong cụm khớp với một hay nhiều khoảng trắng hoặc gạch: U+002D, U+2010 đến U+2015, U+2212. Vậy "toxin free" cũng bị gắn. Câu hiện ra giữ nguyên chữ gốc.
- **P4, "fl oz", sửa ngay (thêm vào mục 3, Specifics).** Số liền "fl oz" được +3. **Chữ kiểu 𝗖𝘂𝗿𝗲𝘀, để sau:** app vẫn bỏ lọt, là hạn chế thêm vào mục 7.
- **Trình duyệt tối thiểu:** Safari và iOS 16.4, Chrome và Edge 87, Firefox 78. Bản cũ hơn không hỗ trợ, có thể thấy trang trống. Số suy từ cú pháp code dùng, chưa thử trên máy thật.
- **Test phải có, High/Check:** bài A 93; thêm `"It erases wrinkles."` 49; thêm tiếp `"It boosts collagen."` 29. 0/0: "No fillers, no fragrance.", "30-day money-back guarantee.", "My forever serum.". 1/0: "No fillers, no needles.", "Results in 7 days, money-back guarantee.", "FDA approved." viết bằng U+2013 thay khoảng trắng. 0/1: "Before-and-after photos.". Bài ở P3 của lượt kiểm 1 chấm được ngay.
