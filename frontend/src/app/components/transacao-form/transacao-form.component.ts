import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Transacao } from '../../models/transacao';
import { LISTA_CATEGORIAS } from '../../models/categorias';

@Component({
  selector: 'app-transacao-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h3>{{ transacao._id ? 'Editar movimentação' : 'Nova movimentação' }}</h3>

    <form (ngSubmit)="enviar()" #f="ngForm">
      <input name="descricao" [(ngModel)]="transacao.descricao" placeholder="Descrição" required />

      <select name="tipo" [(ngModel)]="transacao.tipo" required>
        <option value="receita">Receita</option>
        <option value="despesa">Despesa</option>
      </select>

      <select name="categoria" [(ngModel)]="transacao.categoria" required>
        <option value="" disabled>Categoria</option>
        @for (c of categorias; track c) {
          <option [value]="c">{{ c }}</option>
        }
      </select>

      <input name="valor" type="number" step="0.01" min="0.01" [(ngModel)]="transacao.valor" placeholder="Valor" required />
      <input name="data" type="date" [(ngModel)]="transacao.data" required />

      <button type="submit" [disabled]="f.invalid">
        {{ transacao._id ? 'Atualizar' : 'Adicionar' }}
      </button>

      @if (transacao._id) {
        <button type="button" (click)="cancelar.emit()">Cancelar</button>
      }
    </form>
  `,
})
export class TransacaoFormComponent implements OnChanges {
  @Input() transacaoEditando: Transacao | null = null;
  @Output() salvar = new EventEmitter<Transacao>();
  @Output() cancelar = new EventEmitter<void>();

  categorias = LISTA_CATEGORIAS;
  transacao: Transacao = this.novaTransacao();


  ngOnChanges(): void {
    if (this.transacaoEditando) {
      this.transacao = {
        ...this.transacaoEditando,
        data: this.transacaoEditando.data.substring(0, 10),
      };
    } else {
      this.transacao = this.novaTransacao();
    }
  }

  enviar(): void {
    this.salvar.emit({ ...this.transacao });
    this.transacao = this.novaTransacao();
  }

  novaTransacao(): Transacao {
    return {
      descricao: '',
      tipo: 'despesa',
      categoria: '',
      valor: 0,
      data: new Date().toISOString().substring(0, 10),
    };
  }
}