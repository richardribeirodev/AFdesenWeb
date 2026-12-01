import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Transacao } from '../../models/transacao';
import { corDaCategoria } from '../../models/categorias';

@Component({
  selector: 'app-transacao-lista',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  template: `
    <h3>Movimentações</h3>

    @if (transacoes.length === 0) {
      <p>Nenhuma movimentação encontrada.</p>
    }

    <table>
      <thead>
        <tr>
          <th>Data</th>
          <th>Descrição</th>
          <th>Categoria</th>
          <th>Valor</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        @for (t of transacoes; track t._id) {
          <tr>
            <td>{{ t.data | date: 'dd/MM/yyyy' : 'UTC' }}</td>
            <td>{{ t.descricao }}</td>
            <td [style.color]="cor(t.categoria)"><b>{{ t.categoria }}</b></td>
            <td [class.receita]="t.tipo === 'receita'" [class.despesa]="t.tipo === 'despesa'">
              {{ t.tipo === 'despesa' ? '-' : '+' }} {{ t.valor | currency: 'BRL' }}
            </td>
            <td>
              <button (click)="editar.emit(t)">Editar</button>
              <button (click)="excluir.emit(t._id!)">Excluir</button>
            </td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class TransacaoListaComponent {
  @Input() transacoes: Transacao[] = [];
  @Output() editar = new EventEmitter<Transacao>();
  @Output() excluir = new EventEmitter<string>();

  // cor de cada categoria (definida em models/categorias.ts)
  cor = corDaCategoria;
}