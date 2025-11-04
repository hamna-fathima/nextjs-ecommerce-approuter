import { ServiceBase } from "./service-base";

export class ProductService extends ServiceBase {

  static async getProducts() {
    const productResp = await fetch(this.getUrl('/products'));
    const products = await productResp.json();
    return products;
  }

  static async getProductById(id: number) {
    const productResp = await fetch(this.getUrl(`/products/${id}`));
    const product = await productResp.json();
    return product;
  }

  static async getProductsByCategory(category: string) {
    const productResp = await fetch(this.getUrl(`/products/category/${category}`));
    const products = await productResp.json();
    return products;
  }
}
