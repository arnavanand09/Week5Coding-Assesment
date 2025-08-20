import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-que1',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './que1.html',
  styleUrls: ['./que1.css']
})
export class que1 {
  name: string = 'Arnav Anand';
  age: number = 25;

  constructor() { }
}