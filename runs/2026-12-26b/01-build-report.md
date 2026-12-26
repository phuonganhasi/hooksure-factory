# Báo cáo build: số chú thích dính vào chữ

Builder, 26/12/2026. Chuyển cho: reviewer. Chỉ sửa `app/score.js` và `app/test/score.test.js`.

## Kiểu lỗi
> Số chú thích dính sát vào chữ hay dấu kết câu bị app đọc thành một phần của chữ hay câu, nên app không nhận ra cụm từ hoặc chỗ hết câu.

Câu này giải thích cả hai lỗi: `proven1` bị đọc thành một từ lạ, còn `wrinkles.1` bị đọc như câu chưa hết.

## Biến thể trước và sau
Số là High/Check. "Điểm" là điểm khi thêm câu đó vào sau bài A.

| Biến thể | Trước | Sau | Điểm trước → sau |
|---|---|---|---|
| Dính sau: `Clinically proven1` | 0/0 | 0/1 | 93 → 88 |
| Dính trước: `1Heals skin` | 0/0 | 1/0 | 93 → 49 |
| Giữa cụm: `Treats1 very2 stubborn3 acne4` | 0/0 | 1/0 | 93 → 49 |
| Nhiều số: `Clinically proven1,2 to hydrate` | 0/0 | 0/1 | 93 → 88 |
| Chữ hoa, cuối dòng: `ERASES WRINKLES1` | 0/0 | 1/0 | 93 → 49 |
| Trước dấu chấm: `Erases wrinkles1.` | 0/0 | 1/0 | 93 → 49 |
| Có gạch nối: `FDA1-approved2` | 0/0 | 1/0 | 93 → 49 |
| Ngoặc vuông: `Clinically[1] proven` | 0/0 | 0/1 | 93 → 88 |
| Ngoại lệ, phải là 0/0: `My1 forever serum2` | 1/0 | 0/0 | 49 → 93 |
| Sau dấu chấm: `Erases wrinkles.1 Boosts collagen.2` | 1/0 | 2/0 | 49 → 29 |
| Số mũ sau dấu chấm: `….¹ ….²` | 1/0 | 2/0 | 49 → 29 |
| Dấu sao, thập giá: `….* ….†` | 1/0 | 2/0 | 49 → 29 |
| Ngoặc: `….[1] ….(2)` | 1/0 | 2/0 | 49 → 29 |
| Sau `!` `?`: `…!1 …?2` | 1/0 | 2/0 | 49 → 29 |
| Sau ngoặc kép: `“….”1 …` | 1/0 | 2/0 | 49 → 29 |
| Ký tự ẩn U+200B sau dấu chấm | 1/0 | 2/0 | 49 → 29 |
| `Erases wrinkles1.2 Boosts collagen.` | 1/0 | 1/0, **chưa sửa** | 49 → 49 |
| `Erases wrinkles.1Boosts collagen.` | 1/0 | 1/0, **chưa sửa** | 49 → 49 |

**Câu lành:** `SPF50`, `Pack of 12`, `4.8 stars`, `Vitamin B12`, `24h hydration`, `No.1 serum`, `soft.24 hours`, `Skin1004`, `$9.99`, `Retinol0.5%` và vài câu nữa. Không câu nào bị gắn hay tách. Bảng thử riêng có 19 bài lành: điểm và số câu trùng bản cũ.

## Đã đổi gì trong `score.js`
- **Trong hàm làm sạch `clean`:** số chú thích 1 đến 2 chữ số thành khoảng trắng khi khớp cụm. Số dính vào chữ chỉ bị che khi chữ đó có trong cụm rủi ro hoặc ngoại lệ, nên `SPF50`, `B12` không bị đụng. Danh sách này tự lấy từ 19 nhóm, không gõ tay.
- **Trong luật tách câu `END`:** dấu chú thích sau `.` `!` `?` thuộc câu trước. Bỏ qua khi trước dấu chấm là số, chữ viết tắt như `No.`, hoặc sau số là đơn vị đo.
- Thang điểm, trần 49/29 và 19 nhóm từ không đổi. Câu hiện ra vẫn là chữ gốc.

## Kết quả test thật
Test đầu tiên `Clinically proven1` đỏ trước khi sửa (88 test, 87 đạt, 1 trượt). Các test còn lại viết sau khi sửa, rồi chạy ngược trên `score.js` cũ: 5 trong 7 test mới đỏ. Hai test kia (câu lành, chống treo) xanh cả hai bản, vì chúng giữ cho phần cũ không hỏng.
```
# tests 94
# pass 94
# fail 0
# skipped 0
# duration_ms 331.550175
```
87 test cũ đều xanh, không sửa test cũ nào.

Thử thêm ngoài bộ test:
- 20.000 bài ngẫu nhiên không có chú thích: kết quả trùng hoàn toàn bản cũ.
- 20.000 bài có chèn số chú thích: điểm và số High/Check trùng bản sạch, chữ gốc không mất lần nào. Chậm nhất 1,3 ms.

## Hạn chế còn lại
1. `wrinkles1.2 Boosts`: không phân biệt được với số thập phân, nên không sửa. Cụm đầu vẫn lọt.
2. `wrinkles.1Boosts` (không có khoảng trắng): vẫn là một câu, vì đặc tả đòi khoảng trắng sau dấu kết câu. Cả câu vẫn bị gắn.
3. Số từ 3 chữ số trở lên, như `fillers123`: không coi là chú thích, vẫn lọt.
4. `Before1/after` và chữ chú thích `ᵃ`: vẫn lọt. Reviewer lượt 3 đã chuyển product hai ca cùng loại.
5. `.™` sau dấu chấm không tách câu, để giữ đúng `Dr.™ Jart`.
6. Số dính vào từ chỉ dùng cho 7 tiêu chí (`214 customers1`, `tested2`) vẫn không được cộng điểm. Điểm có thể thấp hơn thật, nhưng không lọt rủi ro.
7. Có thể tách thừa khi người viết quên khoảng trắng: `Love it.12 reviews so far` thành hai câu.
8. Tên hàng trùng từ rủi ro giờ bị gắn: `Magic8 set` là Check, giống `Magic 8 set`.
9. Chưa ai mở app trên trình duyệt thật.

## Chỗ phải đoán
- **Bàn giao không nói số mấy chữ số là chú thích.** Tôi chọn tối đa 2.
- **Bàn giao không nói có áp cho 7 tiêu chí không.** Mục tiêu chỉ nói câu rủi ro, nên tôi chỉ áp cho cụm rủi ro và ngoại lệ.
- **Đặc tả mục 3 đòi khoảng trắng ngay sau dấu chấm và khớp nguyên từ.** Bàn giao nói đúng phải ra 29 nên tôi làm theo. Product nên ghi thêm hai luật này vào đặc tả.
- **Reviewer lượt 3 ghi `Clinically proven1` là đúng luật, không tính là lỗi.** Bàn giao lại xếp vào việc phải làm. Tôi theo bàn giao.
- **Danh sách chữ viết tắt** (no, nr, vol, ver, vs, pt, st, dr, fig, ch, chữ cái đơn) là tôi tự đặt.
- **Skill không nói phải viết test cho mọi biến thể trước hay sau khi sửa.** Tôi chạy bảng biến thể trước, viết test sau, rồi chạy ngược trên bản cũ để kiểm.
- **Skill không nói làm gì khi có hai lỗi cùng lúc.** Tôi gọi tên chung một kiểu, sửa ở hai chỗ: làm sạch chữ và tách câu.
