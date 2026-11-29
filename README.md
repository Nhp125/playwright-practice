# Bài tập Playwright

Bộ bài tập này chứa cả ứng dụng EShop và package Playwright. Sau khi clone `playwright-practice`, có thể cài dependencies và chạy ứng dụng ngay từ repo này. Làm lần lượt hai bài; nộp các file bài tập, không nộp dependencies.

## Cấu trúc

```text
playwright-practice/
├── README.md
├── package.json
├── playwright.config.js
├── eshop-sut/
│   ├── backend/
│   ├── frontend-admin/
│   ├── frontend-mobile/
│   └── frontend-web/
└── exercises/
    ├── 01-codegen/
    │   └── README.md
    └── 02-cart-assertions/
        └── cart-exercise.spec.js
```

## Chuẩn bị môi trường

Yêu cầu: Node.js 20.19+ hoặc 22.12+ và npm. Mở ba terminal tại thư mục gốc repo `playwright-practice`.

1. Cài dependencies và khởi động backend:

   ```powershell
   cd eshop-sut/backend
   npm ci
   node server.js
   ```

2. Mở terminal mới, cài dependencies và khởi động giao diện:

   ```powershell
   cd eshop-sut/frontend-web
   npm ci
   npm run dev -- --port 5173 --strictPort
   ```

3. Mở terminal thứ ba để cài dependencies và Chromium của Playwright (thực hiện một lần sau khi clone):

   ```powershell
   npm install
   npx playwright install chromium
   ```

   Giữ hai server đang chạy. Giao diện: <http://localhost:5173>; backend: <http://localhost:3000>. Các lệnh `npm ci`/`npm install` chỉ cần chạy lại sau khi lockfile hoặc dependencies thay đổi.

Tài khoản demo: `test@eshop.com` / `Test1234!`. Dữ liệu này được seed bởi ứng dụng, không dùng tài khoản cá nhân. Lưu ý: backend khởi tạo lại database khi khởi động.

## Bài 1 — Ghi luồng bằng Codegen

Mục tiêu: dùng Playwright Codegen để tạo file chứa luồng thao tác người dùng, không tự viết thao tác trước khi ghi.

1. Đọc [hướng dẫn Bài 1](exercises/01-codegen/README.md).
2. Chạy Codegen, thực hiện đăng nhập → thêm một sản phẩm vào giỏ → mở và kiểm tra giỏ hàng → đăng xuất.
3. Lưu file thao tác thành `exercises/01-codegen/codegen.spec.js`. Bài này chỉ yêu cầu ghi và lưu luồng bằng Codegen; không cần bổ sung assertion hoặc chạy lại file bằng Playwright Test.

**Nộp Bài 1:** chỉ nộp file `codegen.spec.js`.

## Bài 2 — Hoàn thiện assertion giỏ hàng

Mục tiêu của bài này là viết các kiểm tra để xác nhận ứng dụng hiển thị đúng sản phẩm và giá trong giỏ. Mở `exercises/02-cart-assertions/cart-exercise.spec.js`. Các thao tác giao diện đã được viết sẵn; phần cần làm là bổ sung assertion tại đúng **4 TODO**.

### Cách đọc file starter

- Mảng `products` ở đầu file là test data: tên và giá kỳ vọng của hai sản phẩm.
- Hàm `addProductFromHome` tìm card sản phẩm theo tên rồi bấm nút thêm hàng. TODO 1 nằm trong hàm này.
- Trong bài test, `page.goto('/')` mở trang chủ; hai lời gọi `addProductFromHome` thêm hai sản phẩm; sau đó test mở trang giỏ hàng.
- `rows` là locator đại diện các dòng trong bảng giỏ. Vòng lặp `for ... of` kiểm tra lần lượt từng sản phẩm.
- Helper `expectAmount(locator, expected)` đã lo phần bỏ dấu chấm và ký hiệu tiền. Hãy truyền vào locator của ô tiền và giá kỳ vọng phù hợp.

### Hoàn thành từng TODO

1. **TODO 1 — Xác định đúng card:** `productCard` đã được lọc theo tiêu đề sản phẩm. Bổ sung kiểm tra để chắc chắn locator khớp đúng một card trước khi click. Nếu khớp 0 card thì có thể tên/locator sai; nếu nhiều hơn 1 thì phạm vi locator chưa đủ cụ thể.
2. **TODO 2 — Kiểm tra số dòng:** sau khi hai sản phẩm được thêm, xác nhận `rows` có đúng hai dòng. Dùng assertion của Playwright để nó tự đợi giao diện cập nhật.
3. **TODO 3 — Kiểm tra từng dòng:** trong vòng lặp, `row` đã được lọc theo tên sản phẩm hiện tại. Kiểm tra có đúng một dòng khớp. Mở `eshop-sut/frontend-web/src/pages/Cart.jsx` hoặc xem tiêu đề bảng trên trang để biết thứ tự cột: sản phẩm, giá, số lượng, thành tiền, thao tác. Chỉ số ô bắt đầu từ `0`. Xác nhận tên, quantity `1`, đơn giá và thành tiền; với giá trị tiền hãy dùng helper có sẵn.
4. **TODO 4 — Kiểm tra tổng:** tính expected bằng cách cộng các giá trong `products` (không đọc số đang hiển thị làm expected). Sau đó định vị phần tổng giỏ và so sánh bằng helper tiền.

Không cần viết lại thao tác đã có sẵn. Không sửa ứng dụng, dữ liệu seed hoặc giá expected để làm test qua. Tránh `waitForTimeout`, gọi API để tạo giỏ, hoặc chọn card/dòng theo vị trí cố định.

### Chạy bài và xem report

Trước khi chạy, hoàn thành phần [Chuẩn bị môi trường](#chuẩn-bị-môi-trường) và giữ backend/frontend đang hoạt động. Mở terminal tại thư mục gốc repo `playwright-practice`, chạy:

```powershell
npm run test:cart
```

Khi test chạy xong, Playwright tạo HTML report. Mở report bằng:

```powershell
npx playwright show-report
```

Report mở trong trình duyệt. Chụp ảnh màn hình thể hiện kết quả bài test để nộp cùng file code.

**Nộp Bài 2:** file `cart-exercise.spec.js` đã hoàn thiện và một ảnh chụp màn hình HTML report (PNG hoặc JPG).

