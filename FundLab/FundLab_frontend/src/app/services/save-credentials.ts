import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SaveCredentials {
  login :boolean  =false;
  user_id : any;

      public userProfile$ = new BehaviorSubject<any>(null);

  logintoggle(){
    this.login = !this.login;
  }
  
}
