import { Component } from '@angular/core';
import { LocalStorageService } from '../../services/localstorage/local-storage-service.service';
import { ReservationService } from '../../services/Reservation/reservation-service.service';
import { SwalMessageComponent } from '../../util/swal-message/swal-message.component';
declare var bootstrap: any;
@Component({
  selector: 'app-reservation',
  standalone: false,
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css',
})
export class ReservationComponent {
  reservation = {
    name: '',
    last_name: '',
    email: '',
    quanty: 0,
  };
  constructor(
    private localStorage: LocalStorageService,
    private reservationService: ReservationService,
    private message: SwalMessageComponent,
  ) {}

  saveResrvation() {
    const modalElement = document.getElementById('reservationModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    let sendData = {
      eventId: Number(this.localStorage.getItem('idEvent')),
      quantity: Number(this.reservation.quanty),
      buyerName: this.reservation.name + ' ' + this.reservation.last_name,
      buyerEmail: this.reservation.email,
    };
    this.reservationService.saveReservation(sendData).subscribe({
      next: (res: any) => {
        if (res?.isSuccess) {
          this.redirect(res.value);
        } else {
          this.message.ShowMessage(
            'error',
            'Error',
            'Error al intentar generar una reserva',
          );
        }
      },
      error: (err) => {
        console.log(err);
        // this.message.ShowMessage(
        //   'error',
        //   'Error',
        //   'Error en el servidor, intente nuevamente',
        // );
      },
    });

    if (modal) {
      modal.hide();
    }
  }
  redirect(response: any) {
    this.message.ShowMessage(
      'success',
      'Reserva generada',
      'Reserva generada con exito',
    );
    this.message.ShowNotfication(
      'info',
      'Notificación',
      `${response.buyerName} recuerda tú confirmación de reserva llegara al correo ${response.buyerEmail} al momento de concretar el pago. Tú reserva se encuentra en estado ${response.status}`,
    );
  }
}
