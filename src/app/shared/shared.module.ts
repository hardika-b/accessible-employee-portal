import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { SkipLinkComponent } from './components/skip-link/skip-link.component';
import { AccessibleButtonComponent } from './components/accessible-button/accessible-button.component';
import { AccessibleFormComponent } from './components/accessible-form/accessible-form.component';
import { AccessibleModalComponent } from './components/accessible-modal/accessible-modal.component';
import { AccessibleTableComponent } from './components/accessible-table/accessible-table.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { AlertComponent } from './components/alert/alert.component';

@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    SkipLinkComponent,
    AccessibleButtonComponent,
    AccessibleFormComponent,
    AccessibleModalComponent,
    AccessibleTableComponent,
    LoadingSpinnerComponent,
    AlertComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    HeaderComponent,
    FooterComponent,
    SkipLinkComponent,
    AccessibleButtonComponent,
    AccessibleFormComponent,
    AccessibleModalComponent,
    AccessibleTableComponent,
    LoadingSpinnerComponent,
    AlertComponent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class SharedModule { }
