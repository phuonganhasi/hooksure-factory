---
name: hunt-error-class
description: Từ một ca bị bỏ lọt hoặc chấm sai, tìm ra cả kiểu lỗi rồi mới sửa, có test cho từng biến thể. Dùng khi reviewer trả bài về, khi có người nói "app bỏ lọt câu này", "vẫn cho điểm cao", "sửa lỗi này". Không dùng khi làm tính năng mới hay chỉnh giao diện.
---

# Săn cả kiểu lỗi

Viết ra từ lần chạy 26/12: builder sửa đúng ca `✔️Heals skin` được báo, lượt sau lại trượt vì `Erases wrinkles¹`. Hai ca đó là cùng một kiểu lỗi.

## Đầu vào
- Câu hoặc file làm lộ lỗi, kết quả app đưa ra, kết quả đúng phải là gì. Thiếu kết quả đúng thì xem `runs/<ngày>/02-spec.md`, đặc tả không nói thì hỏi product.

## Các bước
1. Viết một test đúng ca được báo và chạy. Đo xong: test đỏ.
2. Gọi tên kiểu lỗi bằng một câu, không nhắc tới ca cụ thể. Ví dụ: "ký tự không phải chữ dính sát vào chữ thì app không nhận ra chữ". Đo xong: câu đó giải thích được ca vừa báo.
3. Liệt kê ít nhất 6 biến thể: dính trước, dính sau, ở giữa hai câu, nhiều ký tự liền nhau, chữ hoa, cuối dòng. Chạy hết trên app hiện tại. Đo xong: có bảng biến thể nào lọt, biến thể nào không.
4. Viết ít nhất 3 câu lành trông gần giống, để biết sửa xong có bắt nhầm không.
5. Sửa ở một chỗ gốc. Không thêm luật riêng cho từng ca. Đo xong: mọi biến thể và câu lành đều đúng.
6. Chạy lại toàn bộ test cũ. Đo xong: không test cũ nào đỏ.

## Không làm
- Không sửa test cũ cho xanh. Test cũ sai so với đặc tả thì báo product.
- Không giấu biến thể chưa sửa được. Ghi vào báo cáo, mục hạn chế.

## Xong khi
- [ ] Có câu gọi tên kiểu lỗi, bảng biến thể trước và sau.
- [ ] Test mới và test cũ đều xanh.

## Sổ feedback
| Ngày | Feedback | Đã sửa gì |
|---|---|---|
| 26/12/2026 | Bài bị trả về 2 lần vì cùng một kiểu lỗi | Viết skill này |
