
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee6.service';

@Component({
  selector: 'app-que6',
  templateUrl: './que6.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class Que6 {

  employee = {
    code: '',
    name: '',
    gender: '',
    annualSalary: 0,
    dateOfBirth: ''
  };

  constructor(private employeeService: EmployeeService) { }

  onSubmit(): void {
    if (this.employee.code && this.employee.name && this.employee.gender && 
        this.employee.annualSalary && this.employee.dateOfBirth) {
      
      this.employeeService.addEmployee({ ...this.employee });
      

      this.employee = {
        code: '',
        name: '',
        gender: '',
        annualSalary: 0,
        dateOfBirth: ''
      };
      
      alert('Employee added successfully!');
    } else {
      alert('Please fill all fields');
    }
  }
}