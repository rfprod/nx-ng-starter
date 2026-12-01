import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

interface IFeatureAccessModalData {
  feature: string;
}

@Component({
  selector: 'app-feature-access-modal',
  templateUrl: './feature-access.modal.html',
  styleUrls: ['./feature-access.modal.scss'],
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
})
export class AppFeatureAccessModal {
  public readonly ref = inject(MatDialogRef);

  public data = inject<IFeatureAccessModalData>(MAT_DIALOG_DATA);
}
