
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-que2',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './que2.html',
  styleUrls: ['./que2.css']
})
export class Que2 {

  name: string = 'Arnav Anand';
  age: number = 95;

  constructor() { 
    console.log('Que2Component initialized with:', { name: this.name, age: this.age });
  }
}