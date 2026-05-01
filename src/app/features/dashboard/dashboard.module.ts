import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DashboardComponent } from './dashboard.component';
import { DashboardStatsComponent } from './components/dashboard-stats/dashboard-stats.component';
import { RecentActivityComponent } from './components/recent-activity/recent-activity.component';
import { QuickActionsComponent } from './components/quick-actions/quick-actions.component';
import { SharedModule } from '../../shared/shared.module';

const routes = [
  {
    path: '',
    component: DashboardComponent,
    data: {
      title: 'Dashboard',
      description: 'Employee dashboard with overview information'
    }
  }
];

@NgModule({
  declarations: [
    DashboardComponent,
    DashboardStatsComponent,
    RecentActivityComponent,
    QuickActionsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    SharedModule
  ]
})
export class DashboardModule { }
