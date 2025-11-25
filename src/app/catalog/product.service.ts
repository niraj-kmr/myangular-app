import { Injectable } from '@angular/core';
import { Product } from './models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private products: Product[] = [
    { "id": 1, "title": "", "description": "S25", "price": 24, "likes": 50, "imageurl": "./assets/images/1.jpg" },
    { "id": 2, "title": "", "description": "Iphone 13", "price": 14, "likes": 40, "imageurl": "/assets/images/2.jpg" },
    { "id": 3, "title": "", "description": "Samsung Galaxy", "price": 3, "likes": 100, "imageurl": "/assets/images/3.jpg" },
  ]

  constructor() { }

  getAll(): Product[] {
    return this.products;
  }


  getById(id: number): Product {
    return this.products.find(p => p.id === id) as Product;
  }

  add(product: Product): Product {
    product.id = this.products.length + 1;
    this.products.push(product);
    return product;
  }

  update(product: Product): Product {
    const index = this.products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      this.products[index] = product;
    }
    return product;
  }

  delete(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }
}



