import { Component, inject } from '@angular/core';
import { routes } from '../../app.routes';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})


export class Layout {

  routes= inject(Router);

  logoff(){
    localStorage.removeItem("leaveUser");
    this.routes.navigateByUrl("/login");  
  }
}
