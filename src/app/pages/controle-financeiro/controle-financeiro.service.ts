import { Injectable } from '@angular/core';

export interface Registro {
  id: string;
  descricao: string;
  tipo: 'Entrada' | 'Saída' | 'Investimento';
  categoria: string;
  data: string;
  valor: number;
}

export type PerfilConsumo = 'Conservador' | 'Moderado' | 'Arrojado';

@Injectable({
  providedIn: 'root'
})
export class ControleFinanceiroService {
  private readonly STORAGE_KEY = 'registros_financeiros';
  private readonly PERFIL_KEY = 'perfil_consumo';

  getRegistros(): Registro[] {
    const dados = localStorage.getItem(this.STORAGE_KEY);
    return dados ? JSON.parse(dados) : [];
  }

  salvarRegistro(registro: Registro): void {
    const registros = this.getRegistros();
    registros.push(registro);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(registros));
  }

  removerRegistro(id: string): void {
    const registros = this.getRegistros().filter(r => r.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(registros));
  }

  getPerfil(): PerfilConsumo {
    return (localStorage.getItem(this.PERFIL_KEY) as PerfilConsumo) || 'Conservador';
  }

  setPerfil(perfil: PerfilConsumo): void {
    localStorage.setItem(this.PERFIL_KEY, perfil);
  }
}