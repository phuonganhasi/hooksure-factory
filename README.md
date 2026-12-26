# HookSure Factory

Agent factory đầu tiên của tôi. Tôi đưa một yêu cầu vào, 7 agent đi qua từng công đoạn làm sản phẩm, và tôi nhận về một app chạy được. Lần chạy thử đầu tiên làm ra **HookSure bản gọn**: dán chữ quảng cáo skincare, thấy điểm và câu dễ gặp rủi ro, rồi gửi một link cho chủ shop duyệt.

**Phương Anh** · Build to Own Master, tuần 9

| Phần | Ở đâu |
|---|---|
| Quy trình | [workflow.png](workflow.png) |
| Sơ đồ tổ chức | [org-chart.png](org-chart.png) |
| Brief của từng agent | [agents/](agents/) |
| Ảnh một lần chạy thật | [screenshots/](screenshots/) |
| Mọi file agent làm ra trong lần chạy | [runs/2026-12-26/](runs/2026-12-26/) |
| App | [app/](app/), tải về rồi bấm đúp `index.html` |

## 1. Việc tôi đang làm hằng ngày

Trợ lý AI của tôi đọc danh sách việc đang mở của tôi ngày 26/12/2026, tất cả 53 việc, rồi gom thành nhóm. Đây là danh sách việc, chưa phải toàn bộ phiên làm việc của ba tháng.

| Nhóm việc | Số việc | Ví dụ | Vai trò giao được cho agent |
|---|---|---|---|
| Đăng bài và kéo khách | 18 | Tìm nhóm Facebook, viết bài mời dùng thử, đăng mỗi ngày | growth |
| Nghiên cứu và mổ xẻ đối thủ | 10 | Phân tích app, fanpage, giá | researcher |
| Dựng app và trang web | 9 | HookSure, app tạo ảnh, trang bán hàng | product, designer, builder, reviewer |
| Đặc tả, báo cáo, kế hoạch | 5 | Mô tả sản phẩm, chiến lược tăng trưởng | product, growth |
| Ebook, bộ skill, video | 5 | Ebook về đội agent, bộ skill dựng trang | chưa giao |
| Tìm việc freelance | 2 | Hồ sơ dịch vụ, thư chào việc | chưa giao |
| Email cho người đăng ký | 2 | Kế hoạch gửi thư | chưa giao |
| Tài khoản và đăng ký | 2 | Quản lý gói và đăng nhập | không giao, tôi tự làm |

