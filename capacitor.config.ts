import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dzdonneur.app',
  appName: 'DzDonneur',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
