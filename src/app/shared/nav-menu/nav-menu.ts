import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'nav-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-menu.html',
  host: {
    class: 'surface-100 text-800 shadow-2 z-1 border-round-2xl m-3 block',
  },
})
export class NavMenu {}
