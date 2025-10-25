import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TarefaService } from '../tarefa-service';

@Component({
  selector: 'app-cadastrar-tarefa',
  imports: [],
  templateUrl: './cadastrar-tarefa.html',
  styleUrl: './cadastrar-tarefa.css',
})
export class CadastrarTarefa {

    descricao = '';
    peso: number | null = null;
    prazo: Date | null = null;
 
    constructor(private srv: TarefaService) {}
  
    salvar() {
      if (!this.descricao.trim() || !this.peso || !this.prazo) return;

      this.srv.adicionar({
        id: 0,
        descricao: this.descricao.trim(),
        peso: this.peso,
        prazo: this.prazo,
        concluida: false
      });

      this.descricao = '';
      this.peso = null;
      this.prazo = null;
    }
}