# Development

The NeverSleep Games site is a static site with no build step. The homepage is `index.html` and the Arcade is `arcade.html`. Both pages use `assets/site.css` and `assets/site.js` for shared styles, branding and navigation. Homepage galleries and trailer behaviour remain in `index.html`.

## Arcade

The main navigation opens the Arcade as a separate page. MATCH NONE is the first entry. Its screenshot loads from Postimg, with `assets/arcade/match-none.webp` as a local fallback. Its Play Now button opens the Unity Play game page in a new tab.

The Arcade displays two columns at viewport widths of 741px and up and one column below that. Games are listed in page order and additional cards flow into new rows. Screenshots stay uncropped in matching 4:3 frames. Card rows align the screenshots and buttons across each row where CSS subgrid is supported. MARBLE MAYHEM, DIVERNAUTS, GODSEED, PRISMATIC and JUNKWORKS also have hosted screenshots and their own Play Now buttons linking to Unity Play.

To add another game, follow the card structure inside `.arcade-list` and give its heading a unique ID for `aria-labelledby`. Add the Play Now link below the screenshot when the game URL is available. Preview with a static server and check navigation between pages, the screenshot and the play link at desktop and mobile widths.
