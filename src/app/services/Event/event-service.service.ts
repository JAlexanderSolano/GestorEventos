import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EnviromentComponent } from '../../Enviroments/enviroment/enviroment.component';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private controller = 'Events';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
  });
  constructor(private http: HttpClient) {}

  public getEvent(): Observable<any> {
    return this.http.get(`${EnviromentComponent.url}/${this.controller}`, {
      headers: this.headers,
    });
  }
}
