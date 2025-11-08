<template>
  <aside class="hidden md:flex w-64 flex-col border-r border-border bg-card">
    <div class="p-6">
      <h2 class="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-6">Categories</h2>
      <nav class="space-y-1">
        <router-link
          v-for="board in boards"
          :key="board.id"
          :to="`/${board.id}`"
          @click="setActiveBoard(board.id)"
          :class="cn(
            'block rounded px-3 py-2.5 text-sm transition-colors',
            activeBoard === board.id
              ? 'bg-secondary text-primary'
              : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground',
          )"
        >
          <div class="font-mono">{{ board.name }}</div>
          <div class="text-xs mt-0.5 opacity-70">{{ board.description }}</div>
        </router-link>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { cn } from '@/lib/utils'

const route = useRoute()
const activeBoard = ref<string>((route.params.category as string) || 'frontend')

const boards = [
  { id: 'frontend', name: '/frontend/', description: 'Frontend Development' },
  { id: 'backend', name: '/backend/', description: 'Backend Development' },
  { id: 'fullstack', name: '/fullstack/', description: 'Full Stack' },
  { id: 'devops', name: '/devops/', description: 'DevOps & Cloud' },
  { id: 'mobile', name: '/mobile/', description: 'Mobile Development' },
  { id: 'ai', name: '/ai/', description: 'AI & Machine Learning' },
  { id: 'security', name: '/security/', description: 'Cybersecurity' },
  { id: 'tools', name: '/tools/', description: 'Dev Tools' },
]

watch(() => route.params.category, (newCategory) => {
  if (newCategory) {
    activeBoard.value = newCategory as string
  } else {
    activeBoard.value = 'frontend'
  }
}, { immediate: true })

function setActiveBoard(boardId: string) {
  activeBoard.value = boardId
}
</script>

