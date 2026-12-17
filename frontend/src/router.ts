// Codex 生成初稿。根据岗位清单生成路由，未知路径回到默认工作台。
import { createRouter, type RouterHistory } from 'vue-router'
import { workspaces } from './catalog'
import FeatureList from './components/FeatureList.vue'

export function createWorkspaceRouter(history: RouterHistory) {
  return createRouter({
    history,
    routes: [
      ...workspaces.map((workspace) => ({
        path: '/' + workspace.key + '/:feature?',
        name: workspace.key,
        component: FeatureList,
        props: { workspace },
      })),
      { path: '/:missing(.*)*', redirect: '/' + workspaces[0].key },
    ],
  })
}
