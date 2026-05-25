import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Registro } from '../../pages/controle-financeiro/controle-financeiro.service';

@Component({
  selector: 'app-formulario-registro',
  standalone: true,
  imports: [FormsModule], 
  template: `
    <form (ngSubmit)="salvar()" class="form-container">
      <input type="text" [(ngModel)]="descricao" name="descricao" placeholder="Descrição" required>
      
      <select [(ngModel)]="tipo" name="tipo">
        <option value="Entrada">Entrada</option>
        <option value="Saída">Saída</option>
        <option value="Investimento">Investimento</option>
      </select>
      
      <input type="text" [(ngModel)]="categoria" name="categoria" placeholder="Categoria" required>
      <input type="date" [(ngModel)]="data" name="data" required>
      <input type="number" [(ngModel)]="valor" name="valor" placeholder="Valor" required>
      
      <button type="submit">Adicionar Lançamento</button>
      
      @if (erroData) {
        <span class="erro">{{ erroData }}</span>
      }
    </form>
  `,
  styles: [`.erro { color: red; font-size: 12px; margin-left: 10px; }`]
})
export class FormularioRegistroComponent {
  @Output() novoRegistro = new EventEmitter<Registro>();

  descricao = '';
  tipo: 'Entrada' | 'Saída' | 'Investimento' = 'Saída';
  categoria = '';
  data = '';
  valor: number | null = null;
  erroData = '';

  salvar() {
    if (this.descricao && this.categoria && this.data && this.valor) {
      this.novoRegistro.emit({
        id: crypto.randomUUID(),
        descricao: this.descricao,
        tipo: this.tipo,
        categoria: this.categoria,
        data: this.data,
        valor: Number(this.valor)
      });
      this.resetar();
    }
  }

  resetar() {
    this.descricao = '';
    this.valor = null;
    this.erroData = '';
  }
}