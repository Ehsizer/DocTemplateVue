<template>
  <button class="toggle" :style="{ left: offset + 'px' }" @click="$emit('toggle')">
    ☰
  </button>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  offset: { type: Number, default: 0 }
})
</script>

<style scoped>
.toggle {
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
  transition: left 0.3s; /* плавное движение */
}
</style>
