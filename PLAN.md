# ClauseGuard — Kế Hoạch Ra Mắt, Xây Dựng Niềm Tin & Kiểm Chứng Doanh Thu (30 Ngày)

> **Mục tiêu:** Kiểm chứng xem người lạ có thực sự sẵn sàng trả tiền thật ($9 / $19) cho ClauseGuard trong 30 ngày với **0 đồng chi phí quảng cáo**, dựa trên dữ liệu thực tế thay vì cảm tính.

---

## 1. Định Vị & Lợi Thế Cạnh Tranh Cốt Lõi

- **Khách hàng mục tiêu số 1:** Freelancer / Independent Contractor (Designer, Developer, Copywriter, Video Editor, Marketing Consultant, UGC Creator) làm việc với khách hàng quốc tế, **sắp ký hợp đồng trong 24–48 giờ tới**, không rành tự viết prompt AI và không muốn trả $300–$800 thuê luật sư.
- **4 điểm mạnh thật để cạnh tranh với ChatGPT / Agreedly / ContractCrab / Genie AI:**
  1. **Chuyên sâu 100% góc nhìn Freelancer (24 điểm bẫy):** Bắt cả **điều khoản bị thiếu** (thiếu kill fee, thiếu phạt trả chậm, thiếu giới hạn chỉnh sửa) — thứ AI phổ thông dễ bỏ sót.
  2. **Zero-Retention + Xóa PII ngay tại trình duyệt:** Tự ẩn email, SĐT, SSN/EIN, IBAN/số tài khoản ngân hàng trước khi dữ liệu rời máy; không lưu file lên ổ đĩa/database (giải quyết nỗi lo vi phạm NDA).
  3. **Đối chiếu trích dẫn nguyên văn (chống AI bịa) + Dùng được ngay:** Có câu sửa hợp đồng (redline), mẫu email thương lượng mềm mỏng, nút gộp 1 email tổng hợp và bản in PDF.
  4. **Trả theo lượt ($9 / $19 dùng 3 lượt không hết hạn):** Không cần đăng ký tài khoản, không thuê bao hàng tháng như ContractCrab ($30–$75/tháng) hay Genie AI ($59–$75/tháng).
- **Rủi ro lớn nhất cần theo sát:**
  - *Agreedly* cho xem phần lớn phân tích miễn phí trên màn hình trước khi tính phí tải báo cáo (~$9.90).
  - *ChatGPT / Claude* miễn phí hoặc người dùng đã có sẵn gói $20/tháng.
  - **Không chạy Google Ads ở mức giá $9** (CPC nhóm hợp đồng/legal tech thường $10–$50+/click → chắc chắn lỗ CAC).

---

## 2. Số Liệu Kinh Tế Đơn Vị & Mốc Kiểm Chứng (Unit Economics)

- **Chi phí AI / 1 lượt quét (Gemini 3.1 Flash-Lite):** `~$0.006 – $0.01 / lượt` (tối đa `~$0.022` cho hợp đồng 250.000 ký tự).
- **Phí Polar.sh (gói Starter $0/tháng: 5% + $0.50, thẻ quốc tế +~1.5%):**
  - Đơn **$9** → thực nhận **`~$7.91 – $8.05`**.
  - Gói 3 lượt **$19** → thực nhận **`~$17.26 – $17.55`**.
- **Chi phí nuôi lượt quét miễn phí:** Ở mức chuyển đổi 3% (33 lượt free = 1 đơn), tiền AI cho 33 lượt free chỉ khoảng **`$0.26`**.
- **Biên lợi nhuận gộp trước marketing:** **~85%** (`~$7.65 – $7.80` / đơn $9).

