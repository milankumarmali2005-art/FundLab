import { Component, OnInit } from '@angular/core';
import { Apicall } from '../services/apicall';
import { SaveCredentials } from '../services/save-credentials';
import { Router } from '@angular/router';


@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit{

  userid: any;
  userProfile: any=[];

  constructor(private apicall: Apicall, private sc : SaveCredentials,private router: Router){}

 

  ngOnInit(){

   
      this.sc.userProfile$.subscribe(profile => { this.userProfile = profile; });
   
  }

  logout(){
    this.sc.logintoggle();
    this.sc.userProfile$.next(null);
    this.sc.user_id = null;
    this.router.navigate(['']);
  }
}
