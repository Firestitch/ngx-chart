import { ChartOptions } from './chart-options';

export
  interface AreaChartOptions
  extends Omit<google.visualization.AreaChartOptions, 'width'>, ChartOptions {}
