import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { EnviromentComponent } from '../../Enviroments/enviroment/enviroment.component';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private controller = 'Auth';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
  });
  constructor(private http: HttpClient) {}

  public Login(data: any): Observable<any> {
    return this.http.post<any>(
      `${EnviromentComponent.url}/${this.controller}/login`,
      data,
      {
        headers: this.headers,
      },
    );
  }
}
