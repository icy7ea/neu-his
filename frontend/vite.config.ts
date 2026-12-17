// Codex 生成初稿。通过本机代理连接后端，并配置 jsdom 组件测试。
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

const local = {
  host: '127.0.0.1',
  strictPort: true,
  proxy: { '/api': 'http://127.0.0.1:8080' },
}

export default defineConfig({
  plugins: [vue()],
  server: { ...local, port: 5173 },
  preview: local,
  test: { environment: 'jsdom', restoreMocks: true },
})
