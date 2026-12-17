// Codex 生成初稿。安装适用于静态托管的 Hash 路由。
import { createApp } from 'vue'
import { createWebHashHistory } from 'vue-router'
import App from './App.vue'
import { createWorkspaceRouter } from './router'
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/input/style/css'
import './style.css'

createApp(App).use(createWorkspaceRouter(createWebHashHistory())).mount('#app')
