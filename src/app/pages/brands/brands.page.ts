import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
selector: 'app-brands',
templateUrl: './brands.page.html',
styleUrls: ['./brands.page.scss'],
standalone: true,
imports: [IonicModule, CommonModule, RouterModule]
})
export class BrandsPage {

category = "";

brands = [
"maybelline",
"mac",
"nyx",
"bissu",
"beauty-creations",
"rare-beauty"
];

constructor(private route: ActivatedRoute) {
this.category = this.route.snapshot.paramMap.get('category') || "";
}

}