import { Component, OnInit } from '@angular/core';
import { SaveCredentials } from '../services/save-credentials';
import { Apicall } from '../services/apicall';

@Component({
  selector: 'app-transaction',
  imports: [],
  templateUrl: './transaction.html',
  styleUrl: './transaction.scss',
})
export class Transaction implements OnInit{

  constructor(private sc: SaveCredentials, private apicall: Apicall) { }

  transactions:any = [];
  columns:any=[];

  ngOnInit() {
    this.sc.userProfile$.subscribe(profile => {
      if (profile && profile[0].id) {
        debugger
        this.apicall.Transaction(profile[0].id).subscribe(data =>{

          this.transactions= data;
          this.columns = Object.keys(this.transactions[0]);
          console.log(data);
        }
        );
      }
    });
  }

}
