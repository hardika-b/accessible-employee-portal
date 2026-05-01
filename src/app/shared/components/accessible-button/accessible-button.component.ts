import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-accessible-button',
  templateUrl: './accessible-button.component.html',
  styleUrls: ['./accessible-button.component.scss']
})
export class AccessibleButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() ariaLabel = '';
  @Input() ariaDescribedBy = '';
  @Output() click = new EventEmitter<MouseEvent>();

  getButtonClass(): string {
    const baseClass = 'btn';
    const variantClass = `btn-${this.variant}`;
    const sizeClass = this.size !== 'md' ? `btn-${this.size}` : '';
    const loadingClass = this.loading ? 'loading' : '';
    
    return [baseClass, variantClass, sizeClass, loadingClass].filter(Boolean).join(' ');
  }

  getAriaLabel(): string {
    return this.ariaLabel || (this.loading ? 'Loading, please wait' : '');
  }

  getTabIndex(): number {
    return this.disabled ? -1 : 0;
  }

  onClick(event: MouseEvent): void {
    if (!this.disabled && !this.loading) {
      this.click.emit(event);
    }
  }
}
