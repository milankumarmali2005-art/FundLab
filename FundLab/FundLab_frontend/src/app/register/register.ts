import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Apicall } from '../services/apicall';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
    register = new FormGroup({
          email: new FormControl('', [Validators.required, Validators.email]),
          password: new FormControl('', [Validators.required, Validators.minLength(6)]),
          //confirm_password: new FormControl('', [Validators.required, Validators.minLength(6)]),
        });

        constructor(private router: Router ,private apicall: Apicall){}

        onSubmit() {
          
          if (this.register.valid) {

           this.apicall.register(this.register.value).subscribe((res: any) => {
            debugger
            if(res){
              this.router.navigate(['']);
            }
           });
        }
        else{
          alert('invalid form')
        }
      }

        login(){
            this.router.navigate(['']);
        }
}
