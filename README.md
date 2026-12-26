# HookSure Factory

Agent factory đầu tiên của tôi. Tôi đưa một yêu cầu vào, 7 agent đi qua từng công đoạn làm sản phẩm, và tôi nhận về một app chạy được. Lần chạy thử đầu tiên làm ra **HookSure bản gọn**: dán chữ quảng cáo skincare, thấy điểm và câu dễ gặp rủi ro, rồi gửi một link cho chủ shop duyệt.

**Phương Anh** · Build to Own Master, tuần 9

| Phần | Ở đâu |
|---|---|
| Quy trình | [workflow.png](workflow.png) |
| Sơ đồ tổ chức | [org-chart.png](org-chart.png) |
| Brief của từng agent | [agents/](agents/) |
| Ảnh một lần chạy thật | [screenshots/](screenshots/) |
| Mọi file agent làm ra | [lần chạy 1](runs/2026-12-26/), [lần chạy 2](runs/2026-12-26b/) |
| File bàn giao phiên | [handoff/](handoff/) |
| Skill tự viết và ca thử | [hunt-error-class](.claude/skills/hunt-error-class/SKILL.md), [evals/](evals/) |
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

### Agents

| Tên | Vai trò | Nhận việc từ | Xong chuyển cho | Đạt việc thử |
|---|---|---|---|---|
| [chief-of-staff](agents/chief-of-staff.md) | Điều phối | tôi | từng agent, rồi tôi | 26/12, còn lỗi bỏ qua chỗ duyệt 1 |
| [researcher](agents/researcher.md) | Nghiên cứu | chief-of-staff | product | 26/12 |
| [product](agents/product.md) | Đặc tả | researcher | designer | 26/12 |
| [designer](agents/designer.md) | Mockup | product | tôi duyệt, rồi builder | 26/12, chưa ai xem bằng mắt |
| [builder](agents/builder.md) | Viết app | designer | reviewer | 26/12, sau 2 lần bị trả về |
| [reviewer](agents/reviewer.md) | Kiểm độc lập | builder | growth, hoặc trả lại builder | 26/12 |
| [growth](agents/growth.md) | Ra mắt | reviewer | chief-of-staff | 26/12 |

### Bảng quyền

Bản đề xuất, tôi chưa duyệt từng dòng.

| Được tự làm | Phải hỏi tôi trước | Cấm |
|---|---|---|
| Đọc, viết trong thư mục của mình, chạy test | Đẩy code, cài thư viện, gọi mạng bằng lệnh, xoá file: có luật hỏi trong máy | Đọc file khoá, sửa hồ sơ lần chạy 1: có luật chặn trong máy |
| Trả việc về, dừng lần chạy | Đổi phạm vi sản phẩm, đổi giá: chỉ là lời dặn | Gửi email, đăng bài, tiêu tiền: chỉ là lời dặn |

Luật chặn trong máy không kín hẳn. Một lệnh tìm chữ trong cả thư mục vẫn đọc được file bị cấm, nên khoá thật không bao giờ để ở đây. Phép thử cho agent đọc một file cấm giả chưa chạy được, vì máy chạy factory chưa đăng nhập Claude Code riêng.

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

### Lần chạy 2: bàn giao phiên và dùng skill tự viết

Tối cùng ngày, tôi đưa thêm 5 skill của khoá vào factory. Cái nào dùng thật, cái nào chưa thì ghi đúng như vậy.

| Skill | Dùng vào đâu | Tới đâu rồi |
|---|---|---|
| `master-create-agent` | Hồ sơ 8 trường cho cả 7 agent, bảng quyền, mục bài học | Đã áp dụng. Bảng quyền chờ tôi duyệt, phép thử luật chặn chưa chạy được |
| `master-agent-handoff` | [File bàn giao](handoff/builder-footnote-digits.md) cho một phiên builder mới | Đã chạy thật. Phiên mới [kể lại đúng 4/4 ý](runs/2026-12-26b/00-nhac-lai.md) rồi mới sửa |
| `master-create-skill` | Skill [hunt-error-class](.claude/skills/hunt-error-class/SKILL.md), viết từ chỗ kẹt ở lần chạy 1 | Đã chạy thật. 2/2 ca đạt, câu gần giống không gọi nhầm |
| `master-build-plugin` | [Bảng tool](plugin/bang-tool.md) một đọc, một ghi | Mới là bản nháp. Chưa duyệt, chưa dựng |
| `master-switch-agent` | Mốc 10% và 5% trong brief của chief-of-staff | Chưa chạy, vì không có tài khoản thứ hai để chuyển |

Lần này builder sửa xong hai lỗi mà lần chạy 1 để lại. `Clinically proven1` trước không bị gắn, giờ bị gắn. Hai câu rủi ro cách nhau bằng số chú thích trước ra 49 điểm, giờ ra đúng 29. Test từ 87 lên 94, đều xanh. Reviewer tự viết 60 câu để kiểm và cho [đạt](runs/2026-12-26b/02-review.md). Cái giá là tên hàng như `Magic8 set` bị gắn nhầm, trừ 5 điểm.

![Lần chạy 2](screenshots/5-ban-giao-va-skill.png)

## 5. Bước bị kẹt, và tôi sẽ sửa gì

- **Bước kẹt nhất: builder và reviewer.** Bài bị trả về 2 lần vì cùng một kiểu lỗi, ký tự lạ dính vào chữ. Lượt đầu builder chỉ sửa đúng ca được báo, nên lượt sau lại dính ca khác. **Đã sửa:** viết thành skill `hunt-error-class` và dùng ở lần chạy 2; [brief của builder](agents/builder.md) có thêm dòng, gặp lỗi thì tìm cả kiểu lỗi đó rồi mới sửa.
- **Chỗ duyệt lần 1 bị bỏ qua.** Factory đi tiếp khi tôi chưa xem mockup. Lần này không có gì đưa ra ngoài nên chưa gây hại. **Đã sửa:** [brief của chief-of-staff](agents/chief-of-staff.md) ghi rõ, chưa có câu duyệt của tôi thì không giao việc tiếp.
- **Chưa ai mở app trên trình duyệt trong lúc chạy.** Máy của agent không có trình duyệt, nên phần hình thức chỉ kiểm được trên trang giả lập. **Sẽ sửa:** cho reviewer một máy có trình duyệt.
- **Reviewer cùng hãng model với builder.** Hai bên có thể cùng bỏ sót một kiểu lỗi. **Sẽ sửa:** lần sau dùng model của hãng khác để kiểm.

App còn vài hạn chế đã biết, ví dụ số chú thích từ 3 chữ số vẫn lọt, và tên hàng như `Magic8 set` bị gắn nhầm. Danh sách đầy đủ ở [02-review.md](runs/2026-12-26b/02-review.md). App này là danh sách kiểm, không phải Meta duyệt.

## 6. Chạy lại factory này

1. Tải kho này về, mở Claude Code trong thư mục.
2. Gõ: `Dùng agent chief-of-staff. Yêu cầu: <việc của bạn, kèm kết quả muốn có>`.
3. Đọc đặc tả và mockup khi được hỏi. Chỉ duyệt khi bấm thử thấy đúng.

Chạy test của app: vào thư mục `app/`, gõ `node --test`.

## Nguồn

Cách chia công đoạn học từ khoá Build to Own Master. Kho này chỉ chứa phần tôi và các agent của tôi tự viết, không chép skill hay tài liệu của khoá. Khung 8 trường của hồ sơ và khung file bàn giao học từ 5 skill của tuần 9.
