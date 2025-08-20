import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { que1 } from './que1/que1';
import { Que2 } from './que2/que2';
import { Que3 } from './que3/que3';
import { Que4 } from './que4/que4';
import { Que5 } from './que5/que5';
import { Que6 } from './que6/que6';
import { Que7 } from './que7/que7';
import { Que8 } from './que8/que8';
import { Que9 } from './que9/que9';
import { Que10 } from './que10/que10';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, que1,Que2,Que3,Que4,Que5,Que6,Que7,Que8,Que9,Que10], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('my-angular-app');
}