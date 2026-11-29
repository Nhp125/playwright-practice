import { test, expect } from '@playwright/test';

const products = [
  { name: 'Tai nghe AirPods Pro 2', price: 6_000_000 },
  { name: 'Bàn phím cơ Keychron Q1', price: 4_000_000 },
];

function digitsOnly(value) {
  return value.replace(/\D/g, '');
}

// Helper có sẵn để so sánh số tiền dù giao diện có dấu phân cách hoặc ký hiệu ₫.
async function expectAmount(locator, expected) {
  await expect
    .poll(async () => digitsOnly((await locator.innerText()).trim()))
    .toBe(String(expected));
}

async function addProductFromHome(page, productName) {
  const productCard = page
    .locator('main .grid > div')
    .filter({ has: page.getByRole('heading', { name: productName, exact: true }) });

  // TODO 1 — Mục tiêu: xác nhận tên sản phẩm đã khoanh đúng một card trước khi bấm.
  // Gợi ý: kiểm tra số phần tử của locator sẽ giúp phát hiện locator quá rộng/hẹp.
  // Kết quả mong đợi: mỗi tên sản phẩm trong test khớp duy nhất một card.

  await productCard.getByRole('button', { name: 'Thêm vào giỏ' }).click();
}

test('thêm hai sản phẩm và xác minh nội dung giỏ hàng', async ({ page }) => {
  await page.goto('/');

  await addProductFromHome(page, products[0].name);
  await addProductFromHome(page, products[1].name);

  await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  const rows = page.locator('tbody tr');

  // TODO 2 — Mục tiêu: kiểm tra giỏ chỉ có các dòng ứng với hai sản phẩm đã thêm.
  // Gợi ý: locator rows đại diện các dòng dữ liệu trong thân bảng; assertion có thể tự chờ.
  // Kết quả mong đợi: giỏ có đúng hai dòng.

  for (const product of products) {
    const row = rows.filter({ hasText: product.name });

    // TODO 3 — Mục tiêu: xác minh dòng của từng sản phẩm là duy nhất và dữ liệu dòng đúng.
    // Gợi ý: so khớp phạm vi row trước, rồi kiểm tra tên, quantity và hai ô tiền trong dòng.
    // Quan sát tiêu đề bảng để suy ra vị trí các ô; chỉ số ô bắt đầu từ 0.
    // Kết quả mong đợi: mỗi sản phẩm có đúng một dòng, quantity là 1,
    // đơn giá và thành tiền đều khớp price tương ứng trong test data.
  }

  // TODO 4 — Mục tiêu: đối chiếu tổng giỏ với giá trị expected độc lập.
  // Gợi ý: tính expected từ dữ liệu products trước, sau đó định vị phần tổng trên trang.
  // Kết quả mong đợi: tổng hiển thị bằng tổng giá của hai sản phẩm; không đọc tổng UI làm expected.
});
