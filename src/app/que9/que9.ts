import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-que9',
  imports: [CommonModule],
  templateUrl: './que9.html',
  styleUrl: './que9.css'
})
export class Que9 implements OnInit {

  products: any[] = [];
  saveforlater: any[] = [];

  constructor() { }

  ngOnInit(): void {
    this.getProducts();
    this.getsaveforlater();
  }

  getProducts(): Promise<any> {
    return fetch('http://localhost:3000/products')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then(products => {
        this.products = products;
        return products;
      })
      .catch(error => {
        console.error('Error fetching products:', error);
        return [];
      });
  }


  getsaveforlater(): Promise<any> {
    return fetch('http://localhost:3000/saveforlater')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch save for later items');
        }
        return response.json();
      })
      .then(saveforlaterItems => {
        this.saveforlater = saveforlaterItems;
        return saveforlaterItems;
      })
      .catch(error => {
        console.error('Error fetching save for later items:', error);
        return [];
      });
  }

  addsaveforlater(productId: number): Promise<any> {
    const productToAdd = this.products.find(product => product.id === productId);
    
    if (!productToAdd) {
      console.error('Product not found');
      return Promise.reject('Product not found');
    }

    return fetch('http://localhost:3000/saveforlater', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(productToAdd)
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to add to save for later');
      }
      return response.json();
    })
    .then(() => {

      return this.getsaveforlater();
    })
    .then(updatedSaveForLater => {
      alert('Product added to Save for Later successfully!');
      return updatedSaveForLater;
    })
    .catch(error => {
      console.error('Error adding to save for later:', error);
      alert('Error adding product to Save for Later');
    });
  }
}