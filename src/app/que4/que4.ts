
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-que4',
  templateUrl: './que4.html',
  standalone: true,
  imports: [CommonModule]
})
export class Que4 {
  employees: any[] = [
    {
      code: 'emp101', name: 'karthik', gender: 'Male',
      annualSalary: 5500, dateOfBirth: '25/06/1988'
    },
    {
      code: 'emp102', name: 'sachin', gender: 'Male',
      annualSalary: 5700.95, dateOfBirth: '09/06/1982'
    },
    {
      code: 'emp103', name: 'rahul', gender: 'Male',
      annualSalary: 5900, dateOfBirth: '12/08/1979'
    },
    {
      code: 'emp104', name: 'mary', gender: 'Female',
      annualSalary: 6500.826, dateOfBirth: '14/10/1980'
    },
  ];

  constructor() { }
}