import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  Renderer2,
  RendererStyleFlags2,
  computed,
  effect,
  inject,
  signal,
  viewChild
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeResourceUrl, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { portfolioCategories } from './portfolio-categories';
import { publicationPlaceholderDescription, publicationProjects } from './publication-projects';
import { PublicationExitCountdown, publicationExitProgress, publicationScrollY, updatePublicationScrollEffects } from './publication-scroll-effects';
import { weddingStories } from './wedding-stories';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (category(); as currentCategory) {
      <section #galleryPage class="gallery-page" [class.publication-gallery-page]="isPublication()">
        @if (publication(); as project) {
          @for (image of project.images; track image; let index = $index) {
            <div class="publication-spread" [class.publication-exit-track]="index === project.images.length - 1">
              <article class="publication-showcase publication-sheet"
                [class.publication-sheet--reversed]="isReversedPublication() ? index % 2 === 0 : index % 2 === 1"
                [attr.aria-label]="'Fotografia ' + (index + 1) + ' z ' + project.images.length">
                <button
                  class="publication-stage publication-visual"
                  type="button"
                  [attr.aria-label]="'Zamknij katalog ' + currentCategory.name + ' i wróć do publikacji'"
                  (click)="returnToPublications()"
                  (pointerenter)="publicationCursorVisible.set(true)"
                  (pointerleave)="publicationCursorVisible.set(false)">
                  <img
                    [src]="image"
                    [alt]="currentCategory.name + ' — fotografia ' + (index + 1)"
                    [attr.fetchpriority]="index === 0 ? 'high' : 'auto'"
                    [attr.loading]="index < 2 ? 'eager' : 'lazy'"
                    decoding="async">
                  <span class="visually-hidden">Kliknij zdjęcie, aby zamknąć katalog i wrócić do listy publikacji.</span>
                </button>

                <aside class="publication-panel">
                  <div class="publication-panel-top">
                    <a class="publication-back" routerLink="/publikacje">
                      <span aria-hidden="true">←</span> Publikacje
                    </a>
                  </div>
                  <div class="publication-description">
                    <p>{{ project.description ?? placeholderDescription }}</p>
                    <p class="publication-photo-count">Zdjęcie {{ index + 1 }} / {{ project.images.length }}</p>
                    <a class="publication-original" [href]="project.sourceUrl" target="_blank" rel="noopener noreferrer">
                      Zobacz oryginalną publikację
                    </a>
                  </div>
                  <div class="publication-caption">
                    @if (index === 0) {
                      <h1 class="publication-name">{{ project.name }}</h1>
                    } @else {
                      <span class="publication-name">{{ project.name }}</span>
                    }
                    <span class="publication-number">{{ project.number }}</span>
                  </div>
                  @if (index === project.images.length - 1) {
                    <div class="publication-exit">
                      <p class="publication-exit-hint">
                        Przewiń dalej, aby wrócić do publikacji
                        <span aria-hidden="true">{{ publicationExitPercent() }}%</span>
                      </p>
                      <div class="publication-exit-meter" role="progressbar" aria-label="Powrót do listy publikacji"
                        aria-valuemin="0" aria-valuemax="100" [attr.aria-valuenow]="publicationExitPercent()">
                        <span [style.transform]="'scaleX(' + publicationExitPercent() / 100 + ')'"></span>
                      </div>
                      @if (publicationExitError()) {
                        <p role="alert">{{ publicationExitError() }}</p>
                      }
                    </div>
                  }
                </aside>
              </article>
            </div>
          }
        } @else {
          <div class="gallery-heading">
            <a class="back-link" routerLink="/" [fragment]="isWedding() ? 'sluby' : 'portfolio'">
              <span aria-hidden="true">←</span> Wszystkie kategorie
            </a>
            <p class="eyebrow">
              {{ currentCategory.number }} / {{ isWedding() ? 'Ślub' : 'Portfolio' }}
            </p>
            <h1>{{ currentCategory.name }}<span>.</span></h1>
            <div class="gallery-meta">
              <p>
                @if (currentCategory.videoEmbedUrl) {
                  Nagranie wideo
                } @else {
                  {{ currentCategory.images.length }} fotografii
                }
              </p>
              <a [href]="currentCategory.sourceUrl" target="_blank" rel="noopener noreferrer">
                Oryginalna galeria
              </a>
            </div>
          </div>

          @if (currentCategory.videoEmbedUrl) {
            <section class="video-section" aria-label="Nagranie lektorskie">
              <div class="video-frame">
                <iframe
                  [src]="safeVideoUrl()"
                  title="Nagranie lektorskie Mateusza Czecha"
                  loading="lazy"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowfullscreen
                  referrerpolicy="strict-origin-when-cross-origin">
                </iframe>
              </div>
              <a [href]="currentCategory.sourceUrl" target="_blank" rel="noopener noreferrer">
                Zobacz materiał na oryginalnej stronie
              </a>
            </section>
          } @else {
            <div class="photo-grid" [attr.aria-label]="'Galeria: ' + currentCategory.name">
              @for (image of currentCategory.images; track image; let index = $index) {
                <button
                  class="photo-card"
                  type="button"
                  [attr.aria-label]="'Powiększ zdjęcie ' + (index + 1) + ' z ' + currentCategory.images.length"
                  (click)="openPhoto(index)">
                  <img
                    [src]="image"
                    [alt]="currentCategory.name + ' — fotografia ' + (index + 1)"
                    [attr.loading]="index < 4 ? 'eager' : 'lazy'"
                    [attr.fetchpriority]="index === 0 ? 'high' : 'auto'"
                    decoding="async">
                  <span class="photo-index" aria-hidden="true">{{ (index + 1).toString().padStart(2, '0') }}</span>
                </button>
              }
            </div>
          }

          <nav class="gallery-pagination" aria-label="Przejdź do innej kategorii">
            @if (isWedding()) {
              @for (story of weddings; track story.slug) {
                <a [routerLink]="['/sluby', story.slug]" [class.is-current]="story.slug === currentCategory.slug">
                  <span>{{ story.number }}</span> {{ story.name }}
                </a>
              }
            } @else {
              @for (categoryLink of categories; track categoryLink.slug) {
                <a
                  [routerLink]="['/portfolio', categoryLink.slug]"
                  [class.is-current]="categoryLink.slug === currentCategory.slug">
                  <span>{{ categoryLink.number }}</span> {{ categoryLink.name }}
                </a>
              }
            }
          </nav>
        }
      </section>

      <dialog #lightbox class="lightbox" aria-label="Podgląd fotografii" (click)="closeOnBackdrop($event)" (close)="clearSelectedPhoto()" (keydown.arrowleft)="movePhoto(-1)" (keydown.arrowright)="movePhoto(1)">
        <button class="lightbox-close" type="button" aria-label="Zamknij podgląd" (click)="closeLightbox()">×</button>
        @if (selectedImage(); as image) {
          <button class="lightbox-control previous" type="button" aria-label="Poprzednie zdjęcie" (click)="movePhoto(-1)">←</button>
          <img [src]="image" [alt]="currentCategory.name + ' — powiększone zdjęcie'">
          <button class="lightbox-control next" type="button" aria-label="Następne zdjęcie" (click)="movePhoto(1)">→</button>
          <p>{{ (selectedIndex() ?? 0) + 1 }} / {{ currentCategory.images.length }}</p>
        }
      </dialog>
    } @else {
      <section class="gallery-missing">
        <p class="eyebrow">Nie znaleziono kategorii</p>
        <h1>Wróć do portfolio.</h1>
        <a routerLink="/" fragment="portfolio">Zobacz wszystkie kategorie</a>
      </section>
    }

    @if (isPublication()) {
      <div #publicationCursor class="publication-detail-cursor" [class.is-visible]="publicationCursorVisible()" aria-hidden="true">
        <span>ZAMKNIJ</span>
      </div>
    }
  `,
  styleUrls: ['./gallery.component.css', './publication-layout.css']
})
export class GalleryComponent implements AfterViewInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly renderer = inject(Renderer2);
  private readonly zone = inject(NgZone);
  private readonly lightbox = viewChild<ElementRef<HTMLDialogElement>>('lightbox');
  private readonly publicationCursor = viewChild<ElementRef<HTMLElement>>('publicationCursor');
  private readonly galleryPage = viewChild<ElementRef<HTMLElement>>('galleryPage');
  private removePointerListener?: () => void;
  private removeScrollListener?: () => void;
  private removeResizeListener?: () => void;
  private removeInteractionListeners: (() => void)[] = [];
  private resizeObserver?: ResizeObserver;
  private scrollFrame?: number;
  private lastScrollY = 0;
  private allowPublicationExit = false;
  private returningToPublications = false;
  private destroyed = false;
  private readonly publicationExitCountdown = new PublicationExitCountdown(() => this.returnToPublications());
  private headerHeight = 0;
  private reducedMotionQuery?: MediaQueryList;
  private prefersReducedMotion = false;
  private readonly onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
    this.prefersReducedMotion = event.matches;
    this.schedulePublicationScrollUpdate();
  };
  private readonly categorySlug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('category'))),
    { initialValue: this.route.snapshot.paramMap.get('category') }
  );

  readonly categories = portfolioCategories;
  readonly weddings = weddingStories;
  readonly placeholderDescription = publicationPlaceholderDescription;
  readonly publication = computed(() => publicationProjects.find(({ slug }) => slug === this.categorySlug()));
  readonly isReversedPublication = computed(() => (
    publicationProjects.findIndex(({ slug }) => slug === this.categorySlug()) % 2 === 1
  ));
  readonly category = computed(() => (
    portfolioCategories.find(({ slug }) => slug === this.categorySlug())
    ?? weddingStories.find(({ slug }) => slug === this.categorySlug())
    ?? publicationProjects.find(({ slug }) => slug === this.categorySlug())
  ));
  readonly isWedding = computed(() => weddingStories.some(({ slug }) => slug === this.categorySlug()));
  readonly isPublication = computed(() => publicationProjects.some(({ slug }) => slug === this.categorySlug()));
  readonly safeVideoUrl = computed<SafeResourceUrl | null>(() => {
    const url = this.category()?.videoEmbedUrl;
    return url ? this.sanitizer.bypassSecurityTrustResourceUrl(url) : null;
  });
  readonly publicationCursorVisible = signal(false);
  readonly publicationExitPercent = signal(0);
  readonly publicationExitError = signal('');
  readonly selectedIndex = signal<number | null>(null);
  readonly selectedImage = computed(() => {
    const index = this.selectedIndex();
    const currentCategory = this.category();
    return index === null || !currentCategory ? null : currentCategory.images[index] ?? null;
  });

  constructor() {
    effect(() => {
      const currentCategory = this.category();
      this.title.setTitle(currentCategory ? `${currentCategory.name} — Mateusz Czech` : 'Portfolio — Mateusz Czech');
      this.cancelPublicationExit();
      this.publicationExitPercent.set(0);
      this.publicationExitError.set('');
      this.returningToPublications = false;
      if (this.isPublication()) {
        this.lastScrollY = 0;
        window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
        this.schedulePublicationScrollUpdate();
      }
    });

    this.zone.runOutsideAngular(() => {
      this.removePointerListener = this.renderer.listen('document', 'pointermove', (event: PointerEvent) => {
        const cursor = this.publicationCursor()?.nativeElement;
        if (!cursor) {
          return;
        }
        this.renderer.setStyle(cursor, 'left', `${event.clientX}px`);
        this.renderer.setStyle(cursor, 'top', `${event.clientY}px`);
      });
    });
  }

  ngAfterViewInit(): void {
    if (this.isPublication()) {
      const header = document.querySelector<HTMLElement>('.site-header');
      const updateHeaderHeight = (): void => {
        this.allowPublicationExit = false;
        this.headerHeight = header?.getBoundingClientRect().height ?? 0;
        this.renderer.setStyle(
          document.documentElement,
          '--site-header-height',
          `${this.headerHeight}px`,
          RendererStyleFlags2.DashCase
        );
        this.schedulePublicationScrollUpdate();
      };
      this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.prefersReducedMotion = this.reducedMotionQuery.matches;
      this.reducedMotionQuery.addEventListener('change', this.onMotionPreferenceChange);
      updateHeaderHeight();
      this.resizeObserver = new ResizeObserver(updateHeaderHeight);
      if (header) {
        this.resizeObserver.observe(header);
      }
      const gallery = this.galleryPage()?.nativeElement;
      if (gallery) {
        this.resizeObserver.observe(gallery);
      }
      this.zone.runOutsideAngular(() => {
        this.removeScrollListener = this.renderer.listen('window', 'scroll', () => {
          const scrollY = publicationScrollY();
          const scrollingDown = scrollY > this.lastScrollY;
          if (scrollY < this.lastScrollY) {
            this.cancelPublicationExit();
          }
          this.lastScrollY = scrollY;
          this.schedulePublicationScrollUpdate(scrollingDown);
        });
        this.removeResizeListener = this.renderer.listen('window', 'resize', updateHeaderHeight);
        this.removeInteractionListeners = [
          this.renderer.listen('window', 'wheel', (event: WheelEvent) => {
            if (!event.ctrlKey && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
              if (event.deltaY < 0) {
                this.cancelPublicationExit();
              }
              this.schedulePublicationScrollUpdate(event.deltaY > 0);
            }
          }),
          this.renderer.listen('window', 'keydown', (event: KeyboardEvent) => {
            const scrollingDown = !event.defaultPrevented && (
              ['ArrowDown', 'PageDown', 'End'].includes(event.key) || (event.key === ' ' && !event.shiftKey)
            );
            if (['ArrowUp', 'PageUp', 'Home'].includes(event.key) || (event.key === ' ' && event.shiftKey)) {
              this.cancelPublicationExit();
            }
            this.schedulePublicationScrollUpdate(scrollingDown);
          })
        ];
      });
    }
    window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.cancelPublicationExit();
    this.removePointerListener?.();
    this.removeScrollListener?.();
    this.removeResizeListener?.();
    this.removeInteractionListeners.forEach((remove) => remove());
    this.resizeObserver?.disconnect();
    this.reducedMotionQuery?.removeEventListener('change', this.onMotionPreferenceChange);
    if (this.scrollFrame !== undefined) {
      window.cancelAnimationFrame(this.scrollFrame);
    }
    if (this.reducedMotionQuery) {
      this.renderer.removeStyle(document.documentElement, '--site-header-height', RendererStyleFlags2.DashCase);
    }
  }

  private schedulePublicationScrollUpdate(allowExit = false): void {
    this.allowPublicationExit ||= allowExit;
    if (this.scrollFrame !== undefined) {
      return;
    }
    this.scrollFrame = window.requestAnimationFrame(() => {
      this.scrollFrame = undefined;
      const gallery = this.galleryPage()?.nativeElement;
      if (gallery && this.isPublication()) {
        const track = gallery.querySelector<HTMLElement>('.publication-exit-track');
        const lastSheet = track?.querySelector<HTMLElement>('.publication-sheet');
        if (track && lastSheet) {
          this.renderer.setStyle(track, '--publication-exit-height', `${lastSheet.offsetHeight}px`, RendererStyleFlags2.DashCase);
          this.renderer.setStyle(
            track, '--publication-exit-top',
            `${Math.min(this.headerHeight, window.innerHeight - lastSheet.offsetHeight)}px`, RendererStyleFlags2.DashCase
          );
          const progress = publicationExitProgress(track, lastSheet, this.headerHeight);
          const percent = Math.round(progress * 100);
          this.publicationExitPercent.set(percent);
          this.renderer.setStyle(
            track, '--publication-exit-scale',
            String(this.prefersReducedMotion ? 1 : 1 + progress * 0.06), RendererStyleFlags2.DashCase
          );
          if (progress === 0) {
            this.publicationExitError.set('');
          }
          this.publicationExitCountdown.update(
            percent, this.allowPublicationExit, this.returningToPublications || !!this.publicationExitError()
          );
        }
        this.allowPublicationExit = false;
        updatePublicationScrollEffects(gallery, this.headerHeight, this.prefersReducedMotion, this.renderer);
      }
    });
  }

  returnToPublications(): void {
    if (this.returningToPublications) {
      return;
    }
    this.returningToPublications = true;
    this.cancelPublicationExit();
    this.zone.run(() => {
      try {
        void this.router.navigate(['/publikacje']).then((navigated) => {
          if (!navigated) {
            this.reportPublicationExitFailure('Navigation was cancelled.');
          }
        }, (error: unknown) => this.reportPublicationExitFailure(error));
      } catch (error: unknown) {
        this.reportPublicationExitFailure(error);
      }
    });
  }

  private cancelPublicationExit(): void {
    this.publicationExitCountdown.cancel();
    this.allowPublicationExit = false;
  }

  private reportPublicationExitFailure(error: unknown): void {
    console.error('Could not return to the publication list.', error);
    if (!this.destroyed) {
      this.returningToPublications = false;
      this.publicationExitError.set('Nie udało się wrócić automatycznie. Użyj linku „Publikacje”.');
    }
  }

  openPhoto(index: number): void {
    this.selectedIndex.set(index);
    this.lightbox()?.nativeElement.showModal();
  }

  closeLightbox(): void {
    this.lightbox()?.nativeElement.close();
  }

  closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.lightbox()?.nativeElement) {
      this.closeLightbox();
    }
  }

  clearSelectedPhoto(): void {
    this.selectedIndex.set(null);
  }

  movePhoto(direction: -1 | 1): void {
    const count = this.category()?.images.length ?? 0;
    const currentIndex = this.selectedIndex();
    if (currentIndex === null || count === 0) {
      return;
    }
    this.selectedIndex.set((currentIndex + direction + count) % count);
  }
}
