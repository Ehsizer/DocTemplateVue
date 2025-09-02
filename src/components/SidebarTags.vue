<template>
  <aside class="sidebar">
    <h3>Шаблоны</h3>
    <ul>
      <li v-for="template in templates" :key="template.id">
        <button @click="select(template.id)">
          {{ template.title }}
        </button>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { useTemplatesStore } from '../stores/templates'

const store = useTemplatesStore()
const templates = store.templates

function select(id) {
  store.selectTemplate(id)
}
</script>

<style scoped>
.sidebar {
  width: 240px;
  background-color: #333;
  color: white;
  padding: 1rem;
  height: 100vh;
  box-sizing: border-box;
}
button {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  text-align: left;
  padding: 0.5rem 0;
}
button:hover {
  text-decoration: underline;
}
</style>
