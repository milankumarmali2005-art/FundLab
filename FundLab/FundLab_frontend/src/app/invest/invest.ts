import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

import { Apicall } from '../services/apicall';
import { Router, RouterLink } from '@angular/router';
import { SaveCredentials } from '../services/save-credentials';

@Component({
  selector: 'app-invest',
  imports: [ReactiveFormsModule],
  templateUrl: './invest.html',
  styleUrl: './invest.scss',
})
export class Invest {
schemeData: any = null;
  userFolios: any[] = [];
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;
  investorId: string = '';

  investForm = new FormGroup({
    folio_id: new FormControl('', Validators.required),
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
  }

  ngOnInit() {
    // If accessed directly without clicking a card, send them back to home
    if (!this.schemeData) {
      this.router.navigate(['/home']);
      return;
    }
     this.sc.userProfile$.subscribe({
      next: (profile: any) => { 
        console.log(profile);
        console.log(profile[0].id);
        if (profile && profile[0].id) {
          this.investorId = profile[0].id; 
        }
      }
  });
    this.fetchFolios();
  }

  fetchFolios() {
    
   this.apicall.getFolios(this.investorId).subscribe({
      next: (res: any) => {
        this.userFolios = res;
        console.log(res);
        console.log(this.userFolios);
      },
     
  });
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
      folio_id: Number(this.investForm.value.folio_id),
      scheme_code: Number(this.schemeData.scheme_code), // Pulled directly from the card data!
      amount: Number(this.investForm.value.amount),
      tpin: String(this.investForm.value.tpin)
    };

    this.apicall.invest(payload).subscribe({
      next: (res: any) => {
        this.successMessage = 'Investment successfully processed!';
        this.isLoading = false;
        this.investForm.reset();
      },
      error: (err: any) => {
        this.errorMessage = 'Transaction failed. Please verify your T-PIN and balance.';
        this.isLoading = false;
      }
     
    });
    setTimeout(() => {
          this.router.navigate(['/holdings']);
        }, 1500);
    

  }
}
