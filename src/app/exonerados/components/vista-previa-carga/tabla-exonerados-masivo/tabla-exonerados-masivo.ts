import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Exonerado } from '../../../interfaces/exonerado';

@Component({
  selector: 'tabla-exonerados-masivo',
  imports: [],
  templateUrl: './tabla-exonerados-masivo.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TablaExoneradosMasivo {
  exonerados = input.required<Exonerado[]>();
}
