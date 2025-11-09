import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/auth/service/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  numero: string = '';
  errMsg: string = '';
  successMsg: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  onSubmit(): void {
    this.loading = true;
    this.errMsg = '';
    this.successMsg = '';

    this.authService.requestPasswordReset(this.numero).subscribe({
      next: (response) => {
        this.successMsg = 'Se ha enviado un correo con las instrucciones para restablecer tu contraseña';
        this.loading = false;
      },
      error: (err) => {
        this.errMsg = err.error?.message || 'Ha ocurrido un error al procesar la solicitud';
        this.loading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
