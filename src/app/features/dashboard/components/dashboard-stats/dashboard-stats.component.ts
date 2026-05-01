import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard-stats',
  templateUrl: './dashboard-stats.component.html',
  styleUrls: ['./dashboard-stats.component.scss']
})
export class DashboardStatsComponent implements OnInit {
  stats = [
    {
      title: 'Leave Balance',
      value: '15',
      unit: 'days',
      icon: 'bi-calendar-check',
      color: 'primary',
      trend: 'stable'
    },
    {
      title: 'Pending Requests',
      value: '2',
      unit: 'requests',
      icon: 'bi-clock-history',
      color: 'warning',
      trend: 'decreasing'
    },
    {
      title: 'Approved This Month',
      value: '3',
      unit: 'requests',
      icon: 'bi-check-circle',
      color: 'success',
      trend: 'increasing'
    },
    {
      title: 'Team Members',
      value: '12',
      unit: 'members',
      icon: 'bi-people',
      color: 'info',
      trend: 'stable'
    }
  ];

  constructor() {}

  ngOnInit(): void {}

  getStatColorClass(color: string): string {
    return `text-${color}`;
  }

  getStatBgColorClass(color: string): string {
    return `bg-${color}-subtle`;
  }

  getTrendIcon(trend: string): string {
    switch (trend) {
      case 'increasing':
        return 'bi-arrow-up';
      case 'decreasing':
        return 'bi-arrow-down';
      default:
        return 'bi-dash';
    }
  }

  getTrendColorClass(trend: string): string {
    switch (trend) {
      case 'increasing':
        return 'text-success';
      case 'decreasing':
        return 'text-danger';
      default:
        return 'text-muted';
    }
  }

  getTrendText(trend: string): string {
    switch (trend) {
      case 'increasing':
        return 'Increasing';
      case 'decreasing':
        return 'Decreasing';
      default:
        return 'Stable';
    }
  }

  trackByStat(index: number, stat: any): string {
    return stat.title;
  }
}
