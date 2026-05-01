import { Injectable, Renderer2, RendererFactory2, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AccessibilityService {
  private renderer: Renderer2;
  private liveRegion: HTMLElement | null = null;
  private focusableElements: HTMLElement[] = [];
  private currentFocusIndex = 0;

  constructor(
    private rendererFactory: RendererFactory2,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.renderer = rendererFactory.createRenderer(null, null);
  }

  initializeAccessibility(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.createLiveRegion();
    this.setupKeyboardNavigation();
    this.setupFocusManagement();
    this.announcePageLoad();
  }

  private createLiveRegion(): void {
    if (this.liveRegion) return;

    this.liveRegion = this.renderer.createElement('div');
    this.renderer.setAttribute(this.liveRegion, 'aria-live', 'polite');
    this.renderer.setAttribute(this.liveRegion, 'aria-atomic', 'true');
    this.renderer.addClass(this.liveRegion, 'sr-only');
    this.renderer.appendChild(this.document.body, this.liveRegion);
  }

  private setupKeyboardNavigation(): void {
    this.renderer.listen('document', 'keydown', (event: KeyboardEvent) => {
      this.handleKeyboardNavigation(event);
    });
  }

  private setupFocusManagement(): void {
    this.renderer.listen('document', 'focusin', (event: FocusEvent) => {
      this.manageFocus(event.target as HTMLElement);
    });
  }

  private handleKeyboardNavigation(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Tab':
        this.handleTabNavigation(event);
        break;
      case 'Escape':
        this.handleEscapeKey(event);
        break;
      case 'Enter':
      case ' ':
        this.handleActivationKeys(event);
        break;
    }
  }

  private handleTabNavigation(event: KeyboardEvent): void {
    const focusableElements = this.getFocusableElements();
    
    if (focusableElements.length === 0) return;

    const currentIndex = focusableElements.indexOf(event.target as HTMLElement);
    let nextIndex = currentIndex;

    if (event.shiftKey) {
      nextIndex = currentIndex <= 0 ? focusableElements.length - 1 : currentIndex - 1;
    } else {
      nextIndex = currentIndex >= focusableElements.length - 1 ? 0 : currentIndex + 1;
    }

    if (nextIndex !== currentIndex) {
      event.preventDefault();
      focusableElements[nextIndex].focus();
    }
  }

  private handleEscapeKey(event: KeyboardEvent): void {
    const target = event.target as HTMLElement;
    const modal = target.closest('[role="dialog"], .modal');
    
    if (modal) {
      const closeButton = modal.querySelector('.btn-close, [data-dismiss="modal"]') as HTMLElement;
      if (closeButton) {
        closeButton.click();
      }
    }
  }

  private handleActivationKeys(event: KeyboardEvent): void {
    const target = event.target as HTMLElement;
    
    if (target.getAttribute('role') === 'button' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A') {
      if (event.key === ' ' && target.tagName !== 'INPUT') {
        event.preventDefault();
        target.click();
      }
    }
  }

  private manageFocus(element: HTMLElement): void {
    this.addFocusStyles(element);
    this.announceElementToScreenReader(element);
  }

  private addFocusStyles(element: HTMLElement): void {
    this.renderer.addClass(element, 'focus-visible');
    
    setTimeout(() => {
      this.renderer.removeClass(element, 'focus-visible');
    }, 100);
  }

  private announceElementToScreenReader(element: HTMLElement): void {
    const ariaLabel = element.getAttribute('aria-label');
    const title = element.getAttribute('title');
    const textContent = element.textContent?.trim();
    
    const announcement = ariaLabel || title || textContent || '';
    
    if (announcement) {
      this.announceToScreenReader(announcement);
    }
  }

  announceToScreenReader(message: string): void {
    if (!this.liveRegion || !isPlatformBrowser(this.platformId)) return;

    this.liveRegion.textContent = '';
    
    setTimeout(() => {
      if (this.liveRegion) {
        this.liveRegion.textContent = message;
      }
    }, 100);
  }

  announcePageLoad(): void {
    const pageTitle = this.document.title;
    const mainContent = this.document.querySelector('main');
    const mainHeading = mainContent?.querySelector('h1, h2, h3')?.textContent?.trim();
    
    const announcement = mainHeading || pageTitle || 'Page loaded';
    this.announceToScreenReader(announcement);
  }

  getFocusableElements(): HTMLElement[] {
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

    const elements = Array.from(this.document.querySelectorAll(selector)) as HTMLElement[];
    
    return elements.filter(element => {
      const style = window.getComputedStyle(element);
      return style.display !== 'none' && 
             style.visibility !== 'hidden' && 
             !element.hasAttribute('aria-hidden');
    });
  }

  manageFocusTrap(event: KeyboardEvent): void {
    const modal = this.document.querySelector('[role="dialog"].show, .modal.show') as HTMLElement;
    
    if (!modal) return;

    const focusableElements = this.getFocusableElements().filter(el => 
      modal.contains(el)
    );

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    const currentElement = event.target as HTMLElement;

    if (event.shiftKey && currentElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && currentElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  setFocus(element: HTMLElement): void {
    if (!element) return;

    setTimeout(() => {
      element.focus();
      this.announceToScreenReader(`Focused on ${element.textContent?.trim() || element.getAttribute('aria-label') || 'element'}`);
    }, 100);
  }

  removeFocus(): void {
    if (this.document.activeElement) {
      (this.document.activeElement as HTMLElement).blur();
    }
  }

  checkColorContrast(element: HTMLElement): { ratio: number; passes: boolean } {
    const style = window.getComputedStyle(element);
    const color = this.rgbToHex(style.color);
    const backgroundColor = this.rgbToHex(style.backgroundColor);
    
    const ratio = this.getContrastRatio(color, backgroundColor);
    const passes = ratio >= 4.5;
    
    return { ratio, passes };
  }

  private rgbToHex(rgb: string): string {
    const result = rgb.match(/\d+/g);
    if (!result) return '#000000';
    
    const r = parseInt(result[0]);
    const g = parseInt(result[1]);
    const b = parseInt(result[2]);
    
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  private getContrastRatio(hex1: string, hex2: string): number {
    const luminance1 = this.getLuminance(hex1);
    const luminance2 = this.getLuminance(hex2);
    
    const lighter = Math.max(luminance1, luminance2);
    const darker = Math.min(luminance1, luminance2);
    
    return (lighter + 0.05) / (darker + 0.05);
  }

  private getLuminance(hex: string): number {
    const rgb = parseInt(hex.slice(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = rgb & 0xff;
    
    const rsRGB = r / 255;
    const gsRGB = g / 255;
    const bsRGB = b / 255;
    
    const rLinear = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
    const gLinear = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
    const bLinear = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);
    
    return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
  }

  validateAriaAttributes(element: HTMLElement): { valid: boolean; issues: string[] } {
    const issues: string[] = [];
    const role = element.getAttribute('role');
    const label = element.getAttribute('aria-label') || element.getAttribute('aria-labelledby');
    
    if (role && !label) {
      issues.push(`Element with role "${role}" missing aria-label or aria-labelledby`);
    }
    
    if (element.tagName === 'BUTTON' && !element.textContent?.trim() && !label) {
      issues.push('Button missing accessible label');
    }
    
    if (element.tagName === 'INPUT' && element.type !== 'hidden' && !label && !element.getAttribute('placeholder')) {
      issues.push('Input missing accessible label');
    }
    
    return {
      valid: issues.length === 0,
      issues
    };
  }
}
