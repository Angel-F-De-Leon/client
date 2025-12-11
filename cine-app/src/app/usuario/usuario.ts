import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { usuarioService } from '../service/usuario';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { UsuarioModel } from '../model/usuario.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-usuario',
  imports: [ MatButtonModule, MatCardModule, CommonModule, FormsModule, AsyncPipe , MatFormFieldModule, MatInputModule ],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Usuario {

  private usuarioService = inject(usuarioService);

  Usuario$: Observable<UsuarioModel[]> = this.usuarioService.getTodosLosUsuarios();

  mostrarInformacion: boolean = false;

  alternarVisibilidad() {
    this.mostrarInformacion = !this.mostrarInformacion;
  }
  
    eliminarItem(idusuario: number | undefined): void {
    
    if (!idusuario) {
      console.error("ID de usuario no proporcionado.");
      return; 
    }
    
    console.log(`[1] Intentando eliminar usuario con ID: ${idusuario}`); 

    // Llama al método del servicio para realizar el DELETE
    this.usuarioService.deleteUsuario(idusuario).subscribe({
      next: () => {
        console.log(`[2] ÉXITO: usuario ${idusuario} eliminada.`);
        this.recargarUsuario(); 
      },
      error: (err) => {
        console.error(`[3] ERROR al eliminar usuario ${idusuario}:`, err);
      }
    });
  }
    
  /**
   * Recarga la lista de usuarios después de una operación (eliminar, crear, etc.).
   */
nuevoUsuario: UsuarioModel = {
      id_usuario: 0, // El backend suele generar este ID
      nombre: '',
      correo: '',
      user: '',
      password: '',
      img: ''
  };
  crearNuevoUsuario(): void {
    
    // Opcional: Validación simple
    if (!this.nuevoUsuario.nombre || !this.nuevoUsuario.password) {
        console.error("Faltan datos esenciales.");
        return;
    }
    
    console.log("Enviando nuevo usuario:", this.nuevoUsuario);

    this.usuarioService.crearUsuario(this.nuevoUsuario).subscribe({
      next: (usuarioCreado) => {
        console.log("ÉXITO: Usuario creado:", usuarioCreado);
        this.recargarUsuario(); 
        
        // 🗑️ Limpiar el formulario:
        this.nuevoUsuario = {
            id_usuario: 0, 
            nombre: '',
            correo: '',
            user: '',
            password: '',
            img: ''
        };
      },
      error: (err) => {
        console.error("ERROR al crear usuario:", err);
      }
    });
  }

  private recargarUsuario(): void {
      this.Usuario$ = this.usuarioService.getTodosLosUsuarios();
  }
}

