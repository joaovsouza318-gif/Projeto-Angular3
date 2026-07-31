import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cidade } from './cidade';

@Component({
  selector: 'app-cidade-eleitor',
  imports: [FormsModule],
  templateUrl: './cidade-eleitor.html',
  styleUrl: './cidade-eleitor.css',
})

export class Cidades {
  lista_cidades: Cidade[] = [];
  nome_cidade: string = '';
  quantidade_eleitores: number = 0.0;
  status: boolean = false

  addCidade() {
    let cidade = new Cidade();
    cidade.idCidade = this.lista_cidades.length + 1;
    cidade.nomeC = this.nome_cidade;
    cidade.qtd_eleitores = this.quantidade_eleitores;

    this.lista_cidades.push(cidade);
    this.nome_cidade = '';
    this.quantidade_eleitores = 0;
  }

  limpar(){
    this.lista_cidades.length = 0
  }

  mudarStatus(){
    this.status = true

  }

}
