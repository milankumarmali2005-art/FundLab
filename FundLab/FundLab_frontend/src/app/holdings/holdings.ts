import { Component, OnInit } from '@angular/core';
import { Apicall } from '../services/apicall';
import { SaveCredentials } from '../services/save-credentials';
import { Router } from '@angular/router';

export interface ApiHolding {
  holding_id: number;
  folio_id: number;
  scheme_code: number;
  invested_amount: number;
  units: number;
  current_value: number;
  folio_name: string;
  scheme_name: string;
 
  
  // These will be calculated dynamically on the frontend
  calculated_returns?: number;
  calculated_percent?: number;
}

@Component({
  selector: 'app-holdings',
  imports: [],
  templateUrl: './holdings.html',
  styleUrl: './holdings.scss',
})
export class Holdings implements OnInit{
 totalInvested: number = 0;
  totalCurrentValue: number = 0;
  totalReturns: number = 0;
  totalReturnsPercent: number = 0;
  issell = false;

  holdingsData: ApiHolding[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private apicall: Apicall, 
    private sc: SaveCredentials,
    private router: Router
  ) {}

  ngOnInit() {
    this.sc.userProfile$.subscribe({
      next: (profile: any) => { 
        if (profile && profile[0] && profile[0].id) {
          this.fetchHoldingsData(profile[0].id);
        } else {
          this.errorMessage = "User profile not found. Please log in again.";
          this.isLoading = false;
        }
      },
      error: (err) => {
        this.errorMessage = "Failed to load user credentials.";
        this.isLoading = false;
      }
    });
  }

  fetchHoldingsData(investorId: string) {
    this.apicall.getHoldings(investorId).subscribe({
      next: (data: ApiHolding[]) => {
        // Map over the incoming API data to calculate the missing returns data
        this.holdingsData = data.map(fund => {
          const returns = fund.current_value - fund.invested_amount;
          const percent = fund.invested_amount > 0 ? (returns / fund.invested_amount) * 100 : 0;
          
          return {
            ...fund,
            calculated_returns: returns,
            calculated_percent: Number(percent.toFixed(2))
          };
        });

        this.calculateSummary();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('API Error:', err);
        this.errorMessage = "Failed to load your portfolio data.";
        this.isLoading = false;
      }
    });
  }

  calculateSummary() {
    this.totalInvested = this.holdingsData.reduce((sum, fund) => sum + fund.invested_amount, 0);
    this.totalCurrentValue = this.holdingsData.reduce((sum, fund) => sum + fund.current_value, 0);
    this.totalReturns = this.totalCurrentValue - this.totalInvested;
    
    if (this.totalInvested > 0) {
      this.totalReturnsPercent = Number(((this.totalReturns / this.totalInvested) * 100).toFixed(2));
    }
  }

  buy(scheme: any) {
  this.router.navigate(['/invest'], { state: { data: scheme } });
}
sell(scheme: any) {
  console.log(scheme);
  this.router.navigate(['/sell'], { state: { data: scheme } });
}
toggle(){
  this.issell=true;
  setTimeout(() => {
          this.issell = false;
        }, 3000);
}
}
