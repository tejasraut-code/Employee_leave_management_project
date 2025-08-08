 export class LoginModel{
    emailId:string;
    password:string;

    constructor(){
        this.emailId='';
        this.password='';
    }
 }

 export interface APIResponceModel{
    message:string,
    result:boolean,
    data:any;
 }

 export interface EmployeeList{
    "employeeId": number,
      "employeeName": string,
      "deptId": number,
      "deptName": string,
      "contactNo": number,
      "emailId": string,
      "role":string
 }

 export interface DepartmentList{
      "deptId": number,
      "deptName": string,
      "deptHeadName": string,
      "deptHeadEmpId": number,
      "createdDate": string
 }


  export class EmployeeModel{
    employeeId : number
      employeeName: string
      // deptId: string
      deptname:string
      contactNo: string
      emailId: string
      password:string
      gender:string
      role:string

      constructor(){
         this.contactNo ='';
         this.deptname='';
         this.emailId='';
         this.employeeId=0;
         this.employeeName='';
         this.gender='';
         this.password='';
         this.role='';
      }
 }

 