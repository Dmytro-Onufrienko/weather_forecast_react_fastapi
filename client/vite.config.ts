import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import dotenv from 'dotenv';


dotenv.config();

// https://vitejs.dev/config/
export default defineConfig({
  // Public path the app is served under, e.g. /weather/ behind a reverse proxy.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  resolve: {
    alias: {
      "@src": path.resolve(__dirname, './src'),
      "@auth": path.resolve(__dirname, './src/modules/auth'),
      "@common": path.resolve(__dirname, './src/modules/common'),
      "@user": path.resolve(__dirname, './src/modules/user'),
      "@forecast": path.resolve(__dirname, './src/modules/forecast'),
      "@cities": path.resolve(__dirname, './src/modules/cities'),
    }
  }
})
