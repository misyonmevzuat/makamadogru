import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mulkiyeakademi.kaymakamlik',
  appName: 'Makama Doğru',
  webDir: 'dist',
  server: {
    url: 'https://makamadogru.popaholicstv.com',
    androidScheme: 'https',
    errorPath: 'offline.html',
    allowNavigation: ['makamadogru.popaholicstv.com'],
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
