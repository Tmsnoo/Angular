import { Renderer2, RendererStyleFlags2 } from '@angular/core';

export function publicationScrollY(): number {
  // Safari's elastic overscroll is not a change of scroll direction.
  const maximum = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  return Math.min(maximum, Math.max(0, window.scrollY));
}

export function publicationExitProgress(track: HTMLElement, sheet: HTMLElement, headerHeight: number): number {
  const stickyTop = Math.min(headerHeight, window.innerHeight - sheet.offsetHeight);
  const distance = track.offsetHeight - sheet.offsetHeight;
  return Math.min(1, Math.max(0, (stickyTop - track.getBoundingClientRect().top) / Math.max(1, distance)));
}

export class PublicationExitCountdown {
  private timer?: number;

  constructor(private readonly onComplete: () => void) {}

  update(percent: number, allowExit: boolean, blocked: boolean): void {
    if (percent < 100 || blocked) {
      this.cancel();
    } else if (allowExit && this.timer === undefined) {
      // Further downward scrolling must not restart a completed exit.
      this.timer = window.setTimeout(() => {
        this.timer = undefined;
        this.onComplete();
      }, 350);
    }
  }

  cancel(): void {
    window.clearTimeout(this.timer);
    this.timer = undefined;
  }
}

export function updatePublicationScrollEffects(
  container: HTMLElement,
  headerHeight: number,
  prefersReducedMotion: boolean,
  renderer: Renderer2
): void {
  const sheets = container.querySelectorAll<HTMLElement>('.publication-sheet');
  const positions = Array.from(sheets, (sheet) => {
    const rect = sheet.getBoundingClientRect();
    const progress = prefersReducedMotion
      ? 0
      : Math.min(1, Math.max(-1, (headerHeight - rect.top) / rect.height));
    return { sheet, progress, height: rect.height };
  });
  positions.forEach(({ sheet, progress, height }) => {
    renderer.setStyle(sheet, '--parallax-y', `${progress * height * 0.4}px`, RendererStyleFlags2.DashCase);
    renderer.setStyle(sheet, '--title-blur', `${Math.abs(progress) * 4}px`, RendererStyleFlags2.DashCase);
    renderer.setStyle(sheet, '--title-y', `${progress * 24}px`, RendererStyleFlags2.DashCase);
  });
}
