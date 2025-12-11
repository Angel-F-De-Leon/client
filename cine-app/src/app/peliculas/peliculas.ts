import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { PeliculasService } from '../service/pelicula';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { PeliculaModel } from '../model/pelicula.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-peliculas',
  imports: [MatButtonModule, MatCardModule, CommonModule, FormsModule, AsyncPipe , MatFormFieldModule, MatInputModule],
  templateUrl: './peliculas.html',
  styleUrl: './peliculas.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Peliculas {

  private peliculasService = inject(PeliculasService);

  peliculas$: Observable<PeliculaModel[]> = this.peliculasService.getTodasLasPeliculas(); 

  mostrarInformacion: boolean = false;

  alternarVisibilidad() {
    this.mostrarInformacion = !this.mostrarInformacion;
  }
  
    eliminarItem(idCartelera: number | undefined): void {
    
    if (!idCartelera) {
      console.error("ID de cartelera no proporcionado.");
      return; 
    }
    
    console.log(`[1] Intentando eliminar película con ID: ${idCartelera}`); 

    // Llama al método del servicio para realizar el DELETE
    this.peliculasService.deletePelicula(idCartelera).subscribe({
      next: () => {
        console.log(`[2] ÉXITO: Película ${idCartelera} eliminada.`);
        this.recargarPeliculas(); 
      },
      error: (err) => {
        console.error(`[3] ERROR al eliminar película ${idCartelera}:`, err);
      }
    });
  }
    
  /**
   * Recarga la lista de películas después de una operación (eliminar, crear, etc.).
   */
 
  nuevaPelicula: PeliculaModel = {
    id_cartelera: 0,
    nombre: '',
    cantidad: 0,
    genero: '',
    duracion: '',
    img: '',
    precio: 0,
    descripcion: ''
}

crearNuevaPelicula(): void {
    
    if (!this.nuevaPelicula.nombre) {
        console.error("Falta el nombre.");
        return;
    }
    
    this.peliculasService.crearPelicula(this.nuevaPelicula).subscribe({
      next: (peliculaCreada) => {
        console.log("Película creada:", peliculaCreada);
        this.recargarPeliculas(); 
        

        // Limpiar el formulario
        this.nuevaPelicula = {
            id_cartelera: 0,
            nombre: '',
            cantidad: 0,
            genero: '',
            duracion: '',
            img: '',
            precio: 0,
            descripcion: ''
        }
          },
      error: (err) => {
        console.error("ERROR al crear película:", err);
      }
    });
  }

  private recargarPeliculas(): void {
      this.peliculas$ = this.peliculasService.getTodasLasPeliculas();
  }
}

