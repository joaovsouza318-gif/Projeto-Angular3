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
  quantidade_eleitores: number = 0;
  status: boolean = false;

  // Variável para controlar se estamos editando (guarda o ID) ou criando (null)
  idEditando: number | null = null;

  salvarCidade() {
    // 1. MODO EDIÇÃO: Atualiza a cidade existente no array
    if (this.idEditando !== null) {
      const cidadeExistente = this.lista_cidades.find(c => c.idCidade === this.idEditando);
      if (cidadeExistente) {
        cidadeExistente.nomeC = this.nome_cidade;
        cidadeExistente.qtd_eleitores = this.quantidade_eleitores;
      }
      this.idEditando = null; // Limpa o ID de edição após salvar
    } 
    // 2. MODO CRIAÇÃO: Adiciona uma nova cidade
    else {
      let cidade = new Cidade();
      cidade.idCidade = this.lista_cidades.length + 1;
      cidade.nomeC = this.nome_cidade;
      cidade.qtd_eleitores = this.quantidade_eleitores;

      this.lista_cidades.push(cidade);
    }

    // Limpa os campos do formulário
    this.limparFormulario();
  }

  // Preenche os campos do formulário e salva o ID para saber qual item atualizar
  editarCidade(cidade: Cidade) {
    this.idEditando = cidade.idCidade ?? null;
    this.nome_cidade = cidade.nomeC ?? '';
    this.quantidade_eleitores = cidade.qtd_eleitores ?? 0;
  }

  limparFormulario() {
    this.nome_cidade = '';
    this.quantidade_eleitores = 0;
    this.idEditando = null;
  }

  limpar() {
    this.lista_cidades = [];
    this.limparFormulario();
  }

  mudarStatus() {
    this.status = true;
  }

  excluirCidade(id?: number) {
    if (id === undefined) return;
    this.lista_cidades = this.lista_cidades.filter(c => c.idCidade !== id);
  }
}