<!-- Codex 生成初稿。接入科室目录，补充加载、筛选、错误和重试。 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ElButton, ElInput } from 'element-plus'
import { OfficeBuilding, Refresh, Search, Warning } from '@element-plus/icons-vue'
import { getDepartments, type Department } from '../api/departments'

const query = ref('')
const departments = ref<Department[]>([])
const status = ref<'loading' | 'error' | 'ready'>('loading')
const visibleDepartments = computed(() =>
  departments.value.filter((dept) => dept.name.includes(query.value.trim())),
)
const controller = new globalThis.AbortController()

async function load() {
  status.value = 'loading'
  try {
    departments.value = await getDepartments(controller.signal)
    status.value = 'ready'
  } catch {
    if (!controller.signal.aborted) status.value = 'error'
  }
}

onMounted(load)
onBeforeUnmount(() => controller.abort())
</script>

<template>
  <section class="panel directory" aria-labelledby="directory-heading">
    <header>
      <h2 id="directory-heading">科室目录</h2>
      <button v-if="status === 'ready'" class="refresh" aria-label="刷新科室目录" @click="load">
        <Refresh aria-hidden="true" />
      </button>
    </header>
    <div v-if="status === 'loading'" class="empty-state" role="status">正在加载科室…</div>
    <div v-else-if="status === 'error'" class="empty-state" role="alert">
      <Warning aria-hidden="true" />
      <p>科室目录加载失败</p>
      <ElButton plain @click="load">重新加载</ElButton>
    </div>
    <div v-else-if="departments.length === 0" class="empty-state" role="status">暂无科室记录</div>
    <template v-else>
      <ElInput v-model="query" :prefix-icon="Search" aria-label="搜索科室" placeholder="搜索科室" clearable />
      <ul v-if="visibleDepartments.length" class="departments">
        <li v-for="dept in visibleDepartments" :key="dept.id">
          <OfficeBuilding aria-hidden="true" />
          {{ dept.name }}
        </li>
      </ul>
      <div v-else class="empty-state" role="status">未找到匹配的科室</div>
    </template>
  </section>
</template>
