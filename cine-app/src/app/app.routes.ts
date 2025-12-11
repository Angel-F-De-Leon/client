import { Routes } from '@angular/router';
import { Peliculas } from './peliculas/peliculas';
import { Carrito } from './carrito/carrito';
import { Usuario } from './usuario/usuario';



export const routes: Routes = [
    {
        path: 'peliculas',
        component: Peliculas
    },
    {
        path: 'carrito',
        component: Carrito
    },
    {
        path: 'usuario',
        component: Usuario
    }
];
