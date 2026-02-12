# Book Catalogue

## [Task](https://drive.google.com/file/d/1RBRcuH-_oAvtjem5Xs0c4NXZ8I38aYyH/view)

## [Deployment](https://book-catalogue-five.vercel.app/)

## How to run the app locally

For pnpm

```bash
pnpm i
pnpm build
pnpm preview

```

For npm

```bash
npm i
npm run build
npm run preview

```

## Features

- Debounced searching
- Favorites management
- Theme toggling
- Scroll to load next search results
- Persist favorites, search query and theme

## Project structure

#### [assets/](/src/assets/)

Contains static images (logo, default book cover)

#### [js/](/src/js/)

Contains js files

- [main.js](/src/js/main.js) - Main entry point for the application.
  Sets up persistence, search and favorites functionality. Imports css styles
- [search/](/src/js/search/) - Search feature related scripts
  - [search.js](/src/js/search/search.js) - Handles search input and sending of search requests
  - [search-results.js](/src/js/search/search-results.js) - Handles search results state and rendering
- [favorites/](/src/js/favorites/) - Favorites feature related scripts
  - [favorites.js](/src/js/favorites/favorites.js) - Handles favorites state and rendering
- [utils/](/src/js/utils/)
  - [render-utils.js](/src/js/utils/render-utils.js) - Utility functions for rendering elements to the DOM
  - [utils.js](/src/js/utils/utils.js) - Other utility functions
- [persist.js](/src/js/persist.js) - Handles saving to the local storage and restoring favorites, search query and theme
- [theme.js](/src/js/theme.js) - Function for toggling theme and handling theme button
- [api.js](/src/js/api.js) - Handles fetching data from the Open Library API
- [config.js](/src/js/config.js) - Configuration constants

#### [css/](/src/css/)

Contains css files

- [style.css](/src/css/style.css) - Global styles
- [layout/](/src/css/layout/) - Layout styles
  - [header.css](/src/css/layout/header.css)
  - [hero.css](/src/css/layout/hero.css)
  - [main.css](/src/css/layout/main.css)
  - [footer.css](/src/css/layout/footer.css)
- [components/](/src/css/components/) - Common components's styles
  - [spinner.css](/src/css/components/spinner.css)
  - [icon-button.css](/src/css/components/icon-button.css)
- [favorites/](/src/css/favorites/) - Favorites feature related styles
  - [favorites.css](/src/css/favorites/favorites.css)
- [search/](/src/css/search/) - Search feature related styles
  - [search-input.css](/src/css/search/search-input.css)
  - [search-results.css](/src/css/search/search-results.css)
  - [book-card.css](/src/css/search/book-card.css)
