import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import type { IDashboardTableConfig } from '../../interfaces/table-config.interface';
import { ITableData } from '../../interfaces/table-data.interface';
import { AppTableBase } from '../_base/table/table.base';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class AppTableComponent<T = ITableData> extends AppTableBase<T> {
  @Input() public override set config(config: IDashboardTableConfig<T>) {
    super.config = config;
  }

  constructor() {
    super();
  }
}
