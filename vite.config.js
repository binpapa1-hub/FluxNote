import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 배포 시: base: '/FluxNote/'
  // 다른 플랫폼 배포 시: base: './'
  base: './', // 상대 경로로 설정하여 배포 시 경로 문제 방지
})
