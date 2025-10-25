import { Injectable } from '@angular/core';

export interface Tarefa {
  id: number;
  descricao: string;
  peso: number;
  prazo: Date
  concluida: boolean;
}

@Injectable({
  providedIn: 'root'
})

export class TarefaService {
  
  private _tarefa: Tarefa[] = [];


  listar(): Tarefa[] {
    return this._tarefa;
  }


  adicionar(l: Tarefa): void {
    this._tarefa.push(l);
  }

  remover(id: number): void {
    const i = this._tarefa.findIndex(l => l.id === id);
    if (i >= 0) this._tarefa.splice(i, 1);
  }

}
