import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginModel } from '../../model/Employee.model';
import { EmployeeSer } from '../../services/employee';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginObj:LoginModel = new LoginModel();
  routers = inject(Router)
  employeeService = inject(EmployeeSer)
  
  onLogin(){
    this.employeeService.onLogin(this.loginObj).subscribe({
      next: (responce:any) =>{
        if(responce.result){
          alert("Login Success");
          localStorage.setItem('leaveUser', JSON.stringify(responce.data));
          this.routers.navigateByUrl("/dashboard");
        }else{
          alert(responce.message+"/ Invalid Data Insertion");
        }
      },
      error:(error) => {
        alert("API Error");
        // this.routers.navigateByUrl("/login");
      }
    })
  }
}
