import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { LocalStorageService } from '../../services/localstorage/local-storage-service.service';
import { SwalMessageComponent } from '../../util/swal-message/swal-message.component';
import { LoginService } from '../../services/Login/login-service.service';
declare var bootstrap: any;
@Component({
  selector: 'app-principal-menu',
  standalone: false,
  templateUrl: './principal-menu.component.html',
  styleUrl: './principal-menu.component.css',
})
export class PrincipalMenuComponent implements OnInit {
  urlFrame: any = '';
  lblUsername: any = '';
  token: any = '';
  imgUser: any =
    'https://scmlatam.com/wp-content/uploads/2023/07/Que-son-los-turnos-rotativos-.jpg';

  constructor(
    private sanitizer: DomSanitizer,
    private message: SwalMessageComponent,
    private localstorage: LocalStorageService,
    private loginservice: LoginService,
  ) {}
  username: any;
  ngOnInit(): void {
    this.urlFrame =
      this.sanitizer.bypassSecurityTrustResourceUrl('/list-reservation');
    this.username = this.localstorage.getItem('userAccess');
    this.token = this.localstorage.getItem('token');
    this.lblUsername = this.username;
  }
  Exit() {
    this.message.ExitMessage();
  }
  RegisterEvent() {
    this.message.Loading();
    const modal = new bootstrap.Modal(document.getElementById('eventModal'));
    modal.show();
  }
  ListReservation() {
    this.message.Loading();
    this.urlFrame =
      this.sanitizer.bypassSecurityTrustResourceUrl('/list-reservation');
  }
}
