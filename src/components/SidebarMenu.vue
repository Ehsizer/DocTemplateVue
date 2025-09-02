<template>
  <aside :class="{ open }">
    <h2>Меню</h2>
    <CompanySelector />
    <SidebarTags />
    <button @click="printDocument">🖨️ Печать</button>
  </aside>
</template>

<script setup>
import CompanySelector from './CompanySelector.vue'
import SidebarTags from './SidebarTags.vue'
defineProps({ open: Boolean })

function printDocument() {
  const doc = document.querySelector('.document')
  if (!doc) return alert('Документ не найден для печати!')

  window.print() // Управление через CSS @media print
}
</script>

<style scoped>
aside {
  position: fixed;
  top: 0;
  left: 0;
  width: 240px;
  height: 100vh;
  background: #f9f9f9;
  padding: 1rem;
  box-shadow: 2px 0 8px rgba(0,0,0,0.1);
  transform: translateX(-100%);
  transition: transform 0.3s;
  z-index: 100;
}

aside.open {
  transform: translateX(0);
}

button {
  margin-top: 20px;
  width: 100%;
  cursor: pointer;
}

/* ===== Печать только документа ===== */
@media print {
  body * {
    visibility: hidden;
  }
  .document, .document * {
    visibility: visible;
  }
  .document {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
  }
}
</style>
