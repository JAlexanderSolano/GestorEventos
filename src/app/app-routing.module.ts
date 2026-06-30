import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListEventsComponent } from './Components/list-events/list-events.component';
import { PrincipalMenuComponent } from './Components/principal-menu/principal-menu.component';
import { ReservationComponent } from './Components/reservation/reservation.component';
import { LoginComponent } from './Components/login/login.component';
import { EventComponent } from './Components/event/event.component';
import { ListReservationComponent } from './Components/list-reservation/list-reservation.component';

const routes: Routes = [
  {
    path: '',
    component: ListEventsComponent,
  },
  {
    path: 'principal-menu',
    component: PrincipalMenuComponent,
  },
  {
    path: 'reservation',
    component: ReservationComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register-event',
    component: EventComponent,
  },
  {
    path: 'list-reservation',
    component: ListReservationComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
