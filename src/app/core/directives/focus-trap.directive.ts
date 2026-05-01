import { Directive, ElementRef, HostListener, Input, OnDestroy, OnInit } from '@angular/core';

@Directive({
  selector: '[appFocusTrap]'
})
export class FocusTrapDirective implements OnInit, OnDestroy {
  @Input() appFocusTrap: boolean = true;
  private focusableElements: HTMLElement[] = [];
  private firstFocusableElement: HTMLElement | null = null;
  private lastFocusableElement: HTMLElement | null = null;

  constructor(private elementRef: ElementRef) {}

  ngOnInit(): void {
    if (this.appFocusTrap) {
      this.updateFocusableElements();
      this.trapFocus();
    }
  }

  ngOnDestroy(): void {
    this.removeFocusTrap();
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.appFocusTrap) return;

    if (event.key === 'Tab') {
      this.handleTabKey(event);
    }
  }

  private updateFocusableElements(): void {
    const hostElement = this.elementRef.nativeElement;
    const selector = [
      'button:not([disabled])',
      'a[href]',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
      '[contenteditable="true"]',
      '[role="button"]:not([disabled])',
      '[role="link"]:not([disabled])',
      '[role="menuitem"]',
      '[role="option"]',
      '[role="tab"]'
    ].join(', ');

    this.focusableElements = Array.from(hostElement.querySelectorAll(selector)) as HTMLElement;
    
    this.focusableElements = this.focusableElements.filter(element => {
      const style = window.getComputedStyle(element);
      return style.display !== 'none' && 
             style.visibility !== 'hidden' && 
             !element.hasAttribute('aria-hidden');
    });

    this.firstFocusableElement = this.focusableElements[0] || null;
    this.lastFocusableElement = this.focusableElements[this.focusableElements.length - 1] || null;
  }

  private trapFocus(): void {
    if (this.firstFocusableElement) {
      setTimeout(() => {
        this.firstFocusableElement?.focus();
      }, 100);
    }
  }

  private removeFocusTrap(): void {
    const hostElement = this.elementRef.nativeElement;
    hostElement.removeEventListener('keydown', this.handleTabKey);
  }

  private handleTabKey(event: KeyboardEvent): void {
    if (this.focusableElements.length === 0) return;

    const currentElement = event.target as HTMLElement;
    const currentIndex = this.focusableElements.indexOf(currentElement);

    if (event.shiftKey) {
      if (currentIndex <= 0 || currentElement === this.firstFocusableElement) {
        event.preventDefault();
        this.lastFocusableElement?.focus();
      }
    } else {
      if (currentIndex >= this.focusableElements.length - 1 || currentElement === this.lastFocusableElement) {
        event.preventDefault();
        this.firstFocusableElement?.focus();
      }
    }
  }

  public refreshFocusableElements(): void {
    this.updateFocusableElements();
  }
}
