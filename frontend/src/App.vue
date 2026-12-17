<!-- Codex 生成初稿。组合岗位导航、功能说明与公共科室目录。 -->
<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useRoute } from 'vue-router'
import { Coin, User, Monitor, DataAnalysis, Box, FirstAidKit, Lock } from '@element-plus/icons-vue'
import DepartmentDirectory from './components/DepartmentDirectory.vue'
import { workspaces } from './catalog'

const roleIcons: Record<string, Component> = { registration: Coin, physician: User, check: Monitor, inspection: DataAnalysis, drugstore: Box, disposal: FirstAidKit }
const route = useRoute()
const active = computed(() => workspaces.find((w) => w.key === route.name) ?? workspaces[0])
</script>

<template>
  <div class="workspace">
    <aside class="sidebar">
      <div class="brand">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect width="36" height="36" rx="11" fill="#8ce2ce" />
          <path d="M15 7h6v8h8v6h-8v8h-6v-8H7v-6h8z" fill="#123537" />
        </svg>
        云诊 <small>HIS</small>
      </div>
      <h2>岗位导航</h2>
      <nav aria-label="岗位导航">
        <RouterLink
          v-for="workspace in workspaces"
          :key="workspace.key"
          :to="'/' + workspace.key"
          :class="{ selected: active.key === workspace.key }"
          :aria-current="active.key === workspace.key ? 'page' : undefined"
        >
          <component :is="roleIcons[workspace.key]" aria-hidden="true" />
          {{ workspace.title }}
          <span>{{ workspace.features.length }}</span>
        </RouterLink>
      </nav>
      <p class="privacy"><Lock aria-hidden="true" />仅限模拟数据</p>
    </aside>
    <main>
      <header class="topbar">
        <strong>门诊工作台</strong>
        <span>教学环境</span>
      </header>
      <div class="content">
        <section class="hero">
          <svg viewBox="0 0 360 148" fill="none" aria-hidden="true">
            <circle cx="220" cy="74" r="100" fill="#c5e8df" />
            <circle cx="220" cy="74" r="80" stroke="#94cec2" stroke-dasharray="3 5" />
            <circle cx="220" cy="74" r="57" fill="#e4f6ec" />
            <path d="M8 80h127l13-21 18 42 20-30 12 9h10l14-49 17 85 13-36h95" stroke="#168679" stroke-width="3" stroke-linejoin="round" />
            <circle cx="119" cy="80" r="6" fill="#168679" />
            <circle cx="303" cy="80" r="6" fill="#168679" />
          </svg>
          <h1>{{ active.title }}</h1>
          <p>{{ active.description }}</p>
        </section>
        <div class="columns">
          <RouterView />
          <DepartmentDirectory />
        </div>
      </div>
    </main>
  </div>
</template>