### Mốc đo lường thật sau 300–500 lượt truy cập đúng tệp
| Kịch bản | Số người lạ trả tiền | Tỷ lệ chuyển đổi | Hành động |
| :--- | :---: | :---: | :--- |
| **Đạt kiểm chứng** | ≥ 5 đơn thật | ≥ 2% – 4% | Tập trung viết thêm SEO, nhân rộng hợp tác creator |
| **Tín hiệu yếu** | 1 – 4 đơn thật | 0.5% – 1.5% | Thử giảm giá $5–$7 hoặc mở rộng phần preview miễn phí |
| **Chưa đạt** | 0 đơn thật | 0% | Phỏng vấn 10 người đã quét free để tìm lý do thoát ở paywall; xoay ngách hẹp hơn (chuyên Designer / Creator / Agency) |

---

## 3. Checklist Setup Kỹ Thuật & Pháp Lý (Ngày 1–2)

### A. Danh tính thật & độ tin cậy (Bắt buộc trước khi nộp duyệt Polar.sh)
- [ ] Mua/trỏ tên miền chính thức (`clauseguard.com` hoặc tên miền thật của bạn).
- [ ] Tạo email hỗ trợ theo tên miền (ví dụ `support@yourdomain.com`, dùng Cloudflare Email Routing miễn phí chuyển về Gmail cá nhân).
- [ ] Điền thông tin thật vào biến môi trường (thay thế toàn bộ chữ mẫu):
  - `VITE_SITE_URL`
  - `VITE_SUPPORT_EMAIL`
  - `VITE_OPERATOR_LEGAL_NAME` (Họ tên pháp lý thật)
  - `VITE_OPERATOR_COUNTRY` (`Vietnam`)
  - `FRONTEND_ORIGIN` & `APP_URL`
- [ ] Gắn thêm thông tin tác giả thật (tên, LinkedIn / X) vào trang web hoặc phần giới thiệu để tăng độ tin cậy.

### B. Kết nối API, Thanh toán & Chống spam
- [ ] **`GEMINI_API_KEY`**: Tạo key trả phí (Paid Tier, bắt đầu bằng `AIza...`) có bật billing để được cam kết *zero training* và không dính giới hạn free.
- [ ] **`REPORT_SECRET_KEY`**: Sinh chuỗi bí mật 64 ký tự hex bằng lệnh:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- [ ] **Polar.sh (Merchant of Record):**
  - [ ] Tạo 2 sản phẩm: `Single Full Report ($9)` và `3-Scan Credit Pack ($19, bật License Key Benefit giới hạn 3 activations)`.
  - [ ] Điền `POLAR_ACCESS_TOKEN`, `POLAR_PRODUCT_ID_SINGLE`, `POLAR_PRODUCT_ID_PACK3`.
  - [ ] Cấu hình Webhook trỏ về `https://<domain>/api/webhooks/polar` và điền `POLAR_WEBHOOK_SECRET`.
- [ ] **Cloudflare Turnstile (Chống bot lớp biên):**
  - [ ] Tạo site key & secret key miễn phí tại Cloudflare Dashboard.
  - [ ] Điền `VITE_TURNSTILE_SITE_KEY` và `TURNSTILE_SECRET_KEY`.
  - [ ] Đặt `SCAN_RATE_LIMIT_PER_HOUR="10"` ở production.
- [ ] **Deploy & Chống replay:**
  - [ ] Deploy container (`Dockerfile` sẵn có) lên Google Cloud Run (hoặc nền tảng tương đương), cấu hình `GCP_PROJECT_ID` nếu dùng Firestore chống replay receipt.
  - [ ] Tự chạy kiểm thử end-to-end 1 lần trên production: Quét PDF thật → Xác thực chống bot → Kiểm tra kết quả → Thanh toán thử bằng Polar Sandbox/Live → Mở khóa thành công → In PDF.

---

## 4. Kế Hoạch 30 Ngày Xây Dựng Niềm Tin & Cộng Đồng

### Tuần 1: Xây dựng "Bằng Chứng Tin Cậy" (Ngày 1–7)
- [ ] **Quay video 45 giây chứng minh bảo mật thật:**
  - Mở DevTools → tab Network → dán hợp đồng mẫu có email & số tài khoản giả → bật nút PII Redaction → bấm quét và chỉ thẳng vào payload đã bị thay bằng `[REDACTED_EMAIL]`, `[REDACTED_IBAN]`.
  - Đăng video lên X/LinkedIn và nhúng/gắn link ở trang Privacy hoặc trang chủ.
