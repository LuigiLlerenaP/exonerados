import { FormGroup } from '@angular/forms';
import { ValidationErrors } from '@angular/forms';

export class FormularioPatronesValidacion {
  static readonly soloNumeros = /^\d+$/;
}

//  Catálogo de mensajes
const ValidacionesFormulario = [
  {
    pattern: FormularioPatronesValidacion.soloNumeros,
    mensaje: 'Solo se permiten números.',
  },
];

//  Mapeo de errores → función
const ErroresBaseFormulario: Record<string, (e: ValidationErrors) => string> = {
  pattern: (e) => obtenerMensajePatron(e),
  required: () => 'Este campo es obligatorio.',
  minlength: (e) => `Mínimo ${e['minlength'].requiredLength} caracteres.`,
  maxlength: (e) => `Máximo ${e['maxlength'].requiredLength} caracteres.`,
  cedulaInvalida: () => 'La cédula no es válida',
  rucInvalido: () => 'El RUC no es válido.',
  longitudInvalida: () => 'Debe tener 10 dígitos (cédula) o 13 (RUC).',
  numerosRepetidos: () => 'La identificación no es válida.',
};

//  Resolver mensaje de patrón
const obtenerMensajePatron = (errores: ValidationErrors): string => {
  const requerido = errores['pattern']?.requiredPattern;
  const entry = ValidacionesFormulario.find((v) => v.pattern.toString() === requerido);
  return entry?.mensaje ?? 'El formato es inválido';
};

export class FormularioUtilidades {
  // Verifica si un campo tiene error y ya ha sido interactuado por el usuario
  // (dirty: modificado, touched: tocado)
  static hayFielError(formulario: FormGroup, nombreCampo: string): boolean {
    const control = formulario.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  //  Obtiene el mensaje de error del campo si existe
  static obtenerCampoError(formulario: FormGroup, nombreCampo: string): string | undefined {
    const control = formulario.get(nombreCampo);

    // Si no existe el control o no tiene errores, no se muestra nada
    if (!control || !control.errors) return undefined;

    return this.obtenerTextoErrores(control.errors);
  }

  // Recorre los errores del control y devuelve el primer mensaje reconocido
  private static obtenerTextoErrores(errores: ValidationErrors): string | undefined {
    for (const key of Object.keys(errores)) {
      const manejador = ErroresBaseFormulario[key];

      // Si no hay manejador para ese error, lo ignora
      if (!manejador) {
        continue;
      }

      // Ejecuta la función asociada al error y devuelve el mensaje
      return manejador(errores);
    }

    // Mensaje por defecto si no se reconoce el error
    return 'Error desconocido';
  }
}
