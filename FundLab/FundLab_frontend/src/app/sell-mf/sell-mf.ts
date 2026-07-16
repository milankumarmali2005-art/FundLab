import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Apicall } from '../services/apicall';
import { SaveCredentials } from '../services/save-credentials';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-sell-mf',
  imports: [ReactiveFormsModule],
  templateUrl: './sell-mf.html',
  styleUrl: './sell-mf.scss',
})
export class SellMF {
  schemeData: any = null;
  userFolios: any[] = [];
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  investorId: string = '';

  investForm = new FormGroup({
   
    amount: new FormControl('', [Validators.required, Validators.min(100)]),
    tpin: new FormControl('', [
      Validators.required, 
      Validators.minLength(4), 
      Validators.pattern('^[0-9]*$')
    ])
  });
  
  constructor(private router: Router, private apicall: Apicall, private sc: SaveCredentials) {
    // Retrieve the scheme data passed from the Home page
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.schemeData = navigation.extras.state['data'];
    }
    console.log('scheemeData'+this.schemeData);
  }
  
submitInvestment() {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.investForm.invalid) {
      this.errorMessage = 'Please fill out all fields correctly.';
      return;
    }

    this.isLoading = true;

    // Construct the exact JSON body required by your API
    const payload = {
      folio_id: Number(this.schemeData.folio_id),
      scheme_code: Number(this.schemeData.scheme_code), // Pulled directly from the card data!
      amount: Number(this.investForm.value.amount),
      tpin: String(this.investForm.value.tpin)
    };
    this.investForm.reset();
    if(payload.amount<=this.schemeData.current_value){

      this.apicall.sell(payload).subscribe({
        next: (res: any) => {
          if(res){

            this.successMessage = 'Your MF has been sold!';
            this.isLoading = false;
            this.investForm.reset();
          }
          else{
            this.errorMessage = 'Transaction failed. Please verify your T-PIN and current value.';
            this.isLoading = false;
          }
        },
        error: (err: any) => {
          this.errorMessage = 'Transaction failed. Please verify your T-PIN and current value.';
          this.isLoading = false;
        }
       
      });
    }
    else{
      this.errorMessage = 'Transaction failed. Please verify your T-PIN and current value.';
          this.isLoading = false;
    }
    setTimeout(() => {
          this.router.navigate(['/holdings']);
        }, 3000);

  }
}
