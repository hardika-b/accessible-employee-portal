import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-recent-activity',
  templateUrl: './recent-activity.component.html',
  styleUrls: ['./recent-activity.component.scss']
})
export class RecentActivityComponent implements OnInit {
  activities = [
    {
      id: 1,
      type: 'leave_request',
      title: 'Leave Request Submitted',
      description: 'Annual leave request for Dec 15-17, 2023',
      timestamp: '2 hours ago',
      status: 'pending',
      icon: 'bi-calendar-plus'
    },
    {
      id: 2,
      type: 'profile_update',
      title: 'Profile Updated',
      description: 'Contact information updated',
      timestamp: '1 day ago',
      status: 'completed',
      icon: 'bi-person-check'
    },
    {
      id: 3,
      type: 'leave_approved',
      title: 'Leave Approved',
      description: 'Sick leave for Nov 28, 2023 approved',
      timestamp: '3 days ago',
      status: 'completed',
      icon: 'bi-check-circle'
    },
    {
      id: 4,
      type: 'document_uploaded',
      title: 'Document Uploaded',
      description: 'Medical certificate uploaded',
      timestamp: '1 week ago',
      status: 'completed',
      icon: 'bi-file-earmark-plus'
    }
  ];

  constructor() {}

  ngOnInit(): void {}

  getActivityStatusClass(status: string): string {
    switch (status) {
      case 'pending':
        return 'text-warning';
      case 'completed':
        return 'text-success';
      case 'rejected':
        return 'text-danger';
      default:
        return 'text-muted';
    }
  }

  getActivityStatusText(status: string): string {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'completed':
        return 'Completed';
      case 'rejected':
        return 'Rejected';
      default:
        return 'Unknown';
    }
  }

  getActivityIconClass(type: string): string {
    return this.activities.find(a => a.type === type)?.icon || 'bi-info-circle';
  }

  trackByActivity(index: number, activity: any): number {
    return activity.id;
  }
}
