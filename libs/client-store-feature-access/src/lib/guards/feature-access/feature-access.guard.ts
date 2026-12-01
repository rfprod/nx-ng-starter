import { inject, Injectable, NgZone } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { Store } from '@ngrx/store';
import { concatMap, first, from, map, Observable, of, tap } from 'rxjs';

import { AppFeatureAccessModal } from '../../components/feature-access.modal';
import { IFeatureAccessState } from '../../feature-access.interface';
import { featureAccessSelector } from '../../feature-access.selectors';

@Injectable({
  providedIn: 'root',
})
export class AppFeatureAccessGuard {
  readonly #router = inject(Router);

  readonly #store = inject(Store<IFeatureAccessState>);

  readonly #zone = inject(NgZone);

  readonly #dialog = inject(MatDialog);

  protected displayModal(config?: MatDialogConfig): Observable<void> {
    const promise = new Promise<void>(resolve => {
      this.#zone.run(() => {
        const ref = this.#dialog.open(AppFeatureAccessModal, config);
        void ref
          .afterClosed()
          .pipe(
            tap(() => {
              resolve(void 0);
            }),
          )
          .subscribe();
      });
    });
    return from(promise);
  }

  public canActivate(route: ActivatedRouteSnapshot): Observable<boolean | UrlTree> {
    const feature: string | undefined = (route.data as { feature?: string }).feature;
    const featureSelector =
      typeof feature === 'undefined' || feature === '' ? featureAccessSelector.enable : featureAccessSelector.enableFeature(feature);
    return this.#store.select(featureSelector).pipe(
      first(),
      concatMap(enable => {
        return enable
          ? of(enable)
          : this.displayModal({
              data: { feature },
            }).pipe(map(() => this.#router.createUrlTree([''])));
      }),
    );
  }
}
