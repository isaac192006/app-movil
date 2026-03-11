import { Routes } from '@angular/router';

export const routes: Routes = [

{
path: '',
redirectTo: 'login',
pathMatch: 'full'
},

{
path: 'login',
loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
},

{
path: 'register',
loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage)
},

{
path: 'home',
loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage)
},

{
path: 'profile',
loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage)
},

{
path: 'brands',
loadComponent: () => import('./pages/brands/brands.page').then(m => m.BrandsPage)
},

{
path: 'stores',
loadComponent: () => import('./pages/stores/stores.page').then(m => m.StoresPage)
},
  
{
path: 'products',
loadComponent: () => import('./pages/products/products.page').then( m => m.ProductsPage)
},

{
path: 'brands/:category',
loadComponent: () => import('./pages/brands/brands.page').then(m => m.BrandsPage)
},

{
path: 'products/:category/:brand',
loadComponent: () => import('./pages/products/products.page').then(m => m.ProductsPage)
}

];