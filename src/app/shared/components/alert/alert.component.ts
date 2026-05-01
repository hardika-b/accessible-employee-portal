import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss']
})
export class AlertComponent {
  @Input() variant: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'info';
  @Input() dismissible = false;
  @Input() show = true;
  @Input() ariaLive: 'polite' | 'assertive' | 'off' = 'polite';
  @Input() role: 'alert' | 'status' | 'none' = 'alert';
  
  @Output() close = new EventEmitter<void>();

  getAlertClass(): string {
    const classes = ['alert'];
    classes.push(`alert-${this.variant}`);
    
    if (this.dismissible) {
      classes.push('alert-dismissible');
    }
    
    return classes.join(' ');
  }

  getAriaLive(): string {
    return this.ariaLive;
  }

  getRole(): string {
    return this.role === 'none' ? null : this.role;
  }

  onClose(): void {
    this.show = false;
    this.close.emit();
  }

  getIconClass(): string {
    const iconMap = {
      primary: 'bi bi-info-circle-fill',
      secondary: 'bi bi-info-circle-fill',
      success: 'bi bi-check-circle-fill',
      danger: 'bi bi-exclamation-triangle-fill',
      warning: 'bi bi-exclamation-triangle-fill',
      info: 'bi bi-info-circle-fill',
      light: 'bi bi-info-circle-fill',
      dark: 'bi bi-info-circle-fill'
    };
    
    return iconMap[this.variant] || 'bi bi-info-circle-fill';
  }
}
