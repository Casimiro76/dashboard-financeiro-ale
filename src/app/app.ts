import { Component } from '@angular/core';
import { ControleFinanceiroComponent } from './pages/controle-financeiro/controle-financeiro.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ControleFinanceiroComponent],
  // O template chama o seletor que definiremos no componente pai
  template: `<app-controle-financeiro></app-controle-financeiro>`
})
export class AppComponent {}