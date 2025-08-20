import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-que10',
  imports: [CommonModule],
  templateUrl: './que10.html',
  styleUrl: './que10.css'
})
export class Que10 implements OnInit {

  products: any[] = [];
  isLoading: boolean = false;

  constructor() { }

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts(): Promise<any> {
    this.isLoading = true;
    return fetch('http://localhost:3000/products')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then(products => {
        this.products = products;
        this.isLoading = false;
        return products;
      })
      .catch(error => {
        console.error('Error fetching products:', error);
        this.isLoading = false;
        return [];
      });
  }

  deleteProduct(productId: number): Promise<any> {
    return fetch(`http://localhost:3000/products/${productId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to delete product');
      }
      return response.json();
    })
    .then(() => {
  
      return this.getProducts();
    })
    .then(updatedProducts => {
      alert('Product deleted successfully!');
      return updatedProducts;
    })
    .catch(error => {
      console.error('Error deleting product:', error);
      alert('Error deleting product');
    });
  }


  deleteAllProducts(): Promise<any> {
    if (!confirm('Are you sure you want to delete ALL products? This action cannot be undone.')) {
      return Promise.resolve([]);
    }

    this.isLoading = true;
    

    const deletePromises = this.products.map(product => 
      fetch(`http://localhost:3000/products/${product.id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      })
    );

    return Promise.all(deletePromises)
      .then(responses => {

        const failedDeletions = responses.filter(response => !response.ok);
        if (failedDeletions.length > 0) {
          throw new Error(`Failed to delete ${failedDeletions.length} products`);
        }
        return responses;
      })
      .then(() => {
     
        return this.getProducts();
      })
      .then(updatedProducts => {
        this.isLoading = false;
        alert('All products deleted successfully!');
        return updatedProducts;
      })
      .catch(error => {
        console.error('Error deleting all products:', error);
        this.isLoading = false;
        alert('Error deleting products');
      });
  }
}
