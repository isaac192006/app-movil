import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-login',
templateUrl: './login.page.html',
styleUrls: ['./login.page.scss'],
standalone: true,
imports: [IonicModule, FormsModule, CommonModule]
})
export class LoginPage {

username = "";
password = "";

constructor(private router: Router) {}

login(){

let user = localStorage.getItem("user");
let pass = localStorage.getItem("password");

if(this.username === user && this.password === pass){

this.router.navigate(['/home']);

}else{

alert("Incorrect username or password");

}

}

}