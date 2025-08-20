
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-que5',
  templateUrl: './que5.html',
  standalone: true,
  imports: [CommonModule]
})
export class Que5 implements OnInit {

  employees: any[] = [];

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.employees = this.employeeService.getAllEmployees();
  }

}