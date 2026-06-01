import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-paginacion',
  imports: [DecimalPipe],
  templateUrl: './paginacion.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Paginacion {
  paginaActual = input<number>(1);
  totalPaginas = input<number>(5);
  totalRegistros = input<number>(24);
  registrosPorPagina = input<number>(5);

  // Emitimos el evento cuando el usuario hace clic en un número o flecha
  onPaginaCambiada = output<number>();

  cambiarPagina(pagina: number) {
    if (pagina >= 1 && pagina <= this.totalPaginas() && pagina !== this.paginaActual()) {
      this.onPaginaCambiada.emit(pagina);
    }
  }

  get registroInicial(): number {
    return (this.paginaActual() - 1) * this.registrosPorPagina() + 1;
  }

  // Calcula cuál es el último registro de la página actual
  get registroFinal(): number {
    return Math.min(this.paginaActual() * this.registrosPorPagina(), this.totalRegistros());
  }

  // Único getter encargado de renderizar la botonera inteligente
  get paginasAMostrar(): (number | string)[] {
    const total = this.totalPaginas();
    const actual = this.paginaActual();

    // Si hay 7 o menos páginas, mostramos todas sin puntos suspensivos
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    // Si estamos cerca del inicio (ej. página 1, 2, 3 o 4)
    if (actual <= 4) {
      return [1, 2, 3, 4, 5, '...', total];
    }

    // Si estamos cerca del final (ej. en las últimas 4 páginas)
    if (actual >= total - 3) {
      return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
    }

    // Si estamos en el medio (ej. página 50 de 100)
    return [1, '...', actual - 1, actual, actual + 1, '...', total];
  }
}
