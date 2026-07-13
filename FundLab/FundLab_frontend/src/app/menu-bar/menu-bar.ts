import { AfterContentChecked, AfterViewInit, Component, DoCheck, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { SaveCredentials } from '../services/save-credentials';
import { Router, RouterLink } from '@angular/router';
import { Apicall } from '../services/apicall';
import { waitForDebugger } from 'inspector/promises';


@Component({
  selector: 'app-menu-bar',
  imports: [RouterLink],
  templateUrl: './menu-bar.html',
  styleUrl: './menu-bar.scss',
})
export class MenuBar implements OnInit{
  userProfile: any=[];
  constructor(private router: Router, private sc : SaveCredentials, private apicall: Apicall){}
  
    ngOnInit(){
        this.sc.userProfile$.subscribe(profile => { this.userProfile = profile; });
    }
    profile(){
        this.router.navigate(['/profile']);
    }

    home(){
      this.router.navigate(['/home']);
    }
    transaction(){
      this.router.navigate(['/transactions']);
    }
    wallet(){
      this.router.navigate(['/wallet']);
    }

    holding(){
        this.router.navigate(['/holdings']);
    }
    folio(){
        this.router.navigate(['/folios']);
    }
   

}
