import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Apicall } from '../services/apicall';
import { SaveCredentials } from '../services/save-credentials';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './wallet.html',
  styleUrl: './wallet.scss',
})
export class Wallet implements OnInit {
  isBalanceVisible: boolean = false;
  isAddingMoney: boolean = false; // New state variable
  errorMessage: string = '';
  successMessage: string = '';
  walletBalance: string = '0.00';
  investorId: string = '';

  pinForm = new FormGroup({
    password: new FormControl('', [
      Validators.required, 
      Validators.minLength(4), 
      Validators.maxLength(4),
      Validators.pattern('^[0-9]*$')
    ]),
  });

  // New form for adding money
  addMoneyForm = new FormGroup({
    amount: new FormControl('', [
      Validators.required, 
      Validators.min(100) // Minimum deposit amount
    ]),
      password: new FormControl('', [
      Validators.required, 
      Validators.minLength(4), 
      Validators.maxLength(4),
      Validators.pattern('^[0-9]*$')
    ])
  });

  constructor(private apicall: Apicall, private sc: SaveCredentials) {}

  ngOnInit() {
    this.sc.userProfile$.subscribe({
      next: (profile: any) => { 
        if (profile && profile.length > 0 && profile[0].id) {
          this.investorId = profile[0].id; 
        }
      }
    });
  }

  // --- Existing Methods (verifyPin, hideBalance) stay here ---
  verifyPin() {

    this.errorMessage = '';



    if (this.pinForm.invalid) {

      this.errorMessage = 'Please enter a valid 6-digit numeric PIN.';

      return;

    }



    // 2. Explicitly cast to String to guarantee the data type for your backend

    const credentials = {

      investor_id: (this.investorId),

      t_pin: String(this.pinForm.value.password)

    };



    this.apicall.getBalance(credentials).subscribe({

      next: (res: any) => {

        this.walletBalance = res.balance || res;

        this.isBalanceVisible = true;

        this.pinForm.reset();

      },

      error: (err: any) => {

        this.errorMessage = 'Incorrect PIN. Please try again.';

        this.pinForm.reset();

      }

    });

  }



  
  // ... (keep your existing verifyPin and hideBalance methods) ...

  // --- New Methods for Add Money ---

  toggleAddMoney() {
    this.isAddingMoney = !this.isAddingMoney;
    this.errorMessage = '';
    this.successMessage = '';
    this.addMoneyForm.reset();
    
    // Hide balance if it was open to keep the UI clean
    if (this.isAddingMoney) {
      this.isBalanceVisible = false;
    }
  }

  submitAddMoney() {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.addMoneyForm.invalid) {
      this.errorMessage = 'Please enter a valid amount (Minimum ₹100).';
      return;
    }

    const payload = {
      investor_id: this.investorId,
      amount: Number(this.addMoneyForm.value.amount),
      t_pin: String(this.addMoneyForm.value.password)
    };
    this.addMoneyForm.reset();

    this.apicall.addBalance(payload).subscribe({
      next: (res: any) => {
        this.successMessage = `Successfully added ₹${payload.amount} to your wallet!`;
        
        // Update the balance directly from the response if available
        if (res.new_balance) {
          this.walletBalance = res.new_balance;
        }
        
        // Return to the main view after 2 seconds
        setTimeout(() => {
          this.toggleAddMoney();
          // Optionally auto-unlock the wallet to show the new balance
          // this.isBalanceVisible = true; 
        }, 1000);
      },
      error: (err: any) => {
        this.errorMessage = 'Failed to process transaction. Please try again.';
      }
    });
  }
}