import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS } from '../../data/products';

@Component({
selector: 'app-products',
templateUrl: './products.page.html',
styleUrls: ['./products.page.scss'],
standalone: true,
imports: [IonicModule, CommonModule]
})
export class ProductsPage {

category = "";
brand = "";

products:any[] = [];

constructor(private route: ActivatedRoute) {

this.category = this.route.snapshot.paramMap.get('category') || "";
this.brand = this.route.snapshot.paramMap.get('brand') || "";

this.products = PRODUCTS.filter(
p => p.category === this.category && p.brand.toLowerCase() === this.brand
);

}

}
