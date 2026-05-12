// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',       // სად ინახება ტესტები
  // retries: 1,             // რამდენჯერ გაიმეოროს ჩავარდნილი ტესტი
  timeout: 60000,           // მაქსიმალური შესრულების დრო
  use: {
    baseURL: 'https://example.com', // ძირითადი URL
    headless: false,                // ❗ ჩანდეს ბრაუზერი (full screen headless-ში არ აქვს აზრი)
    viewport: null,                 // null = ეკრანის რეალური ზომა
    launchOptions: {
      args: ['--start-maximized'],  // ბრაუზერი გაიხსნება მთელ ეკრანზე
    },
    screenshot: 'on',               // სკრინების შექმნა
    video: 'on-first-retry'         // ვიდეო ჩაწერა ჩავარდნისას
  }
});
