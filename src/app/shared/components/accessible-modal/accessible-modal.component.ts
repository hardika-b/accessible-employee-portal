import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-accessible-modal',
  templateUrl: './accessible-modal.component.html',
  styleUrls: ['./accessible-modal.component.scss']
})
export class AccessibleModalComponent implements OnInit, OnDestroy {
  @Input() isOpen = false;
  @Input() title = '';
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() closeOnEscape = true;
  @Input() closeOnBackdrop = true;
  
  @Output() close = new EventEmitter<void>();
  @Output() open = new EventEmitter<void>();

  private modalId = `modal-${Math.random().toString(36).substr(2, 9)}`;

  ngOnInit(): void {
    if (this.isOpen) {
      this.openModal();
    }
  }

  ngOnDestroy(): void {
    this.closeModal();
  }

  ngOnChanges(): void {
    if (this.isOpen) {
      this.openModal();
    } else {
      this.closeModal();
    }
  }

  private openModal(): void {
    document.body.style.overflow = 'hidden';
    this.focusModal();
    this.open.emit();
  }

  private closeModal(): void {
    document.body.style.overflow = '';
  }

  private focusModal(): void {
    setTimeout(() => {
      const modalElement = document.getElementById(this.modalId);
      if (modalElement) {
        modalElement.focus();
      }
    }, 100);
  }

  onClose(): void {
    this.isOpen = false;
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (this.closeOnBackdrop && event.target === event.currentTarget) {
      this.onClose();
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.closeOnEscape && event.key === 'Escape') {
      this.onClose();
    }
  }

  getModalClass(): string {
    const baseClass = 'modal-dialog';
    const sizeClass = this.size !== 'md' ? `modal-${this.size}` : '';
    return [baseClass, sizeClass].filter(Boolean).join(' ');
  }

  getModalId(): string {
    return this.modalId;
  }
}
