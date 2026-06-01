import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contenedor } from '../../../shared/contenedor/contenedor';

@Component({
  selector: 'cliente-no-encontrado',
  imports: [Contenedor],
  templateUrl: './cliente-no-encontrado.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClienteNoEncontrado {}
