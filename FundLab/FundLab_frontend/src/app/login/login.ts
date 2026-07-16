import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Apicall } from '../services/apicall';
import { SaveCredentials } from '../services/save-credentials';
import { async } from 'rxjs/internal/scheduler/async';



@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login{
    pass:any;
    credential:any=[];
    loginform = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    });

    constructor(private router: Router , private apicall: Apicall , private sd: SaveCredentials){}
 
      ngOnInit() {
        this.sd.userProfile$.next(null);
         this.sd.user_id = null;
         this.sd.login = false;
      }
     onSubmit() {
      if (this.loginform.valid ) {
            this.apicall.login(this.loginform.value.email).subscribe((data)=>{
              if(data != null){
                    this.credential = data;
                    
                    this.pass = this.credential[0].password;
                    this.sd.user_id=this.credential[0].user_id;

                    
                    if(this.pass == this.loginform.value.password){
                      debugger
                          this.apicall.investor(this.credential[0].user_id).subscribe(async (udata)=>{
                              
                            console.log(udata);
                               
                              if(udata != 0){

                                this.sd.userProfile$.next(udata);
                                this.sd.logintoggle();
                                
                                this.router.navigate(['/invest']);
                              }
                              else{
                                this.router.navigate(['/details']);
                              }
                                
                              });
                             
                    }
                    else{
                      alert("incorrect password");
                    }
              }
              else{
                alert("enter correct email or register your self");
              }
              
            });
      }  
      else{
        alert('invalid form')
      }
          
      }
    

    

    registration(){
        this.router.navigate(['/registration']);
    }
}
  
