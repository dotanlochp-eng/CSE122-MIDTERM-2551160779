# CSE122 — Bài kiểm tra giữa kỳ EX01: TechStore

**Thời gian làm bài: 60 phút.** Xây dựng website một trang bằng HTML, CSS và JavaScript; có thể dùng Bootstrap 5.0.2 đã cung cấp. Mở mockup.png để xem giao diện kết quả. Không cần tải, vẽ hoặc cắt ảnh; không yêu cầu backend, database, đăng nhập hay thanh toán thật.

## Dữ liệu và tài nguyên

| File ảnh | Nội dung | Mô tả | Đơn giá |
|---|---|---|---:|
| item-01.jpg | Laptop Pro 14 | Hiệu năng mạnh mẽ, thiết kế mỏng nhẹ. | 16.990.000 đ |
| item-02.jpg | Smartphone Pro | Camera 48 MP, màn hình sắc nét. | 21.990.000 đ |
| item-03.jpg | Tai nghe Wireless | Âm thanh chất lượng, chống ồn tốt. | 2.990.000 đ |

- assets/images/logo.png: logo 400 × 120 px.
- assets/images/banner.jpg: ảnh banner 1440 × 480 px.
- assets/images/item-01.jpg đến item-03.jpg: ảnh 600 × 400 px.
- assets/vendor/bootstrap/: Bootstrap 5.0.2 local, không cần CDN.
- Màu chủ đạo tham khảo: #0757d8, màu nền tối: #092345. Không bắt buộc giống từng pixel.
- Tiêu đề banner: **Công nghệ trong tầm tay**. Mô tả: Thiết bị hiện đại cho học tập, công việc và giải trí.

## Câu 1 — HTML (3 điểm)
Tạo header (logo, menu Trang chủ / Sản phẩm / Liên hệ, số lượng giỏ), hero (ảnh, tiêu đề, mô tả, nút tới danh mục), 3 cards theo dữ liệu, bảng giỏ hàng, form gồm Họ và tên / Email / Số điện thoại / nút Đặt hàng, footer có CSE122 – Đại học Thủy Lợi. Dùng đúng thẻ HTML, ảnh có alt, label liên kết input; nút điều hướng cuộn tới section tương ứng.

## Câu 2 — CSS (3 điểm)
Tạo giao diện theo mockup.png: màu sắc chủ đề, header/banner/footer, card có khoảng cách, border/radius, nút có hover, giá nổi bật. Desktop 3 cards trên một hàng, giỏ và form hai cột; màn hình hẹp hiển thị một cột, bảng không làm tràn toàn trang. Dùng CSS tự viết hoặc Bootstrap có sẵn; giao diện phải đọc được và không chồng lấn.

## Câu 3 — JavaScript (3 điểm)
- Giỏ khởi tạo rỗng. Click “Thêm vào giỏ” thêm sản phẩm; thêm trùng thì tăng số lượng.
- Nút + / − thay đổi số lượng (ít nhất 1); nút Xóa loại bỏ một dòng; Xóa giỏ hàng xóa toàn bộ.
- Thành tiền = đơn giá × số lượng, tổng tiền = tổng thành tiền; số lượng trên header bằng tổng số lượng trong giỏ. Số lượng là số nguyên dương.
- Form: kiểm tra tên không rỗng, email hợp lệ, số điện thoại 10 chữ số và giỏ không rỗng; nếu hợp lệ hiển thị thông báo thành công (không gửi dữ liệu ra ngoài). Không cần lưu qua lần tải lại trang.

**Kiểm tra mẫu:** Thêm sản phẩm thứ nhất 1 lần, sản phẩm thứ hai 2 lần: giỏ có 2 dòng, số lượng 3, tổng tiền 60.970.000 đ (đúng như ảnh kết quả). Xóa giỏ: 0 sản phẩm, 0 đ. Ảnh kết quả minh họa giỏ đã có dữ liệu, không phải trạng thái ban đầu.

## Nộp bài và Git (1 điểm)
Giải nén vào thư mục riêng, mở bằng VS Code, chạy index.html với Live Server hoặc trình duyệt. Tạo repository GitHub mới tên CSE122-MIDTERM-MSV (repository rỗng), thay URL và thông tin thực tế trong các lệnh sau.

    git init -b main
    git add .
    git commit -m "Initial starter"
    git remote add origin https://github.com/USERNAME/CSE122-MIDTERM-MSV.git
    git push -u origin main
    # Sau khi hoàn thành bài:
    git add .
    git commit -m "Complete midterm EX01"
    git push
    git rev-parse HEAD

Bật GitHub Pages từ branch main, thư mục root nếu giảng viên yêu cầu; nộp link repo, link trang (nếu có) và commit SHA cuối trước thời điểm kết thúc quy định. Giảng viên chấm theo phiên bản đã nộp trước hạn. Chuẩn bị giải thích hoặc sửa nhỏ tại chỗ khi được yêu cầu.
