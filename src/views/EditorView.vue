<template>
  <div class="app-container">
    <!-- Кнопка бургер -->
    <button class="toggle-btn" :style="{ left: isSidebarOpen ? '240px' : '1rem' }" @click="toggleSidebar">
      ☰
    </button>

    <!-- Сайдбар -->
    <SidebarMenu :open="isSidebarOpen" />

    <!-- Основная область документа -->
    <main class="editor-main" :class="{ closed: !isSidebarOpen }">
      <DocumentRenderer />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SidebarMenu from '../components/SidebarMenu.vue'
import DocumentRenderer from '../components/DocumentRenderer.vue'
import { useTemplatesStore } from '../stores/templates'

const isSidebarOpen = ref(true)
const templatesStore = useTemplatesStore()

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

onMounted(() => {
  templatesStore.selectFirstTemplate()
})
</script>

<style scoped>
.app-container {
  display: flex;
}

/* Основная область документа */
.editor-main {
  flex: 1;
  padding: 2rem;
  margin-left: 240px;
  transition: margin-left 0.3s;
}

.editor-main.closed {
  margin-left: 0;
}

/* Кнопка бургер */
.toggle-btn {
  position: fixed;
  top: 1rem;
  z-index: 200;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 0.75rem;
  font-size: 24px;
  cursor: pointer;
  transition: left 0.3s;
}
</style>
