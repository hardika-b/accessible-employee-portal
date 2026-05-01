import { Directive, Input, ElementRef, Renderer2, OnInit } from '@angular/core';

@Directive({
  selector: '[appAriaLive]'
})
export class AriaLiveDirective implements OnInit {
  @Input() appAriaLive: 'polite' | 'assertive' | 'off' = 'polite';
  @Input() appAriaAtomic: boolean = false;
  @Input() appAriaRelevant: 'additions' | 'removals' | 'text' | 'all' = 'additions text';

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.setupAriaLive();
  }

  private setupAriaLive(): void {
    const element = this.elementRef.nativeElement;

    this.renderer.setAttribute(element, 'aria-live', this.appAriaLive);
    this.renderer.setAttribute(element, 'aria-atomic', this.appAriaAtomic.toString());
    this.renderer.setAttribute(element, 'aria-relevant', this.appAriaRelevant);

    this.renderer.addClass(element, 'sr-only');
  }

  public announce(message: string): void {
    const element = this.elementRef.nativeElement;
    
    element.textContent = '';
    
    setTimeout(() => {
      element.textContent = message;
    }, 100);
  }
}
