import { Component, OnChanges, OnInit, provideAppInitializer, signal, SimpleChanges } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { MenuBar } from './menu-bar/menu-bar';
import { Dashboard } from './dashboard/dashboard';
import { SaveCredentials } from './services/save-credentials';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    MenuBar,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit{
  protected readonly title = signal('porfolio_tracker');
 
  login :boolean = false;
  constructor(private save_credential: SaveCredentials, private router: Router){
   
  }
  
  ngOnInit() {
    
     this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        // Call your service method here
        this.login  = this.save_credential.login;
      }
    });
  }
  
  

}
