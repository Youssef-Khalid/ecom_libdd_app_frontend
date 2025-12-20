import {Component, OnInit} from '@angular/core';
import {NgForOf} from '@angular/common';
import {Product} from '../services/product';

@Component({
  selector: 'app-products',
  imports: [
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone: true
})
export class Products implements OnInit{
  products : any;

  constructor(private productService : Product) {

  }

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts():void{
    this.products = this.productService.getAllProducts();
  }

  handleDelete(product: any) {
    let v = confirm('êtes vous sûre de vouloir supprimer?')
    if (v){
      this.productService.deleteProduct(product);
      this.getAllProducts();
    }

  }
}
