import { Component, signal } from '@angular/core';
import { BuscarCliente } from '../../components/buscar-cliente/buscar-cliente';
import { FormularioExonerado } from '../../components/formulario-exonerado/formulario-exonerado';

@Component({
  selector: 'app-individual',
  imports: [BuscarCliente, FormularioExonerado],
  templateUrl: './individual.html',
  host: {
    class: 'block fadein  animation-duration-1000  animation-ease-in-out',
  },
})
export class Individual {
  search() {
    this.clienteEncontrado.update((c) => !c);
  }
  clienteEncontrado = signal<boolean>(false);
}

export default Individual;
