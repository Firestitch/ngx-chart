import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BarChartOptions, ChartType, FsChartComponent } from '@firestitch/chart';


@Component({
  selector: 'app-chart-ready',
  templateUrl: './chart-ready.component.html',
  styleUrls: ['./chart-ready.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    FsChartComponent,
    AsyncPipe,
  ],
})
export class ChartReadyComponent {

  public chartType = ChartType.PieChart;

  public data = [
    ['Credit card', 8136000],
    ['Bank account', 3470000],
    ['Other', 2244000],
  ];

  public columns = ['Method', 'Collected'];

  public options: BarChartOptions = {
    title: 'Payments by method',
    height: 300,
    legend: 'none',
    colors: [
      '#00a99d',
      '#1c4e63',
      '#f5a623',
    ],
  };

  public legend = [
    { color: '#00a99d', text: 'Credit card' },
    { color: '#1c4e63', text: 'Bank account' },
    { color: '#f5a623', text: 'Other' },
  ];

  public readyFired = false;

  public onReady(): void {
    this.readyFired = true;
  }

}
