import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/Event/event-service.service';
import { SwalMessageComponent } from '../../util/swal-message/swal-message.component';
import { LocalStorageService } from '../../services/localstorage/local-storage-service.service';

declare var bootstrap: any;

@Component({
  selector: 'app-list-events',
  templateUrl: './list-events.component.html',
  styleUrl: './list-events.component.css',
  standalone: false,
})
export class ListEventsComponent implements OnInit {
  page = 1;
  pageSize = 4;
  searchText: string = '';
  listeventsMap: any[] = [];

  constructor(
    private eventService: EventService,
    private message: SwalMessageComponent,
    private localStorage: LocalStorageService,
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }
  openLogin() {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    modal.show();
  }

  generateReservation(id: any, state: string) {
    if (state != 'Completado') {
      this.localStorage.setItem('idEvent', id);

      const modal = new bootstrap.Modal(
        document.getElementById('reservationModal'),
      );
      modal.show();
    } else {
      this.message.ShowMessage(
        'error',
        'Error',
        `No es posible generar una reserva para este evento ya que se encuentra en un estado: ${state}`,
      );
    }
  }
  loadEvents() {
    this.eventService.getEvent().subscribe({
      next: (res: any) => {
        if (res.isSuccess) {
          this.listeventsMap = res.value;
        } else {
          this.message.ShowMessage('error', 'Error', 'The list has not loaded');
        }
      },
      error: () => {
        this.message.ShowMessage('error', 'Error', 'Server error');
      },
    });
  }
  get filteredEvents() {
    if (!this.searchText?.trim()) {
      return this.listeventsMap;
    }

    const text = this.searchText.toLowerCase();

    return this.listeventsMap.filter((event: any) => {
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
