import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contenedor } from '../../../shared/contenedor/contenedor';

@Component({
  selector: 'buscar-cliente',
  imports: [Contenedor],
  templateUrl: './buscar-cliente.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuscarCliente {
hayError() {
 return false;
}
}
