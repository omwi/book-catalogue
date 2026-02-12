import '../css/style.css';
import '../css/components/spinner.css';
import '../css/components/icon-button.css';
import '../css/layout/header.css';
import '../css/layout/hero.css';
import '../css/layout/main.css';
import '../css/layout/footer.css';
import '../css/favorites/favorites.css';
import '../css/search/search-input.css';
import '../css/search/search-results.css';
import '../css/search/book-card.css';

import { setupPersist } from './persist';
import { setupSearch } from './search';
import { setupTheme } from './theme';

setupPersist();
setupSearch();
setupTheme();
