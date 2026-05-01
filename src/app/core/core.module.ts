import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { AccessibilityService } from './services/accessibility.service';
import { AuthService } from './services/auth.service';
import { ApiService } from './services/api.service';
import { AuthGuard } from './guards/auth.guard';
import { FocusTrapDirective } from './directives/focus-trap.directive';
import { AriaLiveDirective } from './directives/aria-live.directive';

@NgModule({
  declarations: [
    FocusTrapDirective,
    AriaLiveDirective
  ],
  imports: [
    CommonModule,
    HttpClientModule
  ],
  providers: [
    AccessibilityService,
    AuthService,
    ApiService,
    AuthGuard
  ]
})
export class CoreModule { }
