# Development

The NeverSleep Games site is served from `index.html`. Its styles and scripts are inline and it has no build step.

## Arcade

The `arcade` branch adds an Arcade section between The Bee Hive and Development Credits, with a link in the main navigation. MATCH NONE is the first entry. Its screenshot lives at `assets/arcade/match-none.webp`, and its Play Now button opens the Unity Play game page in a new tab.

To add another published game, follow the existing card structure inside `.arcade-list` and give its heading a unique ID for `aria-labelledby`. Preview with a static server and check the navigation, screenshot and play link at desktop and mobile widths.
