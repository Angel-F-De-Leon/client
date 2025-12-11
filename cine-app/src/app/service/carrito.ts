import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CarritoModel } from '../model/carrito.model';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3020/api/carrito';
  
  getTodosLosItemsDelCarrito(): Observable<CarritoModel[]> {
    return this.http.get<CarritoModel[]>(this.apiUrl);
  }
  getItemDelCarritoPorId(id: number): Observable<CarritoModel> {
    return this.http.get<CarritoModel>(`${this.apiUrl}/${id}`);
  }
  agregarItemAlCarrito(item: CarritoModel): Observable<CarritoModel> {
        return this.http.post<CarritoModel>(this.apiUrl, item);
  }
  uptateItemDelCarrito(id: number, item: CarritoModel): Observable<CarritoModel> {
          return this.http.put<CarritoModel>(`${this.apiUrl}/${id}`, item);
     }        
  eliminarItemDelCarrito(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}