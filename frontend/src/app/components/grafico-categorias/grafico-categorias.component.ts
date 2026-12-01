import { AfterViewInit, Component, ElementRef, Input, OnChanges, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { Transacao } from '../../models/transacao';
import { corDaCategoria } from '../../models/categorias';

Chart.register(...registerables);

@Component({
  selector: 'app-grafico-categorias',
  standalone: true,
  template: `
    <section class="grafico">
      <h2>Despesas por categoria</h2>
      <canvas #canvas></canvas>
    </section>
  `,
})
export class GraficoCategoriasComponent implements AfterViewInit, OnChanges {
  @Input() transacoes: Transacao[] = [];
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
  private grafico?: Chart;

  ngAfterViewInit(): void {
    this.desenhar();
  }

  ngOnChanges(): void {
    if (this.canvas) this.desenhar();
  }

  private desenhar(): void {
    const totais: Record<string, number> = {};
    for (const t of this.transacoes.filter((x) => x.tipo === 'despesa')) {
      totais[t.categoria] = (totais[t.categoria] ?? 0) + t.valor;
    }
    const labels = Object.keys(totais);

    this.grafico?.destroy();
    this.grafico = new Chart(this.canvas.nativeElement, {
      type: 'pie',
      data: {
        labels,
        datasets: [
          {
            data: labels.map((l) => totais[l]),
            backgroundColor: labels.map(corDaCategoria),
          },
        ],
      },
    });
  }
}