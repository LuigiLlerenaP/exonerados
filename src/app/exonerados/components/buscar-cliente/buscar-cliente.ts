import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { Contenedor } from '../../../shared/contenedor/contenedor';
import { MensajeError } from '../../../shared/mensaje-error/mensaje-error';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  FormularioPatronesValidacion,
  FormularioUtilidades,
} from '../../../utils/formulario-utilidades';
import { Validaciones } from '../../../utils/validaciones-utilidades';

@Component({
  selector: 'buscar-cliente',
  imports: [Contenedor, MensajeError, ReactiveFormsModule],
  templateUrl: './buscar-cliente.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuscarCliente {
  protected onClickBuscarCliente = output<string>();
  private fb = inject(FormBuilder);
  protected formularioUtilidad = FormularioUtilidades;

  buscarCliente = this.fb.group({
    identificacion: [
      '',
      [
        Validators.required,
        Validators.pattern(FormularioPatronesValidacion.soloNumeros),
        Validaciones.validarNumerosRepetidos(),
        Validaciones.longitudIdentificacion(),
        Validaciones.validadorDeCedula(),
        Validaciones.validadorDeRuc(),
      ],
    ],
  });

  //Como signal el formulario  reactivo
  hayError(): boolean {
    return FormularioUtilidades.hayFielError(this.buscarCliente, 'identificacion');
  }

  mensajeError(): string {
    return FormularioUtilidades.obtenerCampoError(this.buscarCliente, 'identificacion') ?? '';
  }

  onSubmit() {
    if (this.buscarCliente.invalid) {
      this.buscarCliente.markAllAsTouched();
      return;
    }
    const { identificacion = '' } = this.buscarCliente.value;
    this.onClickBuscarCliente.emit(identificacion?.trim() ?? '');
    this.buscarCliente.reset();
  }
}
