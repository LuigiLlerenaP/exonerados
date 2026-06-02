export interface Exonerado {
  identificacion: string;
  nombre: string;
  canal: string;
}

export interface RespuestaExonerados {
  lista: Exonerado[];
  totalRegistros?: number;
}

export const CANALES = {
  SMS: 'sms',
  EMAIL: 'email',
} as const satisfies Record<string, string>;

export type CanalValor = (typeof CANALES)[keyof typeof CANALES];
export type CanalNombre = keyof typeof CANALES;

export interface Canal {
  nombre: CanalNombre;
  valor: CanalValor;
}

export const CANALES_LIST: Canal[] = Object.entries(CANALES).map(([nombre, valor]) => ({
  nombre: nombre as CanalNombre,
  valor: valor as CanalValor,
}));
