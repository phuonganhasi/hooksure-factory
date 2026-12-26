# Bảng tool cho plugin HookSure (bản nháp, chưa duyệt, chưa dựng)

Soạn theo cách dạy ở buổi 8 và skill `master-build-plugin`: chốt bảng tool trước, duyệt xong mới viết code. Factory dừng ở đây vì phần ghi dữ liệu và đưa máy chủ lên mạng là việc tôi phải duyệt.

**Việc của khách mà plugin phục vụ:** trước khi đăng, freelancer nhờ AI của họ chấm bài quảng cáo rồi gửi cho chủ shop duyệt.

| Tool | Đọc hay ghi | Chạm tới dữ liệu nào | Trả về | Đảo được không |
|---|---|---|---|---|
| `score_ad` | Đọc | Đoạn chữ người dùng đưa vào, không lưu | Điểm, câu dễ gặp rủi ro, lý do | Không cần, không đổi gì |
| `create_review_draft` | Ghi | Một bản nháp chờ duyệt của chính người đang đăng nhập | Link duyệt dạng nháp | Có, xoá nháp là hết |

**Không bao giờ cho AI làm:** tự đăng quảng cáo, tự tiêu ngân sách, tự gửi link cho chủ shop, sửa câu trả lời của chủ shop.

**Lấy từ đâu:** `score_ad` gọi lại đúng hàm chấm trong `app/score.js`, không viết công thức thứ hai.

**Còn phải làm trước khi dựng**
- [ ] Tôi duyệt bảng này.
- [ ] Chọn cách đăng nhập. Bản không đăng nhập chỉ được chạm dữ liệu thử.
