import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildComponent } from '../child.component';

@Component({
  selector: 'app-que8',
  imports: [CommonModule, ChildComponent],
  templateUrl: './que8.html',
  styleUrl: './que8.css'
})
export class Que8 {
  
  parentName: string = 'mary jane';

  constructor() { }
}
