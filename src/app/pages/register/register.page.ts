import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-register',
templateUrl: './register.page.html',
styleUrls: ['./register.page.scss'],
standalone: true,
imports: [IonicModule, FormsModule, CommonModule]
})
export class RegisterPage {

username = "";
password = "";

constructor(private router: Router) {}

register(){

localStorage.setItem("user", this.username);
localStorage.setItem("password", this.password);

alert("Account created");

this.router.navigate(['/login']);

}

}