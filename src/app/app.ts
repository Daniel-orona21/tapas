import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  colores = [
    { nombre: 'AC', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'AM', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'AZ', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'BC', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'MO', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'NA', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'NG', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'RJ', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'RS', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'TR', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'VB', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null },
    { nombre: 'VL', v112: null, v200: null, v5000: null, pcs: [null], inventarioReal: null }
  ];

  trackByIndex(index: number): number {
    return index;
  }

  agregarPCS(color: any) {
    color.pcs.push(null);
  }

  eliminarPCS(color: any, index: number) {
    if (color.pcs.length > 1) {
      color.pcs.splice(index, 1);
    }
  }

  totalPCS(color: any): number {
    return color.pcs.reduce((acc: number, value: any) => {
      return acc + (Number(value) || 0);
    }, 0);
  }

  resultado112(color: any) {
    return (color.v112 || 0) * 112;
  }

  resultado200(color: any) {
    return (color.v200 || 0) * 200;
  }

  resultado5000(color: any) {
    return (color.v5000 || 0) * 5000;
  }

  total(color: any) {
    return this.resultado112(color) +
           this.resultado200(color) +
           this.resultado5000(color) +
           this.totalPCS(color);
  }

  diferencia(color: any): string {
    const diff = this.total(color) - (color.inventarioReal || 0);
    if (diff > 0) return `+${diff}`;
    return diff.toString();
  }

  calcularSugerencia(color: any): string | null {
    const diff = this.total(color) - (color.inventarioReal || 0);

    if (Math.abs(diff) < 30) return null;

    const absDiff = Math.abs(diff);
    let mejor: any = null;

    for (let b200 = 0; b200 <= Math.floor(absDiff / 200) + 1; b200++) {
      for (let b112 = 0; b112 <= Math.floor(absDiff / 112) + 1; b112++) {

        const total = b200 * 200 + b112 * 112;
        const restante = absDiff - total;
        const error = Math.abs(restante);

        if (!mejor || error < mejor.error) {
          mejor = {
            b200,
            b112,
            restante,
            error
          };
        }

        if (error === 0) break;
      }
    }

    if (!mejor) return null;

    const accion = diff > 0 ? 'Eliminar' : 'Agregar';

    let mensaje = `${accion} `;

    if (mejor.b200 > 0) mensaje += `${mejor.b200} bolsa(s) de 200 `;
    if (mejor.b112 > 0) mensaje += `${mejor.b112} bolsa(s) de 112 `;

    if (mejor.restante !== 0) {
      mensaje += `y ${Math.abs(mejor.restante)} tapa(s) sueltas`;
    }

    return mensaje.trim();
  }

}