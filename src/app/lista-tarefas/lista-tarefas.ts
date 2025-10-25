import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TarefaService } from '../tarefa-service';
import { Tarefa } from '../tarefa-service';

@Component({
  selector: 'app-lista-tarefas',
  imports: [],
  templateUrl: './lista-tarefas.html',
  styleUrl: './lista-tarefas.css',
})
export class ListaTarefas {

  tarefa: Tarefa[] = [];

  constructor(private srv: TarefaService) {
    this.tarefa = this.srv.listar();
  }

  remover(id: number) {
    this.srv.remover(id);
  }

}
