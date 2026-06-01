export interface Exonerado {
  identificacion: string;
  nombre: string;
  canal: string;
}

export interface RespuestaExonerados {
  lista: Exonerado[];
  totalRegistros?: number;
}
