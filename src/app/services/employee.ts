import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { APIResponceModel, DepartmentList } from '../model/Employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeSer {

  constructor(private http: HttpClient) { }

  // login page
  onLogin(obj: any) {
    return this.http.post("https://freeapi.miniprojectideas.com/api/EmployeeLeave/Login", obj)
  }

  // employee page
  getallEmployee(): Observable<APIResponceModel> {
    return this.http.get<APIResponceModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetEmployees");
  }

  getDept(): Observable<APIResponceModel> {
    return this.http.get<APIResponceModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetDepartments").pipe(map((res: any) => res.data))
  }

  getRoles() {
    return this.http.get("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetAllRoles").pipe(map((res: any) => res.data))
  }

  onSavenewEmp(obj: any) {
    return this.http.post("https://freeapi.miniprojectideas.com/api/EmployeeLeave/CreateEmployee", obj)
  }

  deleteempdata(id: any) {
    return this.http.delete("https://freeapi.miniprojectideas.com/api/EmployeeLeave/DeleteEmployee?id" + id);
  }

  // leave page

  onAddLeave(obj: any) {
    return this.http.post("https://freeapi.miniprojectideas.com/api/EmployeeLeave/AddLeave", obj)
  }


  getAllLeavesByEmpId(empid: number): Observable<APIResponceModel> {
    return this.http.get<APIResponceModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetAllLeavesByEmployeeId?id=" + empid)
  }


  GetLeavesforApprovalbySuperwiserId(empid: number): Observable<APIResponceModel> {
    return this.http.get<APIResponceModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetLeavesForApprovalBySuperwiserId?id=" + empid)
  }

  GetAllLeaves(): Observable<APIResponceModel> {
    return this.http.get<APIResponceModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetAllLeaves");
  }

  ApproveLeave(leaveId: any): Observable<APIResponceModel> {
    return this.http.get<APIResponceModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/ApproveLeave?id="+ leaveId);
  }

  RejectLeave(leaveId: any): Observable<APIResponceModel> {
    return this.http.get<APIResponceModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/RejectLeave?id="+ leaveId);

  }


}
