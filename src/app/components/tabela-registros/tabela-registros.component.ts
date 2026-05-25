import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Registro } from '../../pages/controle-financeiro/controle-financeiro.service';

@Component({
  selector: 'app-tabela-registros',
  standalone: true,
  imports: [CurrencyPipe, DatePipe], 
  template: `
    <table>
      <thead>
        <tr>
          <th>Data</th>
          <th>Descrição</th>
          <th>Valor</th>
          <th>Ação</th>
        </tr>
      </thead>
      <tbody>
        @for (reg of registros; track reg.id) {
          <tr>
            <td>{{ reg.data | date:'dd/MM/yyyy' }}</td>
            <td>{{ reg.descricao }}</td>
            <td>{{ reg.valor | currency:'BRL' }}</td>
            <td><button (click)="excluir.emit(reg.id)">Excluir</button></td>
          </tr>
        } @empty {
          <tr><td colspan="4">Nenhum lançamento encontrado.</td></tr>
        }
      </tbody>
    </table>
  `
})
export class TabelaRegistrosComponent {
  @Input() registros: Registro[] = [];
  @Output() excluir = new EventEmitter<string>();
}