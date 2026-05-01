import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AccessibilityService } from '../../../core/services/accessibility.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @Input() isNavigationOpen = false;
  @Output() toggleNavigation = new EventEmitter<void>();
  @Output() keydown = new EventEmitter<KeyboardEvent>();

  currentUser$ = this.authService.currentUser$;

  constructor(
    private authService: AuthService,
    private router: Router,
    private accessibilityService: AccessibilityService
  ) {}

  ngOnInit(): void {
    this.setupKeyboardNavigation();
  }

  private setupKeyboardNavigation(): void {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Tab' && event.altKey) {
        event.preventDefault();
        this.toggleNavigation.emit();
      }
    });
  }

  onMenuButtonClick(): void {
    this.toggleNavigation.emit();
    this.accessibilityService.announceToScreenReader(
      this.isNavigationOpen ? 'Navigation menu opened' : 'Navigation menu closed'
    );
  }

  onNavigationLinkClick(route: string, label: string): void {
    this.router.navigate([route]);
    this.isNavigationOpen = false;
    this.accessibilityService.announceToScreenReader(`Navigated to ${label}`);
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
    this.accessibilityService.announceToScreenReader('Logged out successfully');
  }

  getUserDisplayName(): string {
    const user = this.authService.currentUser$.value;
    return user?.name || 'User';
  }

  getUserRole(): string {
    const user = this.authService.currentUser$.value;
    return user?.role || 'employee';
  }
}
