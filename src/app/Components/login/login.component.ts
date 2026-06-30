import { Component } from '@angular/core';
import { SwalMessageComponent } from '../../util/swal-message/swal-message.component';
import { LocalStorageService } from '../../services/localstorage/local-storage-service.service';
import { Router } from '@angular/router';
import { LoginService } from '../../services/Login/login-service.service';

declare var bootstrap: any;

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  user = {
    username: '',
    password: '',
  };
  constructor(
    private message: SwalMessageComponent,
    private localStorage: LocalStorageService,
    private router: Router,
    private authService: LoginService,
  ) {}
  login() {
    const modalElement = document.getElementById('loginModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    this.authService.Login(this.user).subscribe({
      next: (res: any) => {
        if (res?.isSuccess) {
          this.redirect(res.value);
        } else {
          this.message.ShowMessage(
            'error',
            'Error',
            'Verifique las credenciales del usuario',
          );
        }
      },
      error: (err) => {
        console.error(err);
        this.message.ShowMessage(
          'error',
          'Error',
          'Error en el servidor, intente nuevamente',
        );
      },
    });
    if (modal) {
      this.emptyInputs();
      modal.hide();
    }
  }
  redirect(token: string) {
    this.message.ShowMessage(
      'success',
      'Exito',
      `Bienvenido sr(a) ${this.user.username}`,
    );
    this.localStorage.setItem('token', token);
    this.localStorage.setItem('userAccess', this.user.username);
    this.router.navigate(['principal-menu']);
  }
  emptyInputs() {
    this.user.username = '';
    this.user.password = '';
  }
}
