import { Component, ElementRef, inject, OnInit, resource, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { EmployeeSer } from '../../services/employee';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-leave',
  imports: [ReactiveFormsModule,DatePipe,NgClass],
  templateUrl: './leave.html',
  styleUrl: './leave.css'
})
export class Leave implements OnInit {

  employeeServise  = inject(EmployeeSer)
  // reactive form
  @ViewChild("newModal") newModel!: ElementRef;

  leaveForm: FormGroup = new FormGroup({
  leaveId: new FormControl(0),
  employeeId:  new FormControl(0),
  fromDate:  new FormControl(''),
  toDate:  new FormControl(''),
  noOfDays:  new FormControl(''),
  leaveType:  new FormControl(''),
  details:  new FormControl(''),
  isApproved:  new FormControl(false),
  approvedDate:  new FormControl(null),
  })

  leaveList: any[] =[];
  ApprovelLeaveList:any[] =[];
  RejectLeaveList:any[]=[];
  currentTabName:string='myLeave';

  constructor(){
    // debugger;
    const loggedData = localStorage.getItem('leaveUser');
    if(loggedData != null){
      const loggedParesDat = JSON.parse(loggedData);
      this.leaveForm.controls['employeeId'].setValue(loggedParesDat.employeeId)
    }
  }

  ngOnInit(): void {
    this.loadLeaves();
    this.GetAllLeaves();
    // this.onSave();
  }

  changeTab(tabName:string){
    this.currentTabName= tabName;
  }

  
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


  loadLeaves(){
    const empId = this.leaveForm.controls['employeeId'].value;
    this.employeeServise.getAllLeavesByEmpId(empId).subscribe({
      next:(result:any) =>{
        this.leaveList = result.data;
      },

    })
  }

  Rejectleave(id:number){
      this.employeeServise.RejectLeave(id).subscribe({
      next:() =>{
        this.GetAllLeaves();
      },
      error:(error) =>{
        alert(error.messge)
      }
    })
  }

  Approveleave(id:number){
    this.employeeServise.ApproveLeave(id).subscribe({
      next:() =>{
        this.GetAllLeaves();
        this.loadLeaves();
      },
      error:(error) =>{
        alert(error.messge)
      }
    })
  }


   GetAllLeaves(){
    this.employeeServise.GetAllLeaves().subscribe({
      next:(result:any) =>{
        this.ApprovelLeaveList = result.data.filter((m:any) =>m.isApproved == null);
      },

    })
  }

  onSave(){
    const formValue = this.leaveForm.value;
    this.employeeServise.onAddLeave(formValue).subscribe({
      next:(res:any)=>{
        this.loadLeaves();
        alert(res.message)
      },
      error:(error) =>{
        alert(error.message);
      }
    })

  }
}
