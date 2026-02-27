# Hướng dẫn Deploy VFDashboard lên Cloudflare Pages

Dự án VFDashboard được xây dựng dựa trên framework [Astro](https://astro.build/). Việc deploy ứng dụng này lên **Cloudflare Pages** là một lựa chọn tuyệt vời vì tốc độ cao, hoàn toàn miễn phí và thiết lập cực kỳ đơn giản.

## Yêu cầu chuẩn bị
1. Mã nguồn dự án đã được đẩy (push) lên GitHub (hoặc GitLab / Bitbucket).
2. Một tài khoản [Cloudflare](https://dash.cloudflare.com/sign-up).

---

## Các bước thiết lập Deploy

### Bước 1: Kết nối GitHub với Cloudflare
1. Đăng nhập vào [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Ở thanh menu bên trái, tìm và chọn **Workers & Pages**.
3. Nhấn vào nút xanh **Create application**.
4. Chuyển sang thẻ **Pages** và chọn nút **Connect to Git**.
5. Chọn GitHub API và cấp quyền cho Cloudflare truy cập vào tài khoản GitHub của bạn. Sau đó, chọn repository chứa dự án VFDashboard và nhấn **Begin setup**.

### Bước 2: Cấu hình thông số Build (Quan trọng)
Ở màn hình thiết lập *"Set up builds and deployments"*, Cloudflare thường sẽ tự động nhận diện framwwork. Tuy nhiên, bạn hãy kiểm tra lại và đảm bảo các thông số sau phải chính xác tuyệt đối:

- **Project name**: Tên dự án (điều này sẽ quyết định đường dẫn URL của bạn, ví dụ `vfdashboard`).
- **Production branch**: `main` (hoặc `master` tùy thuộc vào nhánh chính của bạn).
- **Framework preset**: Nhấp vào menu sổ xuống và bắt buộc chọn **Astro**.
- **Build command**: `npm run build`
- **Build output directory**: `dist`

### Bước 3: Cấu hình Biến môi trường (Environment Variables)
Nếu ứng dụng VFDashboard của bạn có sử dụng các biến bảo mật từ file `.env` (ví dụ: client credentials, tokens...), hãy thêm chúng vào bước này:
1. Cuộn xuống phần **Environment variables (advanced)**.
2. Thêm các biến môi trường cần thiết để Cloudflare có thể build dự án đúng cách.

### Bước 4: Triển khai (Deploy)
1. Chỉ cần nhấn nút **Save and Deploy** ở dưới cùng.
2. Cloudflare Pages sẽ bắt đầu quá trình triển khai: tải dependencies (`npm install`), thực thi lệnh build (`npm run build`) và phát hành các tập tin tĩnh trong thư mục `/dist`.
3. Quá trình này thường kéo dài từ 1 đến 2 phút.

🎉 **Hoàn thành!** Ngay khi hệ thống báo *Success*, bạn sẽ nhận được đường link có độ phản hồi siêu tốc độ dạng: 
👉 `https://[project-name].pages.dev` (Ví dụ: `https://vfdashboard.pages.dev`).

---

## Tính năng tự động cập nhật (CI/CD)
Cloudflare Pages tích hợp sẵn tính năng theo dõi Git. Giờ đây, mỗi khi bạn chạy lệnh `git push` một phiên bản cập nhật code mới lên nhánh `main`, Server Cloudflare sẽ **tự động** build lại toàn bộ suorce code mới và cập nhật lên domain của bạn mà không cần bất kỳ thao tác thủ công nào nữa!
