import { type ComponentFixture, TestBed, type TestModuleMetadata } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AppDialogRefMock2, getTestBedConfig, newTestBedMetadata } from '@app/client-testing-unit';

import { AppFeatureAccessModal } from './feature-access.modal';

describe('AppFeatureAccessModal', () => {
  let component: AppFeatureAccessModal;
  let fixture: ComponentFixture<AppFeatureAccessModal>;

  const dialogDataMck = {
    feature: 'test',
  };

  const testBedMetadata: TestModuleMetadata = newTestBedMetadata({
    imports: [AppFeatureAccessModal],
    providers: [
      {
        provide: MatDialogRef,
        useClass: AppDialogRefMock2,
      },
      {
        provide: MAT_DIALOG_DATA,
        useValue: dialogDataMck,
      },
    ],
  });
  const testBedConfig: TestModuleMetadata = getTestBedConfig(testBedMetadata);

  beforeEach(async () => {
    await TestBed.configureTestingModule(testBedConfig).compileComponents();
    fixture = TestBed.createComponent(AppFeatureAccessModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should inject dialog data', () => {
    expect(component.data.feature).toEqual(dialogDataMck.feature);
  });
});
