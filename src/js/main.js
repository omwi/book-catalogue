import '../css/style.css';
import '../css/spinner.css';
import '../css/header.css';
import '../css/hero.css';
import '../css/search-input.css';
import '../css/main.css';
import '../css/search-results.css';
import '../css/icon-button.css';
import '../css/book-card.css';
import '../css/favorites.css';
import '../css/footer.css';

import { setupPersist } from './persist';
import { setupSearch } from './search';
import { setupTheme } from './theme';

setupPersist();
setupSearch();
setupTheme();
