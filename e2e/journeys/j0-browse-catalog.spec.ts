// J0: a Guest browses a Category, opens a Product page and picks a colour and a size.
// Checks: only `ACTIVE` Products show (BR-CAT-07); the price shown is the Backend's effective price (BR-PRC-03);
// out-of-stock Variants (BR-CAT-08) wait for the "PDP availability UX" decision.

import { AdminApi, publicProduct } from '../support/admin-api.ts';
import { expect, test } from '../support/test.ts';

const vnd = (amount: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

test('J0: Guest sees only active Products and the Backend price for the chosen colour and size', async ({ page, request }) => {
  const admin = await AdminApi.login(request);
  const category = await admin.category('Giày chạy');
  const [size40, size41] = await Promise.all([admin.size('40', 1), admin.size('41', 2)]);
  const [black, white] = await Promise.all([admin.color('Black', '#111111'), admin.color('White', '#f5f5f5')]);

  // Active Product: three Variants, one of them on sale.
  const active = await admin.product('Active', category.id);
  await admin.variant(active.id, { sizeId: size40.id, colorId: black.id, price: 1_500_000 });
  await admin.variant(active.id, { sizeId: size41.id, colorId: black.id, price: 1_500_000 });
  const onSale = await admin.variant(active.id, { sizeId: size40.id, colorId: white.id, price: 1_700_000 });
  await admin.salePrice(active.id, [onSale.id], 1_200_000);
  await admin.activate(active.id);

  // A draft and an archived Product in the same Category must stay hidden.
  const draft = await admin.product('Draft', category.id);
  await admin.variant(draft.id, { sizeId: size40.id, colorId: black.id, price: 900_000 });
  const archived = await admin.product('Archived', category.id);
  await admin.variant(archived.id, { sizeId: size40.id, colorId: black.id, price: 900_000 });
  await admin.activate(archived.id);
  await admin.archive(archived.id);

  // What the Backend publishes.
  expect((await publicProduct(request, draft.slug)).status).toBe(404);
  expect((await publicProduct(request, archived.slug)).status).toBe(404);
  const published = await publicProduct(request, active.slug);
  expect(published.status).toBe(200);
  const effective = published.body!.variants.find((v) => v.id === onSale.id)!.effectivePrice;
  expect(effective).toBe(1_200_000);

  // Category page: the active Product only.
  await page.goto(`/vi/categories/${category.slug}`);
  await expect(page.getByText(active.name).first()).toBeVisible();
  await expect(page.getByText(draft.name)).toHaveCount(0);
  await expect(page.getByText(archived.name)).toHaveCount(0);

  // Product page: pick white, size 40; the price is the Backend's effective price.
  await page.getByRole('link', { name: new RegExp(active.name) }).first().click();
  await expect(page).toHaveURL(new RegExp(`/vi/products/${active.slug}$`));
  await expect(page.getByRole('heading', { level: 1, name: active.name })).toBeVisible();
  await page.getByRole('button', { name: white.name, exact: true }).click();
  await page.getByRole('button', { name: '40', exact: true }).click();
  await expect(page.getByRole('button', { name: white.name, exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText(vnd(effective), { exact: true }).first()).toBeVisible();

  // A hidden Product has no page.
  await page.goto(`/vi/products/${draft.slug}`);
  await expect(page.getByRole('heading', { name: 'Không tìm thấy sản phẩm' })).toBeVisible();
});

test.fixme('J0: an out-of-stock Variant is labelled and cannot be added to the cart', () => {
  // Waits for the "PDP availability UX" decision (docs/supporting/business-implementation/decisions.md#open): the catalog
  // has no stock on a Variant, so the Storefront cannot label it yet. Add to Cart arrives with storefront#51.
});
