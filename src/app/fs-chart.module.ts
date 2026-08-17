import { ModuleWithProviders, NgModule } from '@angular/core';

import {
  FsChartAreaComponent, FsChartBarComponent, FsChartColumnComponent,
  FsChartComponent, FsChartLineComponent,
} from './components';


@NgModule({
    imports: [
        FsChartComponent,
        FsChartAreaComponent,
        FsChartBarComponent,
        FsChartColumnComponent,
        FsChartLineComponent
    ],
    exports: [
        FsChartComponent,
        FsChartAreaComponent,
        FsChartColumnComponent,
        FsChartBarComponent,
        FsChartLineComponent,
    ],
})
export class FsChartModule {
  public static forRoot(): ModuleWithProviders<FsChartModule> {
    return {
      ngModule: FsChartModule,
    };
  }
}
