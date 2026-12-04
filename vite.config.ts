import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 프로젝트 사이트는 /<repo>/ 하위 경로에서 서비스되므로 base 지정이 필요합니다.
export default defineConfig({
  base: '/silvero/',
  plugins: [react()],
})
