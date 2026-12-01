import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { type ActivatedRouteSnapshot, provideRouter, UrlTree } from '@angular/router';
import { AppDialogRefMock2 } from '@app/client-testing-unit';
import { Store, StoreModule } from '@ngrx/store';
import { firstValueFrom, of } from 'rxjs';

import { featureAccessSelector } from '../../feature-access.selectors';
import { AppFeatureAccessGuard } from '../feature-access/feature-access.guard';

describe('AppFeatureAccessGuard', () => {
  let guard: AppFeatureAccessGuard;
  let store: Store;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [StoreModule.forRoot({})],
      providers: [
        provideRouter([]),
        {
          provide: MatDialog,
          useValue: {
            open: () => new AppDialogRefMock2(),
          },
        },
      ],
    });
    guard = TestBed.inject(AppFeatureAccessGuard);
    store = TestBed.inject(Store);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('canActivate should select `enable` state from store and return an url tree', async () => {
    const storeSelectSpy = vi.spyOn(store, 'select').mockImplementation(() => of(false));
    const route = { data: { feature: void 0 } } as unknown as ActivatedRouteSnapshot;
    const result = await firstValueFrom(guard.canActivate(route));
    expect(storeSelectSpy).toHaveBeenCalledWith(featureAccessSelector.enable);
    expect(result instanceof UrlTree).toBeTruthy();
  });

  it('canActivate should select `enable` state from store and return a boolean', async () => {
    const storeSelectSpy = vi.spyOn(store, 'select').mockImplementation(() => of(true));
    const route = { data: { feature: void 0 } } as unknown as ActivatedRouteSnapshot;
    const result = await firstValueFrom(guard.canActivate(route));
    expect(storeSelectSpy).toHaveBeenCalledWith(featureAccessSelector.enable);
    expect(typeof result === 'boolean').toBeTruthy();
  });

  it('canActivate should select `enableFeature` state from store and return an url tree', async () => {
    const storeSelectSpy = vi.spyOn(store, 'select').mockImplementation(() => of(false));
    const route = { data: { feature: 'test' } } as unknown as ActivatedRouteSnapshot;
    const result = await firstValueFrom(guard.canActivate(route));
    expect(storeSelectSpy).not.toHaveBeenCalledWith(featureAccessSelector.enable);
    expect(storeSelectSpy).toHaveBeenCalledTimes(1);
    expect(result instanceof UrlTree).toBeTruthy();
  });

  it('canActivate should select `enableFeature` state from store and return a boolean', async () => {
    const storeSelectSpy = vi.spyOn(store, 'select').mockImplementation(() => of(true));
    const route = { data: { feature: 'test' } } as unknown as ActivatedRouteSnapshot;
    const result = await firstValueFrom(guard.canActivate(route));
    expect(storeSelectSpy).not.toHaveBeenCalledWith(featureAccessSelector.enable);
    expect(storeSelectSpy).toHaveBeenCalledTimes(1);
    expect(typeof result === 'boolean').toBeTruthy();
  });
});
