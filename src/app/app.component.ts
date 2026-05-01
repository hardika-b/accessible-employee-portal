import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AccessibilityService } from './core/services/accessibility.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Accessible Employee Self-Service Portal';
  isNavigationOpen = false;

  constructor(
    private router: Router,
    private accessibilityService: AccessibilityService
  ) {}

  ngOnInit(): void {
    this.accessibilityService.initializeAccessibility();
    this.setupKeyboardNavigation();
  }

  private setupKeyboardNavigation(): void {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') {
        this.accessibilityService.manageFocusTrap(event);
      }
    });
  }

  toggleNavigation(): void {
    this.isNavigationOpen = !this.isNavigationOpen;
    this.accessibilityService.announceToScreenReader(
      this.isNavigationOpen ? 'Navigation opened' : 'Navigation closed'
    );
  }

  onNavigationKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.isNavigationOpen = false;
      this.accessibilityService.announceToScreenReader('Navigation closed');
    }
  }
}
