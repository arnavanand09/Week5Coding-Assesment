
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child',
  template: `
    <div>
      <h3>Child Component</h3>
      <p>Received name from parent:</p>
      <input type="text" [value]="name" readonly>
    </div>
  `,
  standalone: true,
  imports: [CommonModule]
})
export class ChildComponent {
  @Input() name: string = '';
}