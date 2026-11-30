import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
console.info(
  '%cYou should not be here... 👀\n%cJust kidding. Curious minds are welcome. Enjoy the source!',
  'color: #68e4c0; font-size: 20px; font-weight: bold;',
  'color: #94a3b8; font-size: 14px;',
);

bootstrapApplication(App).catch(console.error);