- [ ] **Lấy 5–10 lời nhận xét thật (không bịa):**
  - Tạo 10 mã miễn phí (hoặc gói 3 lượt miễn phí) gửi cho 10 freelancer thật trên Reddit, Discord, Facebook, X.
  - Điều kiện duy nhất: họ quét 1 hợp đồng thật của họ và phản hồi thật 2 câu (*app phát hiện ra bẫy gì, có điểm nào chưa tốt*).
  - Xin phép đăng 3–5 nhận xét thật (kèm tên + nghề nghiệp, ví dụ *"Alex M. — Freelance UX Designer"*) lên trang chủ.
- [ ] **Kích hoạt phễu SEO miễn phí:**
  - Xác minh tên miền trên **Google Search Console** và **Bing Webmaster Tools**.
  - Nộp `https://<domain>/sitemap.xml` (đã gồm sẵn 24 trang Clause Guides + các trang chính).

### Tuần 2 & Tuần 3: Kéo Traffic Đúng Tệp Không Spam (Ngày 8–21)
- [ ] **Thói quen hàng ngày (30 phút/ngày) — Giúp người thật trên cộng đồng:**
  - Theo dõi các từ khóa `contract`, `net 60`, `work for hire`, `non-compete`, `kill fee`, `scope creep`, `liability` trên:
    - Reddit: `r/freelance`, `r/Upwork`, `r/graphic_design`, `r/webdev`, `r/copywriting`, `r/freelanceWriters`.
    - Các nhóm Facebook / Discord dành cho freelancer thiết kế, dev, sáng tạo nội dung.
  - Trả lời **2–3 câu hỏi thật/ngày**: giải thích rõ rủi ro + dán sẵn 1 đoạn sửa điều khoản & email trả lời khách ngay trong comment.
  - **Quy tắc chống bị ban:** 80% comment đầu **KHÔNG chèn link**; chỉ gửi link bài viết `/clauses/<slug>` khi người hỏi cần mẫu chi tiết hơn hoặc khi luật nhóm cho phép.
- [ ] **Đăng 6 bài "Mổ xẻ bẫy hợp đồng thật" (Teardowns) trên X / LinkedIn / Threads:**
  - Bài 1: *1 câu chữ khiến freelancer mất toàn bộ thư viện code/Figma làm từ trước tới giờ (Background IP grab).*
  - Bài 2: *Bẫy "Net-60 + Pay-when-paid": Làm xong tháng 1, tháng 5 vẫn chưa thấy tiền.*
  - Bài 3: *Bồi thường không giới hạn (Uncapped Liability): Dự án $3.000 nhưng rủi ro đền $300.000.*
  - Bài 4: *"Unlimited revisions" & "Client's sole satisfaction" — cách từ chối lịch sự không mất khách.*
  - Bài 5: *Tại sao không nên dán nguyên hợp đồng có NDA vào chatbot miễn phí (kèm clip 45s ẩn PII).*
  - Bài 6: *Tổng hợp Checklist 24 bẫy hợp đồng freelancer (bản 1 trang miễn phí).*
- [ ] **Ra mắt nhẹ (Launch directories miễn phí):**
  - Đăng lên Product Hunt, Hacker News (`Show HN`), IndieHackers, r/SideProject (nhấn mạnh góc độ kỹ thuật: Zero-Retention, local browser PII redaction, fuzzy quote hallucination filter).

### Tuần 4: Đòn Bẩy Micro-Creator & Đánh Giá Số Liệu (Ngày 22–30)
- [ ] **Lập danh sách 25 Micro-Creator dạy nghề Freelance (5k – 50k follow):**
  - Tìm trên YouTube, TikTok, Newsletter (Substack/Beehiiv) các chủ đề: *freelance design, freelance dev, video editing business, UGC creator contracts*.
