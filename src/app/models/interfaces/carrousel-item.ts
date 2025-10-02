import { CorrouselType } from "../types/carrousel";

/**
 * Representa un producto dentro del carrusel.
 */
export interface CarrouselItem {
    id: string;
    name: string;
    image: string;
    type: CorrouselType;
    favorite?: boolean;
}