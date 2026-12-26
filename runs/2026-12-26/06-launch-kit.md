# Bộ ra mắt: HookSure bản gọn

Người làm: growth. Ngày: 26/12/2026. Chuyển cho: tôi, để duyệt lần 2. Tất cả là nháp, chưa đăng và chưa gửi ai.

## 1. Vòng lặp trong app
| Mắt | Nằm ở đâu | Chỗ yếu |
|---|---|---|
| Người gửi | Màn chấm điểm, khối "Send it to your client", nút "Copy review link" | Freelancer phải tự dán link vào tin nhắn |
| Thứ người nhận thấy | Màn "Review this ad": tên HookSure, bài, điểm, câu rủi ro, hai nút trả lời | Freelancer có thể ngại cho khách thấy điểm thấp |
| Lời mời | Nút "Score your own ad", ở màn hiện ra sau khi chủ shop trả lời | Chủ shop chưa bấm trả lời thì không thấy lời mời |
| Chỗ dùng thử | Nút đó mở ô chấm trống, không cần tài khoản | Chủ shop không tự viết quảng cáo thì vòng dừng ở đây |

Đủ 4 mắt trong code. **Cả 4 mắt đều chưa kiểm với người thật.** Đáng lo nhất là mắt 1 và mắt 3.

## 2. Bài ra mắt
> **Do you write skincare ads for clients?**
>
> I made a small tool called HookSure. Paste your ad text and you get a score out of 100, the lines that use risky phrases, and a suggested fix for each one.
>
> Then copy a review link and send it to your client. They can approve the ad or ask for changes without an account, and send you a reply link.
>
> It checks English text against a fixed list of phrases, so it can miss things. It is not a Meta approval and it does not predict sales. Anyone with the review link can read the ad, so please don't use it for confidential work.
>
> Try it on one ad: [link]
>
> If a client answers you through it, tell me how it went. I'd also like to know what it got wrong.

## 3. Tin nhắn freelancer gửi chủ shop
> Hi [name], the new ad for [product] is ready for you. You can read it here: [review link]
>
> You'll see the text, a checklist score and any lines worth a second look. Please choose Approve or Ask for changes, then press Copy reply link and send that link back to me. I won't see your answer until you send it. You don't need an account.

## 4. Con số đo trong 48 giờ đầu
**Số link trả lời mà chủ shop thật đã gửi lại cho freelancer.** Có một link trả lời nghĩa là freelancer đã gửi và chủ shop đã bấm, tức là mắt 1 và 2 chạy được.

- **Cách đếm:** app không thu thập gì nên phải đếm tay. Tính 48 giờ từ lúc bài lên. Ai bình luận hoặc nhắn là có thử thì hỏi: "How many reply links did your clients send back?" Ghi vào bảng: người thử, số link nhận lại, khách nói gì.
- **Không xin link trả lời,** vì trong link có nguyên bài quảng cáo của khách.
- **Giới hạn:** số này do người dùng tự kể và sẽ thiếu người im lặng. Nó không cho biết chủ shop có bấm "Score your own ad" hay không, nên phải hỏi thêm câu đó.
- Nếu là 0, hỏi người đã thử xem họ dừng ở bước nào trước khi sửa app.

## 5. Chờ người duyệt
1. **Xem app bằng mắt** theo danh sách cuối `05-review-3.md`. Chưa ai xem trên trình duyệt thật. Chỗ duyệt 1 (mockup) cũng đã bị bỏ qua.
2. **Quyết có đưa app lên mạng không, ở địa chỉ nào.** Chưa có địa chỉ thì link duyệt không mở được trên máy chủ shop, nên chưa đăng bài được. Đừng dùng tạm hooksure.com cho [link], vì đó là bản khác.
3. **Quyết lỗi số chú thích:** "Clinically proven1" hiện không bị gắn. Nên sửa trước khi đăng, vì chữ chép từ trang web dễ có dạng này.
4. **Duyệt câu chữ** ở mục 2 và 3, chọn nơi đăng, rồi tự bấm đăng.
