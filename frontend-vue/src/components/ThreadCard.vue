<template>
  <article class="group rounded border border-border bg-card p-6 transition-colors hover:border-primary/50">
    <router-link :to="`/thread/${thread.id}`" class="block">
      <div class="mb-3 flex items-start justify-between gap-4">
        <h2 class="text-lg font-normal leading-relaxed text-foreground group-hover:text-primary transition-colors">
          {{ thread.title }}
        </h2>
        <span class="shrink-0 text-xs text-muted-foreground">{{ thread.timestamp }}</span>
      </div>

      <p class="mb-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">{{ thread.content }}</p>

      <div class="flex items-center gap-4 text-xs text-muted-foreground">
        <span class="font-mono">{{ thread.author }}</span>
        <span>•</span>
        <span class="group-hover:text-primary transition-colors">
          {{ thread.replies }} {{ thread.replies === 1 ? 'reply' : 'replies' }}
        </span>
      </div>
    </router-link>
  </article>
</template>

<script setup lang="ts">
export interface Thread {
  id: number
  title: string
  author: string
  timestamp: string
  replies: number
  content: string
}

defineProps<{
  thread: Thread
}>()
</script>

