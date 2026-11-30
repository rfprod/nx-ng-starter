import { signal } from '@angular/core';

import type { IDashboardTableConfig } from '../../../interfaces/table-config.interface';

/** Base class for table components. */
export abstract class AppTableBase<T> {
  /** Configuration of the table. */
  public set config(config: IDashboardTableConfig<T>) {
    this.columns$.set(config.columns);
    this.displayedColumns$.set(config.displayedColumns);
    this.dataSource$.set(config.data);
    this.options$.set(config.options);
  }

  /** All table columns. */
  public readonly columns$ = signal<IDashboardTableConfig<T>['columns']>([]);

  /** Displayed tale columns. */
  public readonly displayedColumns$ = signal(this.columns$().map(item => item.name));

  /** Table's data source. */
  public readonly dataSource$ = signal<typeof this.config.data>([]);

  /** Row menu options. */
  public readonly options$ = signal<IDashboardTableConfig<T>['options']>([]);

  /** Expanded table record. */
  public readonly expandedRecord$ = signal<T | null>(null);

  /**
   * Table column visibility change handler.
   * @param columns Colums configuration.
   */
  public columnVisibilityChange(columns: IDashboardTableConfig<T>['columns']) {
    const displayedColumns = columns.map(item => item.name);
    this.displayedColumns$.set(displayedColumns);
  }

  /**
   * Option selection handler.
   * @param value Menue option value.
   * @param record Relevant table record.
   */
  public optionSelected(value: string, record: T): void {
    switch (value) {
      case 'expand':
        this.expandedRecord$.set(this.isExpanded(record) ? null : record);
        break;
      default:
        break;
    }
  }

  /**
   * Checks whether the record is expanded.
   * @param record A table record.
   */
  public isExpanded(record: T): boolean {
    return this.expandedRecord$() === record;
  }
}
