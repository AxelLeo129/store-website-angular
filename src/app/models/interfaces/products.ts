/**
 * Interfaz que define un producto dentro del catálogo.
 * 
 * @property {string} category - Categoría a la que pertenece el producto (por ejemplo, "panadería", "pastelería").
 * @property {string} name - Nombre del producto.
 * @property {number} price - Precio del producto.
 * @property {string} [img] - (Opcional) Ruta o URL de la imagen representativa del producto.
 * @property {string} id - Id del producto
 */
export interface Product {
    category: string;
    name: string;
    price: number;
    img?: string;
    id: string;
    sliceImage?: string;
    currentImage?: string;
}