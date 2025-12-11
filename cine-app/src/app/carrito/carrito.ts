    import { Component, inject } from '@angular/core';
    import { MatButtonModule } from '@angular/material/button';
    import { MatCardModule } from '@angular/material/card';
    import { ChangeDetectionStrategy } from '@angular/core';
    import { CommonModule, AsyncPipe } from '@angular/common';
    import { CarritoService } from '../service/carrito'; 
    import { FormsModule } from '@angular/forms';
    import { Observable } from 'rxjs';
    import { CarritoModel } from '../model/carrito.model'; 
    import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

    @Component({
      selector: 'app-carrito',
      imports: [MatButtonModule, MatCardModule, CommonModule, FormsModule, AsyncPipe , MatFormFieldModule, MatInputModule],
      templateUrl: './carrito.html',
      styleUrl: './carrito.css',
      changeDetection: ChangeDetectionStrategy.OnPush
    })

    export class Carrito{ 

      private carritoService = inject(CarritoService);


      carrito$: Observable<CarritoModel[]> = this.carritoService.getTodosLosItemsDelCarrito(); 

      mostrarInformacion: boolean = false;

      alternarVisibilidad() {
        this.mostrarInformacion = !this.mostrarInformacion;
      }

    eliminarItem(idItem: number | undefined): void {
        
        if (!idItem) {
        console.error("🚫 ERROR: El ID del ítem del carrito está vacío o no es válido. No se puede eliminar.");
        return;
        }
        
        console.log(`[1] Intentando eliminar ítem con ID: ${idItem}`); 

        this.carritoService.eliminarItemDelCarrito(idItem).subscribe({
        next: () => {
            console.log(`[2] ÉXITO: Ítem ${idItem} eliminado en el servidor.`);
            this.recargarCarrito(); 
        },
        error: (err) => {
            console.error(`[4] ERROR en la API al eliminar ítem ${idItem}:`, err);
        }
        });
    }

    nuevoItem: CarritoModel = {
        id_pelicula: 0, // Se llenará desde el formulario**
        pelicula: '', // El backend lo buscará
        nombreCliente: '', // Se llenará desde el formulario**
        precio: 0, // El backend lo buscará
      // Campos requeridos por la BD
      fk_id_usuario: 1, // ⚠️ Asigna el ID del usuario actual aquí (ej: 1, si está logueado)**
      fk_id_cartelera: 0, // Se llenará desde el formulario**
      
      // Campos necesarios para el formulario
      cantidad: 1, // Valor inicial
      // Los campos opcionales del modelo (precio, pelicula, nombreCliente) se pueden dejar fuera si el backend los busca
  };

agregarItemAlCarrito(): void {
    
    // ⚠️ Ahora la validación debe incluir fk_id_cartelera y fk_id_usuario
    if (!this.nuevoItem.fk_id_cartelera || this.nuevoItem.cantidad <= 0 || !this.nuevoItem.fk_id_usuario) {
        console.error("Faltan datos esenciales: ID Cartelera, Cantidad o ID Usuario.");
        return;
    }
    
    console.log("Añadiendo al carrito:", this.nuevoItem);

    this.carritoService.agregarItemAlCarrito(this.nuevoItem).subscribe({
// ... (mismos next y error)
      next: () => {
        console.log("ÉXITO: Ítem añadido al carrito.");
        this.recargarCarrito(); 
        
        // 🗑️ Limpiar el formulario
        this.nuevoItem = {
            id_pelicula: 0,
            pelicula: '',
            nombreCliente: '',
            precio: 0,
            fk_id_usuario: this.nuevoItem.fk_id_usuario, // Mantener el ID de usuario
            fk_id_cartelera: 0, 
            cantidad: 1 
        };
      },
      error: (err) => {
        console.error("ERROR al añadir ítem al carrito:", err); // Este es el error 500 que intentamos resolver
      }
    });
  }

  private recargarCarrito(): void {
      this.carrito$ = this.carritoService.getTodosLosItemsDelCarrito();
  }
}
