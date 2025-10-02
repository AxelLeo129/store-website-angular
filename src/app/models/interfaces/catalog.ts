/**
 * Interfaz para definir un catálogo de productos o categorías.
 *
 * @property {string} filter - Filtro asociado al catálogo, usado para buscar o clasificar elementos.
 * @property {string} name - Nombre visible del catálogo.
 * @property {number} order - Orden en el que debe aparecer el catálogo (menor valor, más arriba).
 * @property {string} [image] - (Opcional) Ruta o URL de la imagen representativa del catálogo.
 */
export interface Catalog {
    filter: string;
    name: string;
    order: number;
    image?: string;
    width?: string;
}