**Quy trình tôi chọn: từ một yêu cầu tới app chạy được.** Ba nhóm lặp lại nhiều nhất, đăng bài, nghiên cứu và dựng app, thật ra là các công đoạn của cùng một dây chuyền. Tôi đã đi hết dây chuyền này một lần cùng trợ lý AI, từng bước một, và ra được HookSure đang chạy ở [hooksure.com](https://hooksure.com). Vì đã làm được rồi nên tôi mới giao cho factory.

## 2. Quy trình

![Quy trình](workflow.png)

| Công đoạn | Agent | Học ở buổi | Ra file gì |
|---|---|---|---|
| Nhận yêu cầu, viết brief | chief-of-staff | 9 | `briefs/` |
| Thị trường, đối thủ, giá | researcher | 1, 2, 3 | `01-research.md` |
| Đặc tả và user flow | product | 4 | `02-spec.md` |
| Mockup bấm được | designer | 4 | `03-mockup.html` |
| Tôi duyệt lần 1 | tôi | | |
| Viết app và test | builder | 3, 4 | `app/`, `04-build-report.md` |
| Kiểm độc lập | reviewer | 9 | `05-review-*.md` |
| Growth loop và bài ra mắt | growth | 6, 7 | `06-launch-kit.md` |
| Tôi duyệt lần 2, rồi ra mắt | tôi | | |

## 3. Đội agent

![Sơ đồ tổ chức](org-chart.png)

Tôi nói chuyện trực tiếp với chief-of-staff. Bảy agent vì tôi muốn đi đủ các công đoạn đã học, và mỗi agent lo một công đoạn. Người làm và người kiểm luôn là hai agent khác nhau.

Bốn việc luôn phải qua tôi: tiêu tiền, đưa ra ngoài, xoá dữ liệu, đổi phạm vi sản phẩm. Phần chặn được bằng máy nằm trong [.claude/settings.json](.claude/settings.json). Lời cấm khác trong brief mới là lời dặn, chưa chặn được bằng máy.

## 4. Lần chạy thật ngày 26/12/2026

Yêu cầu đưa vào: *làm HookSure, đi qua đủ các công đoạn làm ra sản phẩm*. Từ lúc giao việc tới lúc chờ tôi duyệt lần 2 là 35 phút, từ 19:35 tới 20:10. Người đóng vai chief-of-staff là phiên Claude Code chính, trợ lý AI của tôi. Sáu agent còn lại chạy thành sáu agent phụ, mỗi agent đọc brief của mình trong `agents/` rồi mới làm.

| Công đoạn | Kết quả thật |
|---|---|
| researcher | 5 đối thủ có giá. Kết luận: nên làm bản nhỏ để thử |
| product | 7 tiêu chí chấm, 19 nhóm từ rủi ro, 14 điều kiện "Xong khi" |
| designer | Mockup 24 trạng thái cho hai vai |
| builder | App chạy trong trình duyệt, không máy chủ, không thu thập dữ liệu |
| reviewer | Trả về 2 lần, tới lượt 3 mới ĐẠT. Test từ 58 lên 87, đều xanh |
| growth | Bản nháp bài ra mắt, tin nhắn mẫu, con số để đo |

Reviewer bắt được một lỗi mà 58 test của builder không thấy: thêm hai dòng `✔️Heals skin` và `✔️Boosts collagen` vào bài thì app bỏ lọt cả hai câu rủi ro và vẫn cho 88 điểm. Đúng ra bài đó chỉ được 29.

Bốn ảnh dưới đây xuất từ chính các file nhật ký và kết quả lệnh của lần chạy, vì máy của agent không có màn hình để chụp.

**1. Giao việc**

![Giao việc](screenshots/1-giao-viec.png)

**2. Các agent chuyển việc cho nhau**

![Chuyển việc](screenshots/2-chuyen-viec.png)

**3. Reviewer trả bài về, rồi cho đạt**

![Kiểm và trả về](screenshots/3-kiem-va-tra-ve.png)

**4. Kết quả cuối**

![Kết quả](screenshots/4-ket-qua.png)

## 5. Bước bị kẹt, và tôi sẽ sửa gì

- **Bước kẹt nhất: builder và reviewer.** Bài bị trả về 2 lần vì cùng một kiểu lỗi, ký tự lạ dính vào chữ. Lượt đầu builder chỉ sửa đúng ca được báo, nên lượt sau lại dính ca khác. **Đã sửa:** [brief của builder](agents/builder.md) có thêm dòng, gặp lỗi thì tìm cả kiểu lỗi đó rồi mới sửa.
- **Chỗ duyệt lần 1 bị bỏ qua.** Factory đi tiếp khi tôi chưa xem mockup. Lần này không có gì đưa ra ngoài nên chưa gây hại. **Đã sửa:** [brief của chief-of-staff](agents/chief-of-staff.md) ghi rõ, chưa có câu duyệt của tôi thì không giao việc tiếp.
- **Chưa ai mở app trên trình duyệt trong lúc chạy.** Máy của agent không có trình duyệt, nên phần hình thức chỉ kiểm được trên trang giả lập. **Sẽ sửa:** cho reviewer một máy có trình duyệt.
- **Reviewer cùng hãng model với builder.** Hai bên có thể cùng bỏ sót một kiểu lỗi. **Sẽ sửa:** lần sau dùng model của hãng khác để kiểm.

App còn vài hạn chế đã biết, ví dụ "Clinically proven1" (số chú thích dính vào chữ) chưa bị gắn. Danh sách đầy đủ ở [05-review-3.md](runs/2026-12-26/05-review-3.md). App này là danh sách kiểm, không phải Meta duyệt.

## 6. Chạy lại factory này

1. Tải kho này về, mở Claude Code trong thư mục.
2. Gõ: `Dùng agent chief-of-staff. Yêu cầu: <việc của bạn, kèm kết quả muốn có>`.
3. Đọc đặc tả và mockup khi được hỏi. Chỉ duyệt khi bấm thử thấy đúng.

Chạy test của app: vào thư mục `app/`, gõ `node --test`.

## Nguồn

Cách chia công đoạn học từ khoá Build to Own Master. Kho này chỉ chứa phần tôi và các agent của tôi tự viết, không chép skill hay tài liệu của khoá.
