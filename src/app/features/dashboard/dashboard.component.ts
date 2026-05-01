import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { AccessibilityService } from '../../core/services/accessibility.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser$ = this.authService.currentUser$;
  isLoading = false;

  constructor(
    private authService: AuthService,
    private accessibilityService: AccessibilityService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.announcePageLoad();
  }

  private loadDashboardData(): void {
    this.isLoading = true;
    
    setTimeout(() => {
      this.isLoading = false;
      this.accessibilityService.announceToScreenReader('Dashboard loaded successfully');
    }, 1000);
  }

  private announcePageLoad(): void {
    this.accessibilityService.announceToScreenReader('Dashboard page loaded');
  }

  getUserDisplayName(): string {
    const user = this.authService.currentUser$.value;
    return user?.name || 'User';
  }

  getUserRole(): string {
    const user = this.authService.currentUser$.value;
    return user?.role || 'employee';
  }

  getWelcomeMessage(): string {
    const hour = new Date().getHours();
    const userName = this.getUserDisplayName();
    
    if (hour < 12) {
      return `Good morning, ${userName}!`;
    } else if (hour < 18) {
      return `Good afternoon, ${userName}!`;
    } else {
      return `Good evening, ${userName}!`;
    }
  }
}
