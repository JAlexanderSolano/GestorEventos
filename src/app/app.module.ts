import { NgModule } from '@angular/core';
import {
  BrowserModule,
  provideClientHydration,
} from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './Components/login/login.component';
import { ReservationComponent } from './Components/reservation/reservation.component';
import { ListEventsComponent } from './Components/list-events/list-events.component';
import { PrincipalMenuComponent } from './Components/principal-menu/principal-menu.component';
import { SwalMessageComponent } from './util/swal-message/swal-message.component';
import { EventComponent } from './Components/event/event.component';
import { NgbActiveModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import {
  provideHttpClient,
  withFetch,
  HTTP_INTERCEPTORS,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { ListReservationComponent } from './Components/list-reservation/list-reservation.component';
import { ErrorInterceptor } from './Interceptors/errors.interceptor';
@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    ReservationComponent,
    ListEventsComponent,
    PrincipalMenuComponent,
    SwalMessageComponent,
    EventComponent,
    ListReservationComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    NgbModule,
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true,
    },
    SwalMessageComponent,
    NgbActiveModal,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
