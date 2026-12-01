// Creates test data through the Backend's Admin API, the way Staff would through the CMS.
// Every name and code carries a unique tag, so tests never share data and can run in parallel.

import { randomUUID } from 'node:crypto';

import { type APIRequestContext, expect } from '@playwright/test';

import { ADMIN, BACKEND_URL } from './env.ts';

const API = `${BACKEND_URL}/api/v1`;

export interface Category {
  id: string;
  slug: string;
  name: string;
}
export interface Option {
  id: string;
  code: string;
  name: string;
}
export interface Product {
  id: string;
  slug: string;
  name: string;
  status: string;
}
export interface Variant {
  id: string;
  sku: string;
}

// A short tag unique to one test: letters and digits only, so it fits SKUs, codes and slugs.
export function uniqueTag(): string {
  return randomUUID().replaceAll('-', '').slice(0, 10).toUpperCase();
}

export class AdminApi {
  private constructor(
    private readonly request: APIRequestContext,
    private readonly token: string,
    readonly tag: string,
  ) {}

  static async login(request: APIRequestContext): Promise<AdminApi> {
    const res = await request.post(`${API}/auth/login`, { data: ADMIN });
    expect(res.status(), await res.text()).toBe(200);
    const { accessToken } = (await res.json()) as { accessToken: string };
    return new AdminApi(request, accessToken, uniqueTag());
  }

  private async send<T>(method: 'post' | 'patch', path: string, data?: unknown, status = method === 'post' ? 201 : 200): Promise<T> {
    const res = await this.request[method](`${API}${path}`, {
      headers: { Authorization: `Bearer ${this.token}` },
      data,
    });
    expect(res.status(), `${method.toUpperCase()} ${path}: ${await res.text()}`).toBe(status);
    return (await res.json()) as T;
  }

  category(label: string): Promise<Category> {
    return this.send('post', '/admin/categories', { name: `E2E ${label} ${this.tag}`, isVisible: true });
  }

  size(code: string, sortOrder: number): Promise<Option> {
    return this.send('post', '/admin/sizes', { code: `${code}${this.tag}`, name: code, sortOrder });
  }

  color(name: string, hex: string): Promise<Option> {
    return this.send('post', '/admin/colors', { code: `${name.toUpperCase()}${this.tag}`, name: `${name} ${this.tag}`, hex });
  }

  // A new Product starts as `DRAFT`.
  product(label: string, categoryId: string): Promise<Product> {
    return this.send('post', '/admin/products', {
      name: `E2E ${label} ${this.tag}`,
      categoryId,
      weightGrams: 300,
      gender: 'UNISEX',
    });
  }

  variant(productId: string, v: { sizeId: string; colorId: string; price: number }): Promise<Variant> {
    return this.send('post', `/admin/products/${productId}/variants`, { sku: `E2E-${this.tag}-${uniqueTag()}`, ...v });
  }

  activate(productId: string): Promise<Product> {
    return this.send('patch', `/admin/products/${productId}`, { status: 'ACTIVE' });
  }

  archive(productId: string): Promise<Product> {
    return this.send('post', `/admin/products/${productId}/archive`, undefined, 200);
  }

  // A Sale Price running from now for one day.
  salePrice(productId: string, variantIds: string[], price: number): Promise<unknown> {
    const endsAt = new Date(Date.now() + 24 * 3600_000).toISOString();
    return this.send('post', `/admin/products/${productId}/sale-prices`, { variantIds, price, endsAt });
  }
}

// The public catalog as the Storefront reads it: the source of truth for what a Shopper must see.
export async function publicProduct(request: APIRequestContext, slug: string) {
  const res = await request.get(`${API}/products/slug/${slug}`);
  return { status: res.status(), body: res.ok() ? ((await res.json()) as PublicProduct) : null };
}

export interface PublicProduct {
  id: string;
  slug: string;
  name: string;
  variants: Array<{
    id: string;
    sku: string;
    price: number;
    salePrice: number | null;
    effectivePrice: number;
    size: { id: string; name: string };
    color: { id: string; name: string };
  }>;
}
