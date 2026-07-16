import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Apicall {
  private apiUrl = 'https://localhost:44321/api/porfolio';

  constructor(private http: HttpClient){}

  schemes(){
   
    return this.http.get(`${this.apiUrl}/Schemes`);
  }

  login(data : any){
      return this.http.get(`${this.apiUrl}/Users?email=${data}`);
  }

  investor(data: any){
    return this.http.get(`${this.apiUrl}/investor?user_id=${data}`);
  }

  register(data: any){
    return this.http.post(`${this.apiUrl}/RegUser`,data);

  }
  RegInv(data: any){
    return this.http.post(`${this.apiUrl}/registerInvestor`,data);
  }

  Transaction(data: any){
    return this.http.get(`${this.apiUrl}/Transactions?investor_id=${data}`);

  }
  getBalance(data: any){
    debugger
    return this.http.get(`${this.apiUrl}/getBalance?investor_id=${data.investor_id}&t_pin=${data.t_pin}`);

  }
  getHoldings(data: any){
    return this.http.get<any[]>(`${this.apiUrl}/holdings?investor_id=${data}`)
  }

   invest(data: any){
    return this.http.post(`${this.apiUrl}/invest`,data);
  }

  getFolios(data: any){
    return this.http.get(`${this.apiUrl}/folios?investor_id=${data}`);
  }
  createFolio(data: any){
    return this.http.post(`${this.apiUrl}/folioCreation`,data);
  }
  addBalance(data: any){
    return this.http.post(`${this.apiUrl}/addMoney`,data);
  }
  sell(data: any){
    return this.http.post(`${this.apiUrl}/SellMF`,data);
  }
}
