import { Injectable, Provider } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Subject, timer } from 'rxjs';

export interface IAppDialogRefMockCloseEvent {
  action: string;
  data: unknown;
}

/**
 * Default MatDialogRef mock for behavior testing.
 */
@Injectable()
export class AppDialogRefMock {
  private readonly afterClosedSubject = new Subject<IAppDialogRefMockCloseEvent>();

  public close(event: IAppDialogRefMockCloseEvent = { action: 'close', data: {} }): boolean {
    this.afterClosedSubject.next(event);
    this.afterClosedSubject.complete();
    return true;
  }

  public hide(event?: IAppDialogRefMockCloseEvent): boolean {
    return true;
  }

  public updateSize(width?: string, height?: string): boolean {
    return true;
  }

  public afterClosed(): Subject<IAppDialogRefMockCloseEvent> {
    return this.afterClosedSubject;
  }
}

/**
 * DialogRef mock that closes itself after 1500 milliseconds.
 */
@Injectable()
export class AppDialogRefMock2 extends AppDialogRefMock {
  constructor() {
    super();
    const delay = 1500;
    void timer(delay).subscribe(() => this.close());
  }
}

export const dialogRefMockProvider: Provider = {
  provide: MatDialogRef,
  useClass: AppDialogRefMock,
};
