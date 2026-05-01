import { Component, OnInit, Renderer2, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-skip-link',
  templateUrl: './skip-link.component.html',
  styleUrls: ['./skip-link.component.scss']
})
export class SkipLinkComponent implements OnInit {
  constructor(
    private renderer: Renderer2,
    private elementRef: ElementRef,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.setupSkipLink();
  }

  private setupSkipLink(): void {
    const skipLink = this.elementRef.nativeElement.querySelector('.skip-to-main');
    if (skipLink) {
      this.renderer.listen(skipLink, 'click', (event: Event) => {
        event.preventDefault();
        this.focusMainContent();
      });
    }
  }

  private focusMainContent(): void {
    const mainContent = document.querySelector('#main-content') as HTMLElement;
    if (mainContent) {
      mainContent.focus();
      mainContent.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
