import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { Contenedor } from '../../../shared/contenedor/contenedor';
import { Canal, CANALES_LIST } from '../../interfaces/exonerado';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MensajeError } from '../../../shared/mensaje-error/mensaje-error';
import { FormularioUtilidades } from '../../../utils/formulario-utilidades';

@Component({
  selector: 'formulario-exonerado',
  imports: [Contenedor, ReactiveFormsModule, MensajeError],
  templateUrl: './formulario-exonerado.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormularioExonerado {
  private fb = inject(FormBuilder);

  protected canalSeleccionado = output<string>();

  canales: Canal[] = CANALES_LIST;

  formularioExonerado = this.fb.group({
    canal: ['', Validators.required],
  });

  hayError(): boolean {
    const control = this.formularioExonerado.get('canal');
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  mensajeError(): string {
    return FormularioUtilidades.obtenerCampoError(this.formularioExonerado, 'canal') ?? '';
  }

  onSubmit() {
    if (this.formularioExonerado.invalid) {
      this.formularioExonerado.markAllAsTouched();
      return;
    }

    const canal = this.formularioExonerado.get('canal')?.value ?? '';

    this.canalSeleccionado.emit(canal);

    this.formularioExonerado.reset({ canal: '' });
  }
}
