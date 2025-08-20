import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-que7',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './que7.html',
  styleUrl: './que7.css'
})
export class Que7 {
  
  employees: any[] = [];

  constructor() { }
}