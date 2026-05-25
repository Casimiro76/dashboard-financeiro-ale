import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-resumo',
  standalone: true,
  imports: [CommonModule], 
  template: `
    <div class="summary-grid">
      <div class="card">Entradas: {{ entradas | currency:'BRL' }}</div>
      <div class="card">Saídas: {{ saidas | currency:'BRL' }}</div>
      <div class="card">Saldo: {{ saldo | currency:'BRL' }}</div>
    </div>

    <div class="projecao" [ngClass]="projecao.status">
      <h3>Status da Meta: {{ projecao.status }}</h3>
      <p>Limite Estimado: {{ projecao.tetoGastos | currency:'BRL' }}</p>
      <p>Saldo para a Meta: {{ projecao.saldoMeta | currency:'BRL' }}</p>
    </div>
  `,
  styles: [`
    .summary-grid { display: flex; gap: 15px; margin-bottom: 20px; }
    .card { padding: 15px; border: 1px solid #ddd; border-radius: 8px; flex: 1; background: #f9f9f9; }
    .projecao { padding: 20px; border-radius: 8px; border-left: 5px solid; }
    .Positiva { background-color: #e6ffed; border-color: #28a745; }
    .Alerta { background-color: #fff8e6; border-color: #ffc107; }
    .Negativa { background-color: #ffe6e6; border-color: #dc3545; }
  `]
})
export class ListaResumoComponent {
  // O SEGREDO ESTÁ AQUI: Estas linhas permitem o [entradas] e [saidas] no HTML pai
  @Input() entradas: number = 0;
  @Input() saidas: number = 0;
  @Input() saldo: number = 0;
  @Input() projecao: any = { status: 'Positiva', tetoGastos: 0, saldoMeta: 0 };
}