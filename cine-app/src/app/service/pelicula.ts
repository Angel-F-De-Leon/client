import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PeliculaModel } from '../model/pelicula.model';

@Injectable({
  providedIn: 'root'
})
export class PeliculasService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3020/api/peliculas';
  
  getTodasLasPeliculas(): Observable<PeliculaModel[]> {
    return this.http.get<PeliculaModel[]>(this.apiUrl);
  }
  getPeliculaPorId(id: number): Observable<PeliculaModel> {
    return this.http.get<PeliculaModel>(`${this.apiUrl}/${id}`);
  }
  crearPelicula(pelicula: PeliculaModel): Observable<PeliculaModel> {
    return this.http.post<PeliculaModel>(this.apiUrl, pelicula);
  }
  uptatePelicula(id: number, pelicula: PeliculaModel): Observable<PeliculaModel> {
    return this.http.put<PeliculaModel>(`${this.apiUrl}/${id}`, pelicula);
  }
  deletePelicula(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
} 







