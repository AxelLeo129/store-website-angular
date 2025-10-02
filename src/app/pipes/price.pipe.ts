import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe personalizado para formatear precios a dos decimales (00.00).
 * 
 * Convierte un número o string a formato numérico con dos decimales.
 * Si el valor no es un número válido, retorna "0.00".
 * 
 * Ejemplo de uso:
 * ```html
 * {{ 25 | price }} <!-- Resultado: 25.00 -->
 * {{ '30.5' | price }} <!-- Resultado: 30.50 -->
 * ```
 */
@Pipe({
  name: 'price'
})
export class PricePipe implements PipeTransform {

  /**
   * Transforma el valor recibido en un string formateado a dos decimales.
   * 
   * @param value Valor numérico o string a formatear como precio.
   * @returns {string} El valor formateado con dos decimales o "0.00" si no es válido.
   */
  transform(value: number | string): string {
    const numberValue = typeof value === 'string' ? parseFloat(value) : value;

    if (isNaN(numberValue)) {
      return '0.00';
    }

    return numberValue.toFixed(2);
  }

}
