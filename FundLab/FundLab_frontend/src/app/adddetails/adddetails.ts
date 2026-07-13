import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SaveCredentials } from '../services/save-credentials';
import { Apicall } from '../services/apicall';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adddetails',
  imports: [ReactiveFormsModule],
  templateUrl: './adddetails.html',
  styleUrl: './adddetails.scss',
})
export class Adddetails {

      details:any={
          user_id:0,
          f_name:'',
          m_name:'',
          l_name:'',
          mobile:'',
          pan:'',
          transaction_pin:''

      }

      constructor( private sc: SaveCredentials, private apicall: Apicall, private router: Router){}

      Adddeatails = new FormGroup({
      f_name: new FormControl('', [Validators.required]),
      m_name: new FormControl('', [Validators.required]),
      l_name: new FormControl('', [Validators.required]),
      mobile: new FormControl('', [Validators.required, Validators.minLength(10)]),
      pan: new FormControl('', [Validators.required, Validators.minLength(10)]),
      t_pin: new FormControl('', [Validators.required, Validators.minLength(4),Validators.maxLength(4)]),
     
    });

    onSubmit(){
      debugger

      this.details.user_id = this.sc.user_id;
      this.details.f_name = this.Adddeatails.value.f_name;
      this.details.m_name = this.Adddeatails.value.m_name;
      this.details.l_name = this.Adddeatails.value.l_name;
      this.details.mobile = this.Adddeatails.value.mobile;
      this.details.pan = this.Adddeatails.value.pan;
      this.details.transaction_pin = this.Adddeatails.value.t_pin;

       console.log(this.details);
      debugger
      this.apicall.RegInv(this.details).subscribe((res: any) => {
        console.log(res);
        console.log(this.details);
        if(res){
         this.router.navigate(['/invest']);
        }
      });
    }

}
