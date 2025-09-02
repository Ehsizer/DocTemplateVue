<template>
  <div class="editor-view">
    <SidebarTags />
    <div class="editor-main">
      <CompanySelector />
      <DocumentRenderer />
    </div>
  </div>
</template>

<script setup>
import SidebarTags from '../components/SidebarTags.vue'
import CompanySelector from '../components/CompanySelector.vue'
import DocumentRenderer from '../components/DocumentRenderer.vue'
</script>

<style scoped>
.editor-view {
  display: flex;
  height: 100vh; /* Высота на весь экран */
}

.editor-main {
  flex: 1; /* Занимает оставшееся место справа от сайдбара */
  display: flex;
  flex-direction: column;
  padding: 1rem;
  box-sizing: border-box;
  overflow-y: auto; /* Чтобы документ скроллился при переполнении */
}
</style>
