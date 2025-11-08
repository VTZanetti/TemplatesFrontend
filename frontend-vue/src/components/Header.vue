<template>
  <header class="border-b border-border bg-card">
    <div class="flex h-14 items-center justify-between px-6">
      <router-link
        to="/"
        class="text-xl font-light tracking-wider text-foreground hover:text-primary transition-colors"
      >
        Zanetti Template
      </router-link>
      <nav class="flex items-center gap-6">
        <router-link
          to="/projects"
          class="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Projects
        </router-link>
        <router-link
          to="/skills"
          class="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Skills
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>

