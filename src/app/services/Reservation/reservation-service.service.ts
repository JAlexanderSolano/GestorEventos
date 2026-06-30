import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EnviromentComponent } from '../../Enviroments/enviroment/enviroment.component';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private controller = 'Reservations';

  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
  });

  constructor(private http: HttpClient) {}

  public saveReservation(data: any): Observable<any> {
    return this.http.post<any>(
      `${EnviromentComponent.url}/${this.controller}`,
      data,
      {
        headers: this.headers,
      },
    );
  }

  public listReservation(token: any): Observable<any> {
    const headersToken = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
    return this.http.get(`${EnviromentComponent.url}/${this.controller}`, {
      headers: headersToken,
    });
  }

  public findReservationByEmailCode(
    email: string,
    code: string,
  ): Observable<any> {
    let params = new HttpParams().set('userId', email).set('estado', code);
    return this.http.get<any>(
      `${EnviromentComponent.url}/${this.controller}/getByReservationCode`,
      { params },
    );
  }

  public cancelReservation(email: string, code: string): Observable<any> {
    let data = {
      email: email,
      code: code,
    };
    return this.http.put<any>(
      `${EnviromentComponent.url}/${this.controller}/cancel`,
      data,
      {
        headers: this.headers,
      },
    );
  }

  public confirmReservation(idReservation: BigInteger): Observable<any> {
    return this.http.put<any>(
      `${EnviromentComponent.url}/${this.controller}/confirm`,
      idReservation,
      {
        headers: this.headers,
      },
    );
  }
}
