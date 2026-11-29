# Bài 1 — Ghi luồng bằng Playwright Codegen

## Mục tiêu

Ghi lại luồng thao tác trên giao diện thành file Codegen. Luồng cần ghi: **đăng nhập → thêm sản phẩm → kiểm tra giỏ hàng → đăng xuất**.

## Thực hiện

1. Theo [README của repo](../../README.md), bật backend và giao diện. Từ thư mục gốc repo, cài Playwright nếu chưa cài:

   ```powershell
   npm install
   npx playwright install chromium
   ```

2. Khởi động Codegen và lưu kết quả trực tiếp vào file bài tập:

   ```powershell
   npx playwright codegen --target=playwright-test --output=exercises/01-codegen/codegen.spec.js http://localhost:5173/login
   ```

3. Trong cửa sổ trình duyệt được mở, thực hiện theo thứ tự:
   - Tại trang đăng nhập đã mở sẵn, dùng `test@eshop.com` và `Test1234!`.
   - Trở về trang sản phẩm và thêm một sản phẩm bất kỳ vào giỏ.
   - Mở giỏ; quan sát tên sản phẩm, số lượng và giá để chắc chắn sản phẩm đã được thêm.
   - Chọn **Thoát** để đăng xuất.
4. Đóng cửa sổ Codegen để kết thúc ghi. Kiểm tra file `codegen.spec.js` đã được tạo và có các thao tác theo đúng thứ tự: đăng nhập, thêm sản phẩm, mở giỏ hàng, đăng xuất. Bài này chỉ yêu cầu file thao tác được Codegen ghi lại; không cần thêm assertion, chỉnh sửa file hay chạy test.

## Kết quả mong đợi

File Codegen được tạo và thể hiện đủ luồng thao tác theo yêu cầu.

## Nộp

Nộp file `codegen.spec.js`.