- [ ] **Gửi tin nhắn cá nhân hóa cho từng người (không gửi đại trà):**
  - Tặng họ mã dùng thử miễn phí + đề xuất chia **30–40% hoa hồng affiliate** hoặc tặng mã giảm giá riêng cho cộng đồng của họ khi họ làm bài/video về chủ đề hợp đồng.
- [ ] **Tổng kết bảng số liệu ngày thứ 30:**
  - Tổng lượt truy cập (nguồn nào hiệu quả nhất: SEO / Reddit / X / Creator).
  - Số lượt bấm quét thật (đã vượt qua human check).
  - Số người mở cửa sổ thanh toán Polar → số người hoàn tất trả tiền ($9 vs $19).
  - Top 3 phàn nàn / góp ý từ người dùng thật.

---

## 5. Bộ Mẫu Tin Nhắn Thực Chiến (Copy & Dùng Ngay)

### Mẫu 1: Mời Freelancer Quét Thử Để Lấy Nhận Xét Thật (Tuần 1)
> Hey [Name], I saw your post about dealing with [client contract / scope creep / payment terms].
> I built a small zero-retention tool that scans freelance contracts for 24 common traps (like Net-60, background IP grabs, uncapped liability) and auto-redacts emails/phone/bank info locally in your browser before scanning.
> No pitch—I'd love to give you a free 3-scan license key so you can test it on a real contract and tell me honestly what's missing or broken. Want me to send a code?

### Mẫu 2: Trả Lời Hữu Ích Trên Reddit / Cộng Đồng (Không Spam)
> That clause is a classic **[background IP / uncapped liability / pay-when-paid]** trap. In plain English, it means **[1-sentence financial risk]**.
>
> Most reasonable clients will accept a simple mutual fix without pushing back. Here's wording you can paste back to them:
> > *"[Dán đoạn Safe Redline từ trang /clauses tương ứng]"*
>
> And a polite email reply that usually works:
> > *"[Dán đoạn email mềm mỏng từ trang /clauses tương ứng]"*
>
> *(Chỉ khi họ hỏi thêm mới đưa link tới bài hướng dẫn chi tiết trên site.)*

### Mẫu 3: Nhắn Hợp Tác Với Micro-Creator Mảng Freelance (Tuần 4)
> Hi [Name], loved your recent video/post on [specific topic about clients/contracts].
> I'm an indie dev who built ClauseGuard—a pay-per-scan ($9, no subscription) commercial risk scanner built specifically for freelancers. It scrubs sensitive client PII locally in the browser and outputs ready-to-send negotiation emails.
> If you ever cover freelance contract red flags again, I'd love to set up a free scan code for your audience (plus a 35% affiliate cut on any paid unlocks). Happy to send you a free key to test first—zero pressure!

---

## 6. Nguyên Tắc Quyết Định Sau 30 Ngày (Không Cố Đấm Ăn Xôi)

1. **Nếu có ≥ 5 đơn hàng từ người lạ:** Tiếp tục đầu tư vào kênh mang lại đơn (viết thêm 30–50 trang SEO theo ngách cụ thể như *UGC creator contract*, *webflow developer MSA*, *fractional CMO agreement*; thêm tính năng người mua yêu cầu nhiều nhất như xuất `.DOCX` có Track Changes).
2. **Nếu nhiều người quét miễn phí (>200 lượt) nhưng 0 người trả $9:**
   - A/B test mức giá **$5** cho Single Unlock và **$12** cho 3-Scan Pack.
   - Mở hiển thị thêm tiêu đề cụ thể của các lỗi bị khóa để người dùng thấy rõ giá trị trước khi rút thẻ.
3. **Nếu dưới 100 lượt truy cập sau 30 ngày:** Vấn đề nằm ở phân phối/kênh tiếp cận, chưa phải ở code — **tuyệt đối không code thêm tính năng mới** cho tới khi kéo được đủ 300 lượt thử thật.
