<template>
  <div class="sidebar-tags">
    <h3>Шаблоны</h3>
    <ul>
      <li
        v-for="template in templatesStore.templates"
        :key="template.id"
        :class="{ active: template.id === templatesStore.selectedTemplate?.id }"
        @click="selectTemplate(template.id)"
      >
        {{ template.title }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useTemplatesStore } from '../stores/templates'

const templatesStore = useTemplatesStore()

function selectTemplate(id) {
  templatesStore.selectTemplate(id)
}
</script>

<style scoped>
.sidebar-tags {
  padding: 1rem;
  background-color: #f9f9f9;
  border-bottom: 1px solid #ddd;
}

.sidebar-tags h3 {
  margin-top: 0;
  font-size: 16px;
  margin-bottom: 0.75rem;
  color: #333;
}

.sidebar-tags ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-tags li {
  padding: 0.5rem 0.75rem;
  cursor: pointer;
  border-radius: 4px;
  transition: background 0.2s;
}

.sidebar-tags li:hover {
  background-color: #e0e0e0;
}

.sidebar-tags li.active {
  background-color: #007bff;
  color: white;
}
</style>
