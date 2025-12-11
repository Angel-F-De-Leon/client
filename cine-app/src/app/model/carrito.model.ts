export interface CarritoModel {
    id_pelicula: number;
    pelicula: string;
    nombreCliente: string;
    precio: number;
    cantidad: number;
    fk_id_cartelera?: number;
    fk_id_usuario?: number;
}
