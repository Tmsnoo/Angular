import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { portfolioCategories } from './portfolio-categories';
import { publicationProjects } from './publication-projects';
import { weddingStories } from './wedding-stories';

interface NavigationLink {
  readonly label: string;
  readonly path: string[];
  readonly fragment?: string;
}

interface NavigationItem extends NavigationLink {
  readonly id: string;
  readonly children?: readonly NavigationLink[];
}

@Component({
  selector: 'mc-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  host: { '(document:pointerdown)': 'closeOnOutsidePointer($event)' },
  template: `
    <a class="skip-link" href="#main">Przejdź do treści</a>
    <header class="site-header">
      <a class="wordmark" routerLink="/" aria-label="Mateusz Czech, strona główna">
        <img class="brand-logo" src="assets/logo.png" alt="" width="218" height="218">
        <span class="wordmark-name">Mateusz Czech<span>fotografia & dźwięk</span></span>
      </a>
      <a class="source-link" href="https://mateuszczech.com/portfolio" target="_blank" rel="noopener noreferrer">
        Oryginalna strona
      </a>
      <nav #primaryNav class="primary-nav" aria-label="Nawigacja główna" (keydown.escape)="dismissMenu($event)">
        <ul class="nav-list">
          @for (item of navigationItems; track item.id) {
            <li class="nav-item" [class.nav-item--open]="openMenu() === item.id"
              (pointerenter)="openOnHover(item, $event)"
              (pointerleave)="closeOnLeave($event)"
              (focusin)="openOnFocus(item)"
              (focusout)="closeOnBlur($event)">
              @if (item.children; as children) {
                <a class="nav-link" [routerLink]="item.path" [fragment]="item.fragment"
                  [attr.aria-expanded]="openMenu() === item.id"
                  [attr.aria-controls]="'nav-' + item.id"
                  (click)="openMenu.set(null)">
                  {{ item.label }}
                </a>
                <ul class="nav-dropdown" [id]="'nav-' + item.id" [hidden]="openMenu() !== item.id">
                  <li class="nav-overview">
                    <a [routerLink]="item.path" [fragment]="item.fragment" (click)="openMenu.set(null)">
                      {{ item.label }} — przegląd
                    </a>
                  </li>
                  @for (child of children; track child.path.join('/')) {
                    <li>
                      <a [routerLink]="child.path" (click)="openMenu.set(null)">{{ child.label }}</a>
                    </li>
                  }
                </ul>
              } @else {
                <a class="nav-link" [routerLink]="item.path" [fragment]="item.fragment"
                  (click)="openMenu.set(null)">{{ item.label }}</a>
              }
            </li>
          }
        </ul>
      </nav>
    </header>

    <main id="main">
      <router-outlet></router-outlet>
    </main>

    <footer class="site-footer">
      <a class="footer-brand" routerLink="/" aria-label="Mateusz Czech, strona główna">
        <img class="brand-logo" src="assets/logo.png" alt="" width="218" height="218">
        <span class="footer-brand-name">Mateusz Czech<span>Fotografia / dźwięk</span></span>
      </a>
      <nav aria-label="Kategorie portfolio">
        <a routerLink="/" fragment="sluby">Śluby</a>
        <a routerLink="/" fragment="publikacje">Publikacje</a>
        @for (category of categories; track category.slug) {
          <a [routerLink]="['/portfolio', category.slug]">{{ category.name }}</a>
        }
      </nav>
      <span class="footer-year">© {{ currentYear }} Mateusz Czech</span>
    </footer>
  `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly categories = portfolioCategories;
  readonly primaryNav = viewChild<ElementRef<HTMLElement>>('primaryNav');
  readonly openMenu = signal<string | null>(null);
  readonly navigationItems: readonly NavigationItem[] = [
    { id: 'o-mnie', label: 'O mnie', path: ['/'], fragment: 'o-mnie' },
    {
      id: 'sluby', label: 'Śluby', path: ['/'], fragment: 'sluby',
      children: weddingStories.map((story) => ({ label: story.name, path: ['/sluby', story.slug] }))
    },
    {
      id: 'publikacje', label: 'Publikacje', path: ['/publikacje'],
      children: publicationProjects.map((project) => ({ label: project.name, path: ['/publikacje', project.slug] }))
    },
    ...portfolioCategories.map((category) => ({
      id: category.slug, label: category.name, path: ['/portfolio', category.slug]
    }))
  ];
  readonly currentYear = new Date().getFullYear();

  constructor(viewportScroller: ViewportScroller) {
    viewportScroller.setOffset(() => [0, document.querySelector('.site-header')?.getBoundingClientRect().height ?? 88]);
  }

  openOnHover(item: NavigationItem, event: PointerEvent): void {
    if (event.pointerType === 'mouse') {
      this.openMenu.set(item.children ? item.id : null);
    }
  }

  openOnFocus(item: NavigationItem): void {
    this.openMenu.set(item.children ? item.id : null);
  }

  closeOnLeave(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.currentTarget instanceof HTMLElement
      && !event.currentTarget.contains(document.activeElement)) {
      this.openMenu.set(null);
    }
  }

  closeOnBlur(event: FocusEvent): void {
    if (event.currentTarget instanceof HTMLElement
      && (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))) {
      this.openMenu.set(null);
    }
  }

  closeOnOutsidePointer(event: PointerEvent): void {
    if (event.target instanceof Node && !this.primaryNav()?.nativeElement.contains(event.target)) {
      this.openMenu.set(null);
    }
  }

  dismissMenu(event: Event): void {
    if (this.openMenu() !== null) {
      event.preventDefault();
      event.stopPropagation();
      const trigger = this.primaryNav()?.nativeElement.querySelector<HTMLElement>('.nav-item--open > .nav-link');
      this.openMenu.set(null);
      trigger?.focus();
    }
  }
}
