import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.volleyball.club',
  appName: 'Volleyball Club',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;