import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Resumo, Transacao } from './models/transacao';
import { LISTA_CATEGORIAS } from './models/categorias';
import { TransacaoService } from './services/transacao.service';
import { TransacaoFormComponent } from './components/transacao-form/transacao-form.component';
import { TransacaoListaComponent } from './components/transacao-lista/transacao-lista.component';
import { GraficoCategoriasComponent } from './components/grafico-categorias/grafico-categorias.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TransacaoFormComponent, TransacaoListaComponent, GraficoCategoriasComponent],
  template: `
    <h1>Gestor Financeiro Pessoal</h1>

    <div class="resumo">
      <div>Receitas: <b class="receita">{{ resumo.receitas | currency: 'BRL' }}</b></div>
      <div>Despesas: <b class="despesa">{{ resumo.despesas | currency: 'BRL' }}</b></div>
      <div>
        Saldo:
        <b [class.receita]="resumo.saldo >= 0" [class.despesa]="resumo.saldo < 0">
          {{ resumo.saldo | currency: 'BRL' }}
        </b>
      </div>
    </div>

    <app-transacao-form
      [transacaoEditando]="editando"
      (salvar)="salvar($event)"
      (cancelar)="editando = null">
    </app-transacao-form>

    <p>
      Filtrar por tipo:
      <select [(ngModel)]="filtroTipo" (change)="carregar()">
        <option value="">Todos</option>
        <option value="receita">Receitas</option>
        <option value="despesa">Despesas</option>
      </select>

      Categoria:
      <select [(ngModel)]="filtroCategoria" (change)="carregar()">
        <option value="">Todas</option>
        @for (c of categorias; track c) {
          <option [value]="c">{{ c }}</option>
        }
      </select>
    </p>

    @if (erro) {
      <p class="erro">{{ erro }}</p>
    }

    <app-transacao-lista
      [transacoes]="transacoes"
      (editar)="editando = $event"
      (excluir)="excluir($event)">
    </app-transacao-lista>

    <app-grafico-categorias [transacoes]="transacoes"></app-grafico-categorias>
  `,
})
export class AppComponent implements OnInit {
  transacoes: Transacao[] = [];
  resumo: Resumo = { receitas: 0, despesas: 0, saldo: 0 };
  categorias = LISTA_CATEGORIAS;
  filtroCategoria = '';
  filtroTipo = '';
  editando: Transacao | null = null;
  erro = '';

  constructor(private service: TransacaoService) {}

  ngOnInit(): void {
    this.carregar();
  }


  carregar(): void {
    this.service.listar(this.filtroCategoria, this.filtroTipo).subscribe({
      next: (dados) => {
        this.transacoes = dados;
        this.erro = '';
      },
      error: () => {
        this.erro = 'Não foi possível carregar os dados. A API está rodando?';
      },
    });

    this.service.resumo().subscribe((r) => {
      this.resumo = r;
    });
  }


  salvar(t: Transacao): void {
    const requisicao = t._id ? this.service.atualizar(t._id, t) : this.service.criar(t);

    requisicao.subscribe({
      next: () => {
        this.editando = null;
        this.carregar();
      },
      error: (e) => {
        this.erro = e.error?.erro ?? 'Erro ao salvar';
      },
    });
  }

  excluir(id: string): void {
    if (!confirm('Deseja excluir esta movimentação?')) return;
    this.service.remover(id).subscribe(() => this.carregar());
  }
}