<template>
  <div class="flex h-screen flex-col bg-background">
    <Header />
    <div class="flex flex-1 overflow-hidden">
      <Sidebar />
      <ThreadList />
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from '../components/Header.vue'
import Sidebar from '../components/Sidebar.vue'
import ThreadList from '../components/ThreadList.vue'
</script>

