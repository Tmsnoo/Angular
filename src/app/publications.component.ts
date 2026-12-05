import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  Renderer2,
  RendererStyleFlags2,
  signal,
  viewChild
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { publicationProjects } from './publication-projects';
import { PublicationExitCountdown, publicationExitProgress, publicationScrollY } from './publication-scroll-effects';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section id="publikacje" class="publications-page" aria-labelledby="publications-title">
      <header class="publications-heading">
        <a class="back-link" routerLink="/" fragment="publikacje">
          <span aria-hidden="true">←</span> Wszystkie kategorie
        </a>
        <p class="eyebrow">Portfolio / Publikacje</p>
        <h1 id="publications-title">Publikacje<span>.</span></h1>
        <p class="publications-intro">Wybrane historie muzyczne, sceniczne i redakcyjne.</p>
      </header>

      <nav class="publication-grid" aria-label="Projekty i publikacje">
        @for (project of projects; track project.slug; let index = $index) {
          <a
            class="publication-card publication-sheet"
            [id]="'publication-' + project.slug"
            [routerLink]="['/publikacje', project.slug]"
            [attr.aria-label]="'Otwórz publikację: ' + project.name"
            [style.--waterfall-index]="index"
            (pointerenter)="cursorVisible.set(true)"
            (pointerleave)="cursorVisible.set(false)">
            <span class="publication-image publication-visual">
              <img
                [src]="project.images[0]"
                [alt]="project.name"
                [attr.fetchpriority]="index === 0 ? 'high' : 'auto'"
                [attr.loading]="index < 2 ? 'eager' : 'lazy'"
                decoding="async">
            </span>
            <span class="publication-panel">
              <span class="publication-panel-top">Otwórz publikację</span>
              <span class="publication-caption">
                <span class="publication-name">{{ project.name }}</span>
                <span class="publication-number">{{ project.number }}</span>
              </span>
            </span>
          </a>
        }
      </nav>

      <div #contactTrack class="publication-contact-track">
        <section #contact id="publication-contact" class="publication-contact" aria-labelledby="publication-contact-title">
          <div>
            <p class="eyebrow">KONTAKT / WSPÓŁPRACA</p>
            <h2 id="publication-contact-title">Masz pomysł?<br><em>Porozmawiajmy.</em></h2>
            <p>Napisz kilka słów o swoim projekcie. Formularz przygotuje wiadomość w Twojej aplikacji pocztowej.</p>
            <a href="mailto:kontakt@mateuszczech.com">kontakt&#64;mateuszczech.com</a>
            <p class="publication-exit-hint">Przewiń dalej, aby wrócić na stronę główną</p>
            <a class="publication-home-link" routerLink="/">Strona główna</a>
            @if (contactExitError()) {
              <p role="alert">{{ contactExitError() }}</p>
            }
          </div>
          <form class="publication-contact-form" (submit)="sendContact($event)">
            <label>
              <span>Imię</span>
              <input name="name" autocomplete="name" required>
            </label>
            <label>
              <span>Adres e-mail</span>
              <input name="email" type="email" autocomplete="email" required>
            </label>
            <label class="message-field">
              <span>Wiadomość</span>
              <textarea name="message" rows="4" required></textarea>
            </label>
            <button type="submit">Przygotuj wiadomość</button>
            <p>Wiadomość wyślesz ze swojej domyślnej aplikacji pocztowej.</p>
          </form>
        </section>
      </div>
    </section>

    <div class="publication-progress" role="progressbar" aria-label="Postęp przewijania publikacji"
      aria-valuemin="0" aria-valuemax="100" [attr.aria-valuenow]="publicationListPercent()">
      <span>{{ publicationListPercent() }}%</span>
    </div>

    <div #cursor class="publication-cursor" [class.is-visible]="cursorVisible()" aria-hidden="true">
      <span>OTWÓRZ</span>
    </div>
  `,
  styleUrls: ['./publications.component.css', './publication-layout.css']
})
export class PublicationsComponent implements AfterViewInit, OnDestroy {
  readonly projects = publicationProjects;
  readonly cursorVisible = signal(false);
  readonly publicationListPercent = signal(0);
  readonly contactExitError = signal('');

  private readonly cursor = viewChild.required<ElementRef<HTMLElement>>('cursor');
  private readonly contactTrack = viewChild.required<ElementRef<HTMLElement>>('contactTrack');
  private readonly contact = viewChild.required<ElementRef<HTMLElement>>('contact');
  private scrollFrame?: number;
  private lastScrollY = 0;
  private allowContactExit = false;
  private readonly contactExitCountdown = new PublicationExitCountdown(() => this.returnHome());
  private returningHome = false;
  private destroyed = false;
  private removeScrollListener?: () => void;
  private removePointerListener?: () => void;
  private removeResizeListener?: () => void;
  private removeInteractionListeners: (() => void)[] = [];
  private resizeObserver?: ResizeObserver;
  private reducedMotionQuery?: MediaQueryList;
  private prefersReducedMotion = false;
  private headerHeight = 0;
  private readonly onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
    this.prefersReducedMotion = event.matches;
    this.scheduleScrollUpdate();
  };

  constructor(
    private readonly renderer: Renderer2,
    private readonly zone: NgZone,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  ngAfterViewInit(): void {
    const header = document.querySelector<HTMLElement>('.site-header');
    const updateHeaderHeight = (): void => {
      this.allowContactExit = false;
      this.headerHeight = header?.getBoundingClientRect().height ?? 0;
      this.renderer.setStyle(
        document.documentElement,
        '--site-header-height',
        `${this.headerHeight}px`,
        RendererStyleFlags2.DashCase
      );
      const contactHeight = this.contact().nativeElement.offsetHeight;
      this.renderer.setStyle(this.contactTrack().nativeElement, '--contact-height', `${contactHeight}px`, RendererStyleFlags2.DashCase);
      this.renderer.setStyle(
        this.contactTrack().nativeElement,
        '--contact-top',
        `${Math.min(this.headerHeight, window.innerHeight - contactHeight)}px`,
        RendererStyleFlags2.DashCase
      );
      this.lastScrollY = publicationScrollY();
      this.scheduleScrollUpdate();
    };

    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion = this.reducedMotionQuery.matches;
    this.reducedMotionQuery.addEventListener('change', this.onMotionPreferenceChange);
    updateHeaderHeight();
    const fragment = this.route.snapshot.fragment;
    if (fragment) {
      requestAnimationFrame(() => {
        const target = document.getElementById(fragment);
        if (target) {
          window.scrollTo({
            top: window.scrollY + target.getBoundingClientRect().top - this.headerHeight,
            behavior: 'instant'
          });
        } else {
          window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
        }
      });
    } else {
      window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
    }
    this.resizeObserver = new ResizeObserver(updateHeaderHeight);
    this.resizeObserver.observe(this.contact().nativeElement);
    if (header) {
      this.resizeObserver.observe(header);
    }

    this.zone.runOutsideAngular(() => {
      this.removeScrollListener = this.renderer.listen('window', 'scroll', () => {
        const scrollY = publicationScrollY();
        const scrollingDown = scrollY > this.lastScrollY;
        if (scrollY < this.lastScrollY) {
          this.cancelContactExit();
        }
        this.lastScrollY = scrollY;
        this.scheduleScrollUpdate(scrollingDown);
      });
      this.removeResizeListener = this.renderer.listen('window', 'resize', updateHeaderHeight);

      this.removeInteractionListeners = [
        this.renderer.listen('window', 'wheel', (event: WheelEvent) => {
          if (!event.ctrlKey && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
            if (event.deltaY < 0) {
              this.cancelContactExit();
            }
            this.scheduleScrollUpdate(event.deltaY > 0);
          }
        }),
        this.renderer.listen('window', 'keydown', (event: KeyboardEvent) => {
          const scrollingDown = !event.defaultPrevented && (
            ['ArrowDown', 'PageDown', 'End'].includes(event.key) || (event.key === ' ' && !event.shiftKey)
          );
          if (['ArrowUp', 'PageUp', 'Home'].includes(event.key) || (event.key === ' ' && event.shiftKey)) {
            this.cancelContactExit();
          }
          this.scheduleScrollUpdate(scrollingDown);
        }),
        ...['focusin', 'focusout', 'input'].map((type) => this.renderer.listen(
          this.contact().nativeElement, type, () => this.scheduleScrollUpdate()
        ))
      ];

      this.removePointerListener = this.renderer.listen('document', 'pointermove', (event: PointerEvent) => {
        this.renderer.setStyle(this.cursor().nativeElement, 'left', `${event.clientX}px`);
        this.renderer.setStyle(this.cursor().nativeElement, 'top', `${event.clientY}px`);
      });
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.renderer.removeStyle(document.documentElement, '--site-header-height', RendererStyleFlags2.DashCase);
    this.resizeObserver?.disconnect();
    this.reducedMotionQuery?.removeEventListener('change', this.onMotionPreferenceChange);
    this.removeScrollListener?.();
    this.removePointerListener?.();
    this.removeResizeListener?.();
    this.removeInteractionListeners.forEach((remove) => remove());
    this.cancelContactExit();
    if (this.scrollFrame !== undefined) {
      window.cancelAnimationFrame(this.scrollFrame);
    }
  }

  private scheduleScrollUpdate(allowContactExit = false): void {
    this.allowContactExit ||= allowContactExit;
    if (this.scrollFrame !== undefined) {
      return;
    }

    this.scrollFrame = window.requestAnimationFrame(() => {
      this.scrollFrame = undefined;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      this.publicationListPercent.set(
        maxScroll === 0 ? 0 : Math.round(publicationScrollY() / maxScroll * 100)
      );
      const allowExit = this.allowContactExit;
      this.allowContactExit = false;
      this.updateContactExit(allowExit);
    });
  }

  private updateContactExit(allowExit: boolean): void {
    const track = this.contactTrack().nativeElement;
    const contact = this.contact().nativeElement;
    const progress = publicationExitProgress(track, contact, this.headerHeight);
    const editing = !!document.activeElement?.closest('.publication-contact-form');
    const hasDraft = Array.from(contact.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea'))
      .some((field) => field.value.length > 0);
    const percent = Math.round(progress * 100);
    this.renderer.setStyle(
      contact,
      '--contact-scale',
      String(this.prefersReducedMotion || editing || hasDraft ? 1 : 1 + progress * 0.06),
      RendererStyleFlags2.DashCase
    );
    if (progress === 0) {
      this.contactExitError.set('');
    }
    if (percent < 100 || editing || hasDraft || this.contactExitError()) {
      this.cancelContactExit();
    } else {
      this.contactExitCountdown.update(percent, allowExit, this.returningHome);
    }
  }

  private cancelContactExit(): void {
    this.contactExitCountdown.cancel();
    this.allowContactExit = false;
  }

  private returnHome(): void {
    this.returningHome = true;
    this.zone.run(() => {
      try {
        void this.router.navigate(['/']).then((navigated) => {
          if (!navigated) {
            this.reportExitFailure('Navigation was cancelled.');
          } else if (this.router.url === '/') {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }
        }, (error: unknown) => this.reportExitFailure(error));
      } catch (error: unknown) {
        this.reportExitFailure(error);
      }
    });
  }

  private reportExitFailure(error: unknown): void {
    console.error('Could not return to the home page from publications.', error);
    if (!this.destroyed) {
      this.returningHome = false;
      this.contactExitError.set('Nie udało się wrócić automatycznie. Użyj linku „Strona główna”.');
    }
  }

  sendContact(event: SubmitEvent): void {
    event.preventDefault();

    const formData = new FormData(event.currentTarget as HTMLFormElement);
    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('email') ?? '');
    const message = String(formData.get('message') ?? '');
    const subject = encodeURIComponent(`Zapytanie ze strony portfolio — ${name}`);
    const body = encodeURIComponent(`Imię: ${name}\nE-mail: ${email}\n\nWiadomość:\n${message}`);

    window.location.href = `mailto:kontakt@mateuszczech.com?subject=${subject}&body=${body}`;
  }
}
