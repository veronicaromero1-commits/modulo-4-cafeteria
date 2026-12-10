import { Application } from '@nativescript/core';
import { initNotifications } from './services/notifications.service';

Application.on(Application.launchEvent, () => {
  initNotifications((token) => {
    console.log('Token Firebase Cafetería:', token);
  });
});

Application.run({ moduleName: 'app-root' });
