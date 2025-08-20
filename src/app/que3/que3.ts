import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-que3',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './que3.html',
  styleUrls: ['./que3.css']
})
export class Que3 {

  name: string = 'Alex';
  age: number = 16;

  constructor() { 
    console.log('Que3Component initialized with:', { name: this.name, age: this.age });
  }

  getAgeMessage(): string {
    if (this.age < 13) {
      return `Hello ${this.name}, you are a child`;
    } else if (this.age >= 13 && this.age <= 19) {
      return `Hello ${this.name}, you are a teenager`;
    } else {
      return `Hello ${this.name}, you are an adult`;
    }
  }


  getAgeCategory(): string {
    if (this.age < 13) {
      return 'child';
    } else if (this.age >= 13 && this.age <= 19) {
      return 'teenager';
    } else {
      return 'adult';
    }
  }
}