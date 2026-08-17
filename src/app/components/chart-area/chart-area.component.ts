import {
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';

import { AreaChartOptions } from '../../interfaces';
import { ChartType } from '../../types/chart-type';
import { FsChartComponent } from '../chart';


@Component({
    selector: 'fs-chart-area',
    template: '',
    styleUrls: ['./chart-area.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
})
export class FsChartAreaComponent extends FsChartComponent {

  public type: ChartType = ChartType.AreaChart;

  @Input()
  declare public options: AreaChartOptions;

}
