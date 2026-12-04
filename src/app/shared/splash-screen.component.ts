import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject, PLATFORM_ID, Renderer2, signal } from '@angular/core';
import { cvData } from '../cv-data';

@Component({
  selector: 'app-splash-screen',
  standalone: true,
  template: `
    @if (visible()) {
      <div class="splash-screen" aria-hidden="true">
        <div class="splash-content">
          <span class="splash-mark">K</span>
          <h1 class="splash-name" [attr.aria-label]="cvData.shortName">{{ cvData.shortName }}</h1>
          <span class="splash-rule"></span>
        </div>
      </div>
    }
  `
})
export class SplashScreenComponent {
  readonly cvData = cvData;
  readonly visible = signal(true);

  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly renderer = inject(Renderer2);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      if (this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.visible.set(false);
        return;
      }

      const body = this.document.body;
      this.renderer.addClass(body, 'splash-active');
      const timeoutId = setTimeout(() => {
        this.visible.set(false);
        this.renderer.removeClass(body, 'splash-active');
      }, 1600);

      this.destroyRef.onDestroy(() => {
        clearTimeout(timeoutId);
        this.renderer.removeClass(body, 'splash-active');
      });
    });
  }
}
