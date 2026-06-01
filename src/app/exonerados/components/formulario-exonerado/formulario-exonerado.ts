import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contenedor } from '../../../shared/contenedor/contenedor';

@Component({
  selector: 'formulario-exonerado',
  imports: [Contenedor],
  templateUrl: './formulario-exonerado.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormularioExonerado {}
