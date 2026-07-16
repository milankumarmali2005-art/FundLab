import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
 private http = inject(HttpClient);
  private apiUrl = 'http://localhost:44398';
  
  // Inject the platform ID to check if we are on the server or in the browser
  private platformId = inject(PLATFORM_ID);

  register(data: any) { 
    return this.http.post(`${this.apiUrl}/register`, data); 
  }
  
  login(data: any) {
    return this.http.post(`${this.apiUrl}/login`, data).pipe(
      tap((res: any) => {
        // Only try to set localStorage if we are in the browser
        if (isPlatformBrowser(this.platformId) && res && res.userId) {
          localStorage.setItem('userId', res.userId.toString());
        }
      })
    );
  }
  
  logout() { 
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('userId'); 
    }
  }

  isLoggedIn(): boolean { 
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('userId'); 
    }
    return false; // Always return false on the server so the app doesn't crash
  }

  getUserId(): number { 
    if (isPlatformBrowser(this.platformId)) {
      return Number(localStorage.getItem('userId')) || 0; 
    }
    return 0;
  }
}
