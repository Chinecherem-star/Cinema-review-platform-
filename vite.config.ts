import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Custom domain nexbrief.name.ng serves from the site root, so base is '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
