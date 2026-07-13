import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Apicall } from '../services/apicall';
import { SaveCredentials } from '../services/save-credentials';





@Component({
  selector: 'app-folios',
  imports: [ReactiveFormsModule],
  templateUrl: './folios.html',
  styleUrl: './folios.scss',
})
export class Folios {
folios: any;
  investorId: string = '';
  
  // UI State
  isCreatingFolio: boolean = false;
  isLoading: boolean = true;
  errorMessage: string = '';
  successMessage: string = '';

  // Form for creating a new folio
  createForm = new FormGroup({
    folio_name: new FormControl('', [Validators.required, Validators.minLength(3)])
  });

  constructor(
    private apicall: Apicall, 
    private sc: SaveCredentials
  ) {}

  ngOnInit() {
    debugger
    this.sc.userProfile$.subscribe({
      next: (profile: any) => { 
        if (profile && profile[0].id) {
          this.investorId = profile[0].id;
          this.fetchFolios();
        } else {
          this.errorMessage = "User profile not found. Please log in.";
          this.isLoading = false;
        }
      }
    });
  }

  fetchFolios() {
    this.isLoading = true;
   this.apicall.getFolios(this.investorId).subscribe({
      next: (data: any) => {
        this.folios = data;
        this.isLoading = false;}});
  }

  toggleCreateForm() {
    this.isCreatingFolio = !this.isCreatingFolio;
    this.errorMessage = '';
    this.successMessage = '';
    this.createForm.reset();
  }

  submitNewFolio() {
    this.errorMessage = '';
    
    if (this.createForm.invalid) {
      this.errorMessage = "Please enter a valid Folio Name.";
      return;
    }

    const payload = {
      investor_id: this.investorId,
      folio_name: this.createForm.value.folio_name
    };
    this.createForm.reset();


    this.apicall.createFolio(payload).subscribe({
      next: (res: any) => {
        this.successMessage = "Folio created successfully!";
        this.fetchFolios(); // Refresh the list
        
        // Hide the form after a short delay
        setTimeout(() => {
          this.toggleCreateForm();
        }, 1000);
      },
      error: (err: any) => {
        this.errorMessage = "Failed to create folio. Please try again.";
      }
    });
  }
}
