<template>
  <main class="flex-1 overflow-y-auto">
    <div class="mx-auto max-w-4xl p-6 md:p-8 lg:p-12">
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-light tracking-tight text-foreground">{{ categoryPath }}</h1>
          <p class="mt-1 text-sm text-muted-foreground">{{ categoryDescription }}</p>
        </div>
        <button class="rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
          New Post
        </button>
      </div>

      <div class="space-y-4">
        <ThreadCard
          v-for="thread in threads"
          :key="thread.id"
          :thread="thread"
        />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ThreadCard from './ThreadCard.vue'
import type { Thread } from './ThreadCard.vue'

const route = useRoute()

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

const currentCategory = computed(() => {
  const category = (route.params.category as string) || 'frontend'
  return boards.find(b => b.id === category) || boards[0]
})

const categoryPath = computed(() => currentCategory.value.name)
const categoryDescription = computed(() => currentCategory.value.description)

const threads: Thread[] = [
  {
    id: 1,
    title: 'React 19: New Features and Performance Improvements',
    author: 'Zanetti',
    timestamp: '2h ago',
    replies: 47,
    content: 'Exploring the latest React 19 features including automatic batching, concurrent rendering improvements, and the new use() hook for data fetching.',
  },
  {
    id: 2,
    title: 'Building Scalable Microservices with Node.js and TypeScript',
    author: 'Zanetti',
    timestamp: '4h ago',
    replies: 23,
    content: 'Best practices for architecting microservices, handling inter-service communication, and implementing proper error handling and logging.',
  },
  {
    id: 3,
    title: 'Next.js 16 App Router: Server Components Deep Dive',
    author: 'Zanetti',
    timestamp: '6h ago',
    replies: 89,
    content: 'Understanding Server Components, Server Actions, and how to optimize data fetching patterns in Next.js 16 for better performance.',
  },
  {
    id: 4,
    title: 'Docker and Kubernetes: Container Orchestration Guide',
    author: 'Zanetti',
    timestamp: '8h ago',
    replies: 156,
    content: 'Complete guide to containerizing applications, managing multi-container setups, and deploying to Kubernetes clusters with CI/CD pipelines.',
  },
  {
    id: 5,
    title: 'GraphQL vs REST API: When to Use Each',
    author: 'Zanetti',
    timestamp: '10h ago',
    replies: 34,
    content: 'Comparing GraphQL and REST APIs, discussing use cases, performance implications, and when each approach makes sense for your project.',
  },
  {
    id: 6,
    title: 'TypeScript Advanced Patterns: Generics and Utility Types',
    author: 'Zanetti',
    timestamp: '12h ago',
    replies: 67,
    content: 'Mastering TypeScript generics, conditional types, mapped types, and utility types to write more robust and type-safe code.',
  },
]
</script>

