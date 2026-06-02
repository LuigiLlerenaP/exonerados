import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class Validaciones {
  static validadorDeCedula(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const valor = control.value?.trim();

      if (!valor) {
        return null;
      }
      if (valor.length !== 10) return null;

      return this.esCedulaValida(valor) ? null : { cedulaInvalida: true };
    };
  }
  static validadorDeRuc(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const valor = control.value?.trim();

      if (!valor) return null;

      if (valor.length !== 13) return null;

      return this.esRucValido(valor) ? null : { rucInvalido: true };
    };
  }
  static longitudIdentificacion(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const valor = control.value?.trim();

      if (!valor) return null;

      if (valor.length !== 10 && valor.length !== 13) {
        return { longitudInvalida: true };
      }

      return null;
    };
  }
  static validarNumerosRepetidos(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const valor = control.value?.trim();

      if (!valor) return null;

      const todosIguales = /^(\d)\1+$/.test(valor);

      return todosIguales ? { numerosRepetidos: true } : null;
    };
  }

  private static esCedulaValida(valor: string): boolean {
    if (!/^\d{10}$/.test(valor)) {
      return false;
    }

    let suma = 0;

    for (let i = 0; i < 9; i++) {
      let num = Number(valor[i]);

      if (i % 2 === 0) {
        num *= 2;
        if (num > 9) num -= 9;
      }

      suma += num;
    }

    const decena = Math.ceil(suma / 10) * 10;
    const resultado = decena - suma;

    return resultado % 10 === Number(valor[9]);
  }

  private static esRucValido(valor: string): boolean {
    if (!/^\d{13}$/.test(valor)) return false;

    if (!valor.endsWith('001')) return false;

    const cedula = valor.substring(0, 10);

    return this.esCedulaValida(cedula);
  }
}
