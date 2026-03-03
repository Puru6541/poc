import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

const customer = process.env.CUSTOMER;

if (!customer) {
  throw new Error(
    'CUSTOMER env var is required. Run: CUSTOMER=customer-a bun run dev'
  );
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // Resolved at build time — no runtime branching
      '@customer-config': path.resolve(__dirname, `../${customer}/config.ts`),
    },
  },
});
