import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quick-actions',
  templateUrl: './quick-actions.component.html',
  styleUrls: ['./quick-actions.component.scss']
})
export class QuickActionsComponent implements OnInit {
  quickActions = [
    {
      title: 'Request Leave',
      description: 'Submit a new leave request',
      icon: 'bi-calendar-plus',
      color: 'primary',
      route: '/leave/request'
    },
    {
      title: 'Update Profile',
      description: 'Update your personal information',
      icon: 'bi-person-gear',
      color: 'secondary',
      route: '/profile'
    },
    {
      title: 'View Calendar',
      description: 'Check your schedule and holidays',
      icon: 'bi-calendar3',
      color: 'info',
      route: '/calendar'
    },
    {
      title: 'Documents',
      description: 'Manage your documents',
      icon: 'bi-file-earmark-text',
      color: 'success',
      route: '/documents'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {}

  onActionClick(action: any): void {
    this.router.navigate([action.route]);
  }

  getActionColorClass(color: string): string {
    return `text-${color}`;
  }

  getActionBgColorClass(color: string): string {
    return `bg-${color}-subtle`;
  }

  trackByAction(index: number, action: any): string {
    return action.title;
  }
}
