import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Registro {
  id: string;
  descricao: string;
  tipo: 'Entrada' | 'Saída';
  categoria: string;
  data: string;
  valor: number;
}

@Component({
  selector: 'app-controle-financeiro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './controle-financeiro.component.html',
  styleUrl: './controle-financeiro.component.css'
})
export class ControleFinanceiroComponent implements OnInit {
  registros: Registro[] = [];
  registrosFiltrados: Registro[] = [];
  
 
  descricao = '';
  tipo: 'Entrada' | 'Saída' = 'Saída';
  categoria = '';
  data = '';
  valor: number | null = null;

  
  filtroMes = (new Date().getMonth() + 1).toString().padStart(2, '0');
  filtroCategoria = '';
  perfil = 'Conservador';

  ngOnInit() {
    const dados = localStorage.getItem('financeiro_v21');
    if (dados) {
      this.registros = JSON.parse(dados);
    }
    this.aplicarFiltros();
  }

  adicionar() {
    if (this.descricao && this.valor && this.data) {
      const novo: Registro = {
        id: crypto.randomUUID(),
        descricao: this.descricao,
        tipo: this.tipo,
        categoria: this.categoria || 'Geral',
        data: this.data,
        valor: Number(this.valor)
      };
      this.registros.push(novo);
      this.salvarEAtualizar();
      this.limparForm();
    }
  }

  remover(id: string) {
    this.registros = this.registros.filter(r => r.id !== id);
    this.salvarEAtualizar();
  }

  aplicarFiltros() {
    this.registrosFiltrados = this.registros.filter(reg => {
      const mesRegistro = reg.data.split('-')[1];
      const condicaoMes = mesRegistro === this.filtroMes;
      const condicaoCat = this.filtroCategoria ? reg.categoria === this.filtroCategoria : true;
      return condicaoMes && condicaoCat;
    });
  }

  private salvarEAtualizar() {
    localStorage.setItem('financeiro_v21', JSON.stringify(this.registros));
    this.aplicarFiltros();
  }

  private limparForm() {
    this.descricao = '';
    this.valor = null;
    this.categoria = '';
  }

  
  get entradas() {
    return this.registrosFiltrados.filter(r => r.tipo === 'Entrada').reduce((s, r) => s + r.valor, 0);
  }

  get saidas() {
    return this.registrosFiltrados.filter(r => r.tipo === 'Saída').reduce((s, r) => s + r.valor, 0);
  }

  get saldo() {
    return this.entradas - this.saidas;
  }

  get projecao() {
    const limite = this.entradas * (this.perfil === 'Conservador' ? 0.5 : 0.7);
    return {
      status: this.saidas > limite ? 'Alerta' : 'Positiva',
      tetoGastos: limite,
      saldoMeta: limite - this.saidas
    };
  }
}