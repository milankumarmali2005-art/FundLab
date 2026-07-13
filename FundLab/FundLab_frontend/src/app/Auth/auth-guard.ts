import { CanActivateFn, Router } from '@angular/router';
import { SaveCredentials } from '../services/save-credentials';
import { inject } from '@angular/core';


export const authGuard: CanActivateFn = (route, state) => {
 const router = inject(Router);
  const sd = inject(SaveCredentials);

  if(sd.user_id){
    return true;
    
  }
  else{
    router.navigate(['/']);
    return false;
  }
  
  
};
