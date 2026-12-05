# Mateusz Czech — portfolio

A responsive Angular portfolio for Mateusz Czech, with the original portfolio categories and photography:

- O mnie
- Portret
- Scena
- Gastro
- Nagrania Lektorskie

The about section uses the author's published introduction and portrait. Photography is served from the author's existing `cdn.myportfolio.com` media library. The voice-over category embeds the video player used on the original portfolio.

Pages, navigation surfaces and photo dialogs use a white background with dark,
readable text. Home-page portfolio and publication sections retain large,
full-section photograph backgrounds with a dark overlay and light text.
Publications uses four selected photographs; portfolio sections use up to three,
or the category cover when it has no photographs.

The header and footer use the supplied MC monogram in `src/assets/logo.png`.
The browser-tab icon is a 32-pixel version of the same image.

The entire surface of each home-page portfolio/publication section opens its
destination through its native link, including the background, text and padding.
Wedding photographs remain individually linked to their respective stories.
The wedding section includes all seven categories from the original `/sluby`
page: wedding, family and engagement sessions, followed by the four named
reportages. The three session galleries use the photographs published on their
original pages.

Wedding photographs open their destination across their entire clickable
surface, without entry-arrow icons. Back links and photo-viewer controls remain
available, including keyboard navigation.

The compact white header uses horizontal text navigation instead of the photo
carousel. Weddings and Publications reveal vertical lists of their actual child
pages on hover or button activation; other categories link directly to their
gallery. Menus support keyboard and touch input, Escape, outside-click dismissal
and scrolling through longer lists. On narrow screens, the text navigation wraps
and dropdowns fit the header width.

## Development

```sh
npm install
npm start
```

Create a production build with `npm run build`.

## Publications

`/publikacje` uses alternating white photo-and-title spreads without descriptions, slower-moving
photographs and scroll-linked title blur that builds three times more slowly
(up to 4 px). On entry, representative photos fall in sequence from the last
publication to the first, then the original first spread remains in place.
After a 450 ms pause, scrolling gently
settles to the nearest spread over 900 ms rather than forcing native scroll snap.
Wheel, pointer and keyboard input interrupt this settling immediately. It is
disabled with reduced motion, while editing form fields, inside taller-than-screen
spreads and after reaching the contact section. Opening a
publication shows all its photographs in a vertically scrolling series, with
alternating photo/description-and-title spreads. The first spread preserves the
orientation from the publication list. Both views share the same image parallax
and slow title blur (up to 4 px). Clicking a photograph or using its back link
returns to the publication list. Reduced-motion preferences disable the parallax
and title effects.

On `/publikacje`, a fixed percentage counter tracks scroll progress through
the publication list and contact section.

The last photograph of each publication stays in view for an additional 200% of
the viewport's height of scrolling. A fixed percentage counter remains visible
throughout the gallery and tracks this extended scroll. The photograph enlarges
by up to 6%. At 100%, the gallery returns to `/publikacje`
after the same 350 ms exit delay used by the contact section. Further downward
scrolling does not postpone the return; scrolling up reverses the zoom and
cancels it. Safari's elastic bounce outside the page's scroll range does not
count as upward scrolling. Reduced motion disables the enlargement. Navigation
failures are logged and displayed alongside the bar.

Edit publication text shown inside individual galleries in `src/app/publication-projects.ts` using each project's
optional `description`. Projects without one display a 500-character Lorem ipsum
placeholder. The contact form at the end prepares a `mailto:` message in the
visitor's email application; it does not send email through a server.

At the end of `/publikacje`, the contact section stays in view for another 300% of
the viewport's height of scrolling and gradually enlarges by up to 6%. Continuing
down returns to the top of the home page 350 ms after the counter reaches 100%,
allowing the current scroll gesture to finish. Further downward scrolling or
layout updates and Safari's elastic overscroll do not restart this delay.
Scrolling up within the page's scroll range reverses the enlargement
and cancels a pending return.
Focused form controls or any entered draft prevent automatic navigation and
enlargement. The explicit home link remains available. Reduced motion disables
the enlargement, and navigation failures show an error instead of retrying
automatically. Tall contact sections can be read fully before the effect starts.
