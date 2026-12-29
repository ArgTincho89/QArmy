import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['html', {
      outputFolder: 'my-report',
      open: 'on-failure'
    }]
  ]
});
