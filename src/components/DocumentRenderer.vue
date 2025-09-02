<template>
  <div class="document-container">
    <div class="toolbar">
      <button @click="printDocument">🖨 Печать</button>
      <button @click="clearDocument">🗑 Очистить</button>
    </div>
    <div class="document" v-html="rendered"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTemplatesStore } from '../stores/templates'
import { useCompanyStore } from '../stores/company'

const templatesStore = useTemplatesStore()
const companyStore = useCompanyStore()

const templateContent = computed(() => templatesStore.selectedTemplate?.content || '')

const rendered = computed(() => {
  let content = templateContent.value
  const vars = {
    company: companyStore.myCompany || {},
    client: companyStore.clientCompany || {},
    currentDate: new Date().toLocaleDateString(),
    contractNumber: '001-BC'
  }
  return content.replace(/\{\{(.+?)\}\}/g, (_, key) => {
    const keys = key.trim().split('.')
    return keys.reduce((acc, k) => acc?.[k], vars) || ''
  })
})

function printDocument() {
  const printWindow = window.open('', '', 'width=800,height=600')
  if (!printWindow) return

  printWindow.document.write(`
    <html>
      <head>
        <title>Документ</title>
        <style>
          body {
            font-family: 'Times New Roman', serif;
            font-size: 14pt;
            white-space: pre-wrap;
            padding: 2rem;
          }
        </style>
      </head>
      <body>
        ${rendered.value.replace(/\n/g, '<br>')}
      </body>
    </html>
  `)

  printWindow.document.close()
  printWindow.focus()
  printWindow.print()
  printWindow.close()
}

function clearDocument() {
  templatesStore.selectedTemplate = null
}
</script>

<style scoped>
.document-container {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.toolbar {
  margin-bottom: 1rem;
}

.toolbar button {
  margin-right: 0.5rem;
  background-color: #222;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  cursor: pointer;
  border-radius: 4px;
}

.toolbar button:hover {
  background-color: #444;
}

.document {
  flex: 1;
  background: white;
  padding: 2rem;
  border: 1px solid #ccc;
  font-family: 'Times New Roman', serif;
  font-size: 14pt;
  white-space: pre-wrap;
  overflow-y: auto; /* Скролл, если документ большой */
}
</style>
