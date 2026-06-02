import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'mensaje-error',
  imports: [],
  templateUrl: './mensaje-error.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MensajeError {
  mensajeError = input.required<string>();

  mostrar = input<boolean, string | boolean>(false, {
    transform: (value: boolean | string) => (typeof value === 'string' ? value === '' : value),
  });
}
