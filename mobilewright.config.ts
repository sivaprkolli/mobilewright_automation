import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: './tests',
  //reporter: 'html',
  platform: 'ios',
  bundleId: 'com.taqelah.demoApp',
  deviceName: /iPhone 17 Pro/,
  timeout: 60_000,
});