# Báo cáo build: HookSure bản gọn

Builder, 26/12/2026. Chuyển cho: reviewer. Mở `app/index.html` bằng bấm đúp. Chạy test: vào `app/`, gõ `node --test`.

**File trong `app/`:** `index.html` (khung, chính sách chặn mạng), `style.css` (theo mockup), `score.js` (chấm điểm), `link.js` (mã hoá link), `ui.js` (các màn), `test/score.test.js`, `test/link.test.js`, `test/ui.test.js`. Không thư viện. Tách `style.css` và `ui.js` để chính sách bảo mật cấm được mã viết thẳng trong trang.

**Kết quả test thật** (Node v22.24.0):
```
# tests 58
# pass 58
# fail 0
# skipped 0
# duration_ms 201.993874
```
Đã cố ý làm hỏng 5 chỗ trên bản sao (trần 29, khoảng 3 từ, giới hạn ghi chú, ẩn điểm cũ, đổi màn theo #): lần nào test cũng báo đỏ.

**Máy này không có trình duyệt.** `ui.test.js` chạy `ui.js` thật trên trang giả lập: kiểm được luồng và chữ, không kiểm được hình thức.

| # | Xong khi | Bằng chứng | Còn thiếu |
|---|---|---|---|
| 1 | Bấm đúp chạy, không gọi mạng | ui: quét mã không có lệnh mạng, cookie, lưu trữ, địa chỉ ngoài | Chưa kiểm bằng mắt: bấm đúp, tab Network |
| 2 | Bài A được 93 | score, ui: đúng cả 7 tiêu chí | |
| 3 | Còn 49, 1 High | score, ui | |
| 4 | Còn 29, 2 High | score, ui | |
| 5 | "Do you have acne?" nhóm 6 | score | |
| 6 | 19 nhóm | score: 19 test, thử mọi cụm và một câu không được gắn cho mỗi nhóm | |
| 7 | 1500 và 1501 | score, ui: chữ còn nguyên | |
| 8 | Rỗng, tiếng Việt, link cắt | score, link (cắt ở mọi vị trí), ui: đúng câu | |
| 9 | Link giữ đúng ký tự | link, ui: emoji, xuống dòng, tab | Chưa kiểm bằng mắt: cửa sổ ẩn danh |
| 10 | Hai nút tạo link trả lời | link, ui: có thiếu ghi chú và ghi chú 501 ký tự | Chưa kiểm bằng mắt: copy thật |
| 11 | Score your own ad mở ô trống | ui | |
| 12 | Thẻ img hiện thành chữ | ui: không sinh thẻ img, mã không dùng innerHTML | Chưa kiểm bằng mắt |
| 13 | Tên và câu bắt buộc ở mọi màn | ui: nằm ngoài vùng đổi màn | Chưa kiểm bằng mắt |
| 14 | Test xanh, reviewer ĐẠT | Test xanh | Chờ reviewer |

**Chỗ chưa chắc**
1. **Chính sách bảo mật với file cục bộ:** nếu trình duyệt chặn nhầm `score.js`, trang sẽ trống. Đã thêm `file:` để tránh, nhưng chưa thử thật. Kiểm chỗ này trước tiên.
2. Hình thức ở 390px và 1280px chưa ai xem.
3. Đặc tả để ngỏ, tôi tự hiểu như sau:
   - "Trong 3 từ kế tiếp": từ đầu của cụm sau nằm trong 3 từ đó, và phải cùng câu.
   - Đoạn chỉ có emoji không tính là câu.
   - Câu dính nhiều nhóm thì hiện cách sửa của tất cả các nhóm.
   - Phần sau # lạ, không phải r hay a, cũng báo link hỏng.
4. Khoảng trắng ở hai đầu bài bị bỏ trước khi vào link, theo mục 5 của đặc tả.
5. Theo đúng danh sách đặc tả nên "healed", "healing" không bị gắn. Muốn thêm thì product sửa đặc tả.
6. Bốn chỗ designer tự quyết đã làm theo mockup, vẫn chờ duyệt.

## Lượt 2

Builder, 26/12/2026. Chuyển cho: reviewer. Chỉ sửa `app/score.js` và thêm test. `ui.js`, `link.js`, `index.html`, `style.css` không đổi.

**Đã sửa gì.** Viết test trước, chạy trên code lượt 1: 15 trong 23 test mới đỏ, 58 test cũ xanh.

| Điểm | Sửa trong `score.js` | Test đỏ trước khi sửa |
|---|---|---|
| L1 | `straighten` che U+FE0F và cả khung phím như 1️⃣ trước khi đếm từ, khớp cụm. Độ dài giữ nguyên nên câu hiện ra vẫn là chữ gốc | Dính trước cụm; nằm giữa cụm "+"; đứng riêng ở dòng đầu, dòng cuối; hiện High ở màn chấm và trang duyệt (4 test) |
| P1 | `sentences`: dấu đóng sau `.` `!` `?` thuộc câu trước | Cắt câu với `"` `'` `”` `’` `)` `]`; bài A 93, 49, 29 (2 test) |
| Emoji sau dấu kết câu | `sentences`: emoji dính liền thuộc câu trước, sau nó là câu mới, có hay không có khoảng trắng | "It erases wrinkles.✨ It boosts collagen." còn 29; emoji cùng dấu đóng (2 test) |
| P2 nhóm 5, 8, 9 | `SAFE`: bỏ đúng lần khớp đó | Mỗi nhóm một test; "cụm khác trong câu vẫn bị gắn" (4 test) |
| P3 | Thêm 9 từ vào `COMMON` | Bài P3 của reviewer chấm được ngay (1 test) |
| P4 gạch | `riskPhrases`, chỉ dùng cho mục 4 và ngoại lệ | 8 kiểu gạch, "Before-and-after photos." (1 test) |
| P4 fl oz | Thêm vào `MEASURE` | "1.7 fl oz" được 3 điểm (1 test) |

Tám test mới còn lại xanh từ đầu. Chúng giữ cho phần cũ không hỏng: chữ có dấu rời là một từ, "Plump lips, no fillers." và "Smooth skin forever." vẫn High, embarrassed và kids vẫn bị gắn, "Dr.™Jart" không bị tách.

**Lỗi do chính lượt này gây ra, đã sửa.** Bản đầu của phép tách câu chạy lâu gấp đôi mỗi khi bài thêm một cặp ký tự ẩn U+FE0F U+20E3: 24 cặp mất 753 ms, dài hơn thì treo trang, kể cả qua link duyệt. Đã viết test (đỏ), sửa, giờ 740 cặp mất 0,5 ms. Vì thế tổng test mới là 24.

**Kết quả test thật** (Node v22.24.0, `node --test` trong `app/`):
```
# tests 82
# pass 82
# fail 0
# skipped 0
# duration_ms 216.620034
```

**Thử thêm ngoài bộ test:**
- 20.000 bài ghép ngẫu nhiên không có ca nào ở mục 10: điểm mới trùng hoàn toàn với code lượt 1.
- 20.000 bài có emoji, dấu đóng, gạch dài và cụm ngoại lệ: câu gốc, trần điểm, link đi và về không sai lần nào. Bài chậm nhất 1,2 ms.

**Chỗ còn hở, chưa sửa vì ngoài danh sách. Chuyển product xem:**
1. Câu ngăn nhau bằng thứ khác `.` `!` `?` vẫn dính thành một câu, nên bài A thêm hai câu High chỉ còn 49 thay vì 29. Đã chạy thử ba kiểu: `‼️`, emoji không có dấu chấm ("wrinkles ✨ It boosts…"), và `…`.
2. "1.7 fl. oz." (có dấu chấm) vẫn không được điểm Specifics.
3. "No fillers, fragrance-free." và "My forever face cream." vẫn High, đúng chữ của mục 10.
4. Chữ kiểu 𝗖𝘂𝗿𝗲𝘀 vẫn lọt, product đã quyết để sau.

**Tôi tự hiểu, nhờ kiểm:**
- 1️⃣ là emoji, không phải số: không được điểm "có số" ở Hook.
- Ở ngoại lệ nhóm 5, từ có gạch nối được tách ra để xét, nên "No-fillers, no-dyes." không bị gắn.

**Vẫn chưa kiểm được:** trình duyệt thật (bấm đúp, tab Network, copy, 390px và 1280px) và mức trình duyệt tối thiểu ở mục 10. Máy này không có trình duyệt.


## Lượt 3: L2 và cùng kiểu lỗi

**Đã sửa gì.** Chỉ sửa `app/score.js`, ở hàm làm sạch `clean` (trước là `straighten`). `flagSentence` chỉ đổi cách lấy vị trí, để chữ tô vẫn là chữ gốc.
- Số chú thích, số khoanh tròn (cả nhóm `\p{No}`) và dấu ™ ® © * † ‡ thành khoảng trắng khi khớp cụm.
- U+200B, U+00AD, U+2060 được bỏ khi khớp cụm.

**Test:** viết 5 test trước, cả 5 đỏ, 82 test cũ xanh. Sau khi sửa (Node, `node --test` trong `app/`):
```
# tests 87
# pass 87
# fail 0
# skipped 0
# duration_ms 266.511955
```
- Bài A ra 93, thêm một câu High ra 49, thêm hai câu ra 29. Ca của reviewer `Erases wrinkles¹. Boosts collagen².` ra 29, 2 High.
- Thử thêm: 20.000 bài ngẫu nhiên không có ký tự mới, kết quả trùng hoàn toàn lượt 2. 20.000 bài có chèn các ký tự này: câu gốc không sai lần nào; khi số câu tách ra bằng nhau thì số High/Check trùng với bản sạch. Bài lặp ký tự tới 1500 chữ: chậm nhất 1,5 ms.

**Còn hở, chưa sửa vì nằm ngoài hàm làm sạch hoặc ngoài danh sách:**
1. Dấu chú thích đứng **sau** dấu chấm không tách câu: `Erases wrinkles.¹ Boosts collagen.²` vẫn bị gắn và tô, nhưng gộp thành 1 câu High, bài A ra 49 thay vì 29. Với `*` và U+200B sau dấu chấm cũng vậy. Muốn sửa phải đổi luật tách câu.
2. Ký tự ẩn khác nằm trong cụm vẫn làm lọt: đã thử U+200D và U+FEFF.
3. `Before*/after.` vẫn lọt, vì dấu nằm ngay trước gạch chéo.

**Vẫn chưa kiểm được:** trình duyệt thật.
