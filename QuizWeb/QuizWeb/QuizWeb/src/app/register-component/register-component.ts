import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../Services/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register-component',
  standalone: true,
  imports: [FormsModule,],
  templateUrl: './register-component.html',
  styleUrl: './register-component.scss',
})
export class RegisterComponent {
user = { username: '', email: '', password: '' };
  error = '';
  private auth = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.auth.register(this.user).subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.error = 'Registration failed'
    });
  }
}
