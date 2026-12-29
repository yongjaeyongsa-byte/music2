import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 로 두면 GitHub Pages의 하위 경로(/저장소이름/)에서도 파일을 찾을 수 있어요.
export default defineConfig({
  plugins: [react()],
  base: './',
})
