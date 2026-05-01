import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-accessible-form',
  templateUrl: './accessible-form.component.html',
  styleUrls: ['./accessible-form.component.scss']
})
export class AccessibleFormComponent {
  @Input() formTitle = '';
  @Input() formDescription = '';
  @Input() submitButtonText = 'Submit';
  @Input() cancelButtonText = 'Cancel';
  @Input() showCancelButton = true;
  @Input() loading = false;
  @Input() disabled = false;
  
  @Output() submit = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  onSubmit(): void {
    if (!this.loading && !this.disabled) {
      this.submit.emit();
    }
  }

  onCancel(): void {
    if (!this.loading && !this.disabled) {
      this.cancel.emit();
    }
  }

  getFormId(): string {
    return this.formTitle.toLowerCase().replace(/\s+/g, '-');
  }

  getDescriptionId(): string {
    return `${this.getFormId()}-description`;
  }
}
