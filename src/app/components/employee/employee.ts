import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { EmployeeSer } from '../../services/employee';
import { APIResponceModel, DepartmentList, EmployeeList, EmployeeModel } from '../../model/Employee.model';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  imports: [AsyncPipe,FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee implements OnInit{

  employeeServices = inject( EmployeeSer );
  employeeList:EmployeeList[]=[]; 

  deptlist$: Observable<any> = new Observable<DepartmentList[]>();
  rolelist$: Observable<any> = new Observable<any[]>();


  employobj:EmployeeModel =new EmployeeModel();

  //  deptlist$: Observable<any> = new Observable<any[]>();

  @ViewChild("newModal") newModel!:ElementRef

  ngOnInit(): void {
      this.getEmployee();
      // this.getDepartment();
      this.deptlist$ = this.employeeServices.getDept();
       this.rolelist$ = this.employeeServices.getRoles();
  }

  getEmployee(){
    this.employeeServices.getallEmployee().subscribe({
      next:(responce: APIResponceModel) =>{
        this.employeeList =responce.data;
      },
      error:(error) =>{
        alert(error.message);
      }
    })
  }

  // getDepartment(){
  //   this.employeeServices.getDept().subscribe({
  //     next:(res:APIResponceModel) =>{
  //       this.deptlist$ = res.data;
  //     },
  //     error :(error) =>{
  //       alert(error.message);
  //     }
  //   })

  // }

  openModel(){
    if(this.newModel){
      this.newModel.nativeElement.style.display ="block";
    }
  }

  closeModel(){
    if(this.newModel){
      this.newModel.nativeElement.style.display ="none";
    }
  }

  onSaveEmp(){
    this.employeeServices.onSavenewEmp(this.employobj).subscribe({
      next:(res:any)=>{
        if(res.result){
          this.getEmployee();
          alert("Employee created success");
          this.closeModel();
        }
        else{
          alert(res.message);
          
        }
        
      },
      error:() =>{

      }
    })
  }


  deleteemp(item:number){
    const isdelete = confirm("Are You Sure");
    if(isdelete){
      this.employeeServices.deleteempdata(item).subscribe({
        next:(res:any) =>{
          this.getEmployee();
          alert("Employee Deleted");
          alert("API Success But Not deleteing Record"+res.message)
        },
        error :(error) =>{
          alert(error.message);
        }
      })
    }
    
  }
}
