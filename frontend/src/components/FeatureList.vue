<!-- Codex 生成初稿。按岗位展示功能范围和开发状态，支持链接直达。 -->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ArrowDown } from '@element-plus/icons-vue'
import type { Workspace } from '../catalog'

defineProps<{ workspace: Workspace }>()
const route = useRoute()
</script>

<template>
  <section class="panel features" aria-labelledby="feature-heading">
    <header>
      <h2 id="feature-heading">岗位功能</h2>
      <small>共 {{ workspace.features.length }} 项</small>
    </header>
    <ol>
      <li v-for="item in workspace.features" :key="item.id" :class="{ expanded: route.params.feature === item.id }">
        <RouterLink
          :to="route.params.feature === item.id ? '/' + workspace.key : '/' + workspace.key + '/' + item.id"
          :aria-expanded="route.params.feature === item.id"
          :aria-controls="'feature-' + item.id"
        >
          <span class="number">{{ item.id }}</span>
          <strong>{{ item.title }}</strong>
          <span v-if="item.primary" class="primary">主线</span>
          <small class="status">待开发</small>
          <ArrowDown aria-hidden="true" />
        </RouterLink>
        <p :id="'feature-' + item.id" v-show="route.params.feature === item.id">{{ item.summary }}</p>
      </li>
    </ol>
  </section>
</template>
