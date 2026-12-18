import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.topuparea.app',
  appName: 'TopUp ARea',
  webDir: 'dist',
  android: { allowMixedContent: false },
  plugins: {
    SplashScreen: { launchShowDuration: 1500, backgroundColor: '#16C943', showSpinner: false, androidScaleType: 'CENTER_INSIDE' },
  },
};

export default config;
