# Development

The NeverSleep Games site is a static site with no build step. The homepage is `index.html` and the Arcade is `arcade.html`. Both pages use `assets/site.css` and `assets/site.js` for shared styles, branding and navigation. Homepage galleries and trailer behaviour remain in `index.html`.

## Arcade

The main navigation opens the Arcade as a separate page. MATCH NONE is the first entry. Its screenshot loads from Postimg, with `assets/arcade/match-none.webp` as a local fallback. Its Play Now button opens the Unity Play game page in a new tab.

To add another published game, follow the card structure inside `.arcade-list` and give its heading a unique ID for `aria-labelledby`. Preview with a static server and check navigation between pages, the screenshot and the play link at desktop and mobile widths.
