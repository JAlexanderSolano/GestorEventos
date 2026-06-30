import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { LocalStorageService } from '../../services/localstorage/local-storage-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-swal-message',
  standalone: false,
  templateUrl: './swal-message.component.html',
  styleUrl: './swal-message.component.css',
})
export class SwalMessageComponent {
  constructor(
    private router: Router,
    private localStorage: LocalStorageService,
  ) {}
  ShowMessage(icon: any, title: any, message: any) {
    Swal.fire({
      title: title,
      text: message,
      icon: icon,
      showConfirmButton: false,
      timer: 2000,
    });
  }
  ShowNotfication(icon: any, title: any, message: any) {
    Swal.fire({
      title: title,
      text: message,
      icon: icon,
      showConfirmButton: false,
      timer: 5000,
    });
  }
  Loading() {
    Swal.fire({
      title: 'Loading...',
      text: 'We loading the information please wait...',
      icon: 'info',
      timerProgressBar: false,
      showConfirmButton: false,
      timer: 3000,
      didOpen: () => {
        Swal.showLoading();
      },
    });
  }
  ExitMessage() {
    Swal.fire({
      title: '¿Do you want exit?',
      text: 'Are you sure to exit!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#0d6efd',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si',
      cancelButtonText: 'No',
    }).then((result) => {
      if (result.isConfirmed) {
        this.EndSession();
      }
    });
  }
  EndSession() {
    Swal.fire({
      title: 'End session...',
      text: 'End the session please wait...',
      icon: 'info',
      timerProgressBar: false,
      showConfirmButton: false,
      timer: 5000,
      didOpen: () => {
        Swal.showLoading();
      },
      willClose: () => {
        this.localStorage.removeItem('userAccess');
        this.localStorage.removeItem('token');
        this.router.navigate(['']);
      },
    });
  }
}
