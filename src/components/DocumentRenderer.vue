<template>
  <div class="document-wrapper">
    <div class="document" ref="document" v-html="renderedContent"></div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useTemplatesStore } from '../stores/templates'
import { useCompanyStore } from '../stores/company'

const document = ref(null)
const templatesStore = useTemplatesStore()
const companyStore = useCompanyStore()

const renderedContent = computed(() => {
  const template = templatesStore.selectedTemplate
  if (!template) return ''

  const company = companyStore.myCompany || {}
  const client = companyStore.clientCompany || {}

  let content = template.content

  // Подставляем реквизиты
  content = content
    .replace(/{{company\.name}}/g, company.name || '')
    .replace(/{{company\.inn}}/g, company.inn || '')
    .replace(/{{company\.address}}/g, company.address || '')
    .replace(/{{company\.director}}/g, company.director || '')
    .replace(/{{client\.name}}/g, client.name || '')
    .replace(/{{client\.inn}}/g, client.inn || '')
    .replace(/{{client\.address}}/g, client.address || '')
    .replace(/{{client\.director}}/g, client.director || '')
    .replace(/{{currentDate}}/g, new Date().toLocaleDateString())

  // Делаем редактируемые поля: [текст]
  content = content.replace(/\[(.*?)\]/g, '<span contenteditable="true" class="editable">$1</span>')

  return content
})
</script>

<style scoped>
.document-wrapper {
  flex: 1;
  display: flex;
  justify-content: center; /* центрирование горизонтально */
  align-items: flex-start; /* сверху документа */
  padding: 2rem;
  overflow-y: auto; /* скролл при длинном документе */
  background-color: #f0f2f5;
  min-height: 100vh;
  box-sizing: border-box;
}

.document {
  width: 794px;      /* A4 width в px */
  min-height: 1123px; /* A4 height в px */
  background: white;
  padding: 2rem;
  box-shadow: 0 0 15px rgba(0,0,0,0.1);
  font-family: 'Segoe UI', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  white-space: pre-wrap;
}

.editable {
  background-color: #fff3c4;
  padding: 2px 4px;
  border-radius: 4px;
  outline: none;
  border: 1px dashed #ccc;
}
</style>
