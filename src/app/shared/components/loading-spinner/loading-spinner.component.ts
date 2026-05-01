import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  templateUrl: './loading-spinner.component.html',
  styleUrls: ['./loading-spinner.component.scss']
})
export class LoadingSpinnerComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() variant: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'primary';
  @Input() message = '';
  @Input() centered = true;
  @Input() overlay = false;

  getSpinnerClass(): string {
    const classes = ['spinner-border'];
    
    if (this.size !== 'md') {
      classes.push(`spinner-border-${this.size}`);
    }
    
    classes.push(`text-${this.variant}`);
    
    return classes.join(' ');
  }

  getContainerClass(): string {
    const classes = [];
    
    if (this.centered) {
      classes.push('d-flex', 'justify-content-center', 'align-items-center');
    }
    
    if (this.overlay) {
      classes.push('loading-overlay');
    }
    
    return classes.join(' ');
  }

  getMessageClass(): string {
    const classes = ['ms-2'];
    
    if (this.size === 'sm') {
      classes.push('small');
    } else if (this.size === 'lg') {
      classes.push('h5');
    }
    
    return classes.join(' ');
  }
}
