import { Component, OnInit } from '@angular/core';
import { SwalMessageComponent } from '../../util/swal-message/swal-message.component';
import { LocalStorageService } from '../../services/localstorage/local-storage-service.service';
import { ReservationService } from '../../services/Reservation/reservation-service.service';
declare var bootstrap: any;
@Component({
  selector: 'app-list-reservation',
  standalone: false,
  templateUrl: './list-reservation.component.html',
  styleUrl: './list-reservation.component.css',
})
export class ListReservationComponent implements OnInit {
  page = 1;
  pageSize = 4;
  searchText: string = '';
  listReservationsMap: any[] = [];

  constructor(
    private message: SwalMessageComponent,
    private localStorage: LocalStorageService,
    private reservationService: ReservationService,
  ) {}
  ngOnInit(): void {
    this.loadReservation();
  }

  loadReservation() {
    let jwt = this.localStorage.getItem('token');
    this.reservationService.listReservation(jwt).subscribe({
      next: (res: any) => {
        if (res.isSuccess) {
          this.listReservationsMap = res.value;
        } else {
          this.message.ShowMessage('error', 'Error', 'The list has not loaded');
        }
      },
      error: () => {
        this.message.ShowMessage('error', 'Error', 'Server error');
      },
    });
  }
  confirmReservation(id: any) {}
  get filteredEvents() {
    if (!this.searchText?.trim()) {
      return this.listReservationsMap;
    }

    const text = this.searchText.toLowerCase();

    return this.listReservationsMap.filter((event: any) => {
      const venue = event?.venue?.name?.toLowerCase() || '';
      const type = event?.type?.toLowerCase() || '';
      const status = event?.status?.toLowerCase() || '';
      const startDate = new Date(event?.startDate)
        .toLocaleString()
        .toLowerCase();

      return (
        venue.includes(text) ||
        type.includes(text) ||
        status.includes(text) ||
        startDate.includes(text)
      );
    });
  }
  get paginatedEvents() {
    const start = (this.page - 1) * this.pageSize;
    const end = start + this.pageSize;

    return this.filteredEvents
      .map((data: any, i: number) => ({
        id: i + 1,
        ...data,
      }))
      .slice(start, end);
  }
  get totalItems() {
    return this.filteredEvents.length;
  }
}
