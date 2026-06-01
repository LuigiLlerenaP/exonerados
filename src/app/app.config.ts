import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Lara from '@primeuix/themes/lara';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: Lara,
        options: {
          // Esto apaga el modo oscuro automático y fuerza el tema claro
          darkModeSelector: false,

          // Opcional pero recomendado: Envuelve el CSS de PrimeNG en una capa
          // para evitar conflictos de especificidad con PrimeFlex o Tailwind
          cssLayer: {
            name: 'primeng',
            options: { prepend: true },
          },
        },
      },
    }),
  ],
};
