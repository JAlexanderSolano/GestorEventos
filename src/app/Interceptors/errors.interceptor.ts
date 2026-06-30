import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpResponse,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { MessageService } from '../util/message/message.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private message: MessageService) {}
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      tap({
        next: (event: HttpEvent<any>) => {
          // Capturamos únicamente cuando la respuesta HTTP ya se completó con éxito
          if (event instanceof HttpResponse) {
            const body = event.body;

            // 1. Verificamos que exista el objeto 'result' en la respuesta
            if (body && body.result) {
              const result = body.result;

              // 2. Evaluamos si 'stateOperation' es falso
              if (result.stateOperation === false) {
                // 3. Verificamos que exista el array de errores y tenga elementos
                if (Array.isArray(result.errors) && result.errors.length > 0) {
                  // 4. Aplicamos el join con salto de línea (\n)
                  const mensajeDeError = result.errors.join('\n');

                  // 5. Lo mostramos en el alert
                  alert(mensajeDeError);
                  //this.message.ShowMessage('error', 'Error', mensajeDeError);
                }
              }
            }
          }
        },
      }),
    );
  }
}
