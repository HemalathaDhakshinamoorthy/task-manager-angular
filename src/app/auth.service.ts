import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isBrowser: boolean;
  
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }
  public login(email: string, password: string): void {
    if (email && password && this.isBrowser) {
      localStorage.setItem('currentUser', JSON.stringify({ email }));
    }
  }

  public logout(): void {
    if (this.isBrowser)
    localStorage.removeItem('currentUser');
  }

  public isAuthenticated(): boolean {
    return this.isBrowser ? Boolean(localStorage.getItem('currentUser') ) : false;
  }

}
