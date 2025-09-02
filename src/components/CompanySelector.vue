<template>
  <div class="company-select">
    <div>
      <label>Моя компания:</label>
      <select v-model="companyStore.selectedMyCompanyId">
        <option disabled value="">-- выберите --</option>
        <option v-for="c in myCompanies" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
    </div>
    <div>
      <label>Компания клиента:</label>
      <select v-model="companyStore.selectedClientCompanyId">
        <option disabled value="">-- выберите --</option>
        <option v-for="c in clientCompanies" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { useCompanyStore } from '../stores/company'
const companyStore = useCompanyStore()

const myCompanies = companyStore.companies.filter(c => c.isMyCompany)
const clientCompanies = companyStore.companies.filter(c => !c.isMyCompany)
</script>

<style scoped>
.company-select {
  margin-bottom: 1rem;
}
label {
  display: block;
  margin: 0.5rem 0 0.2rem;
}
select {
  width: 100%;
  padding: 0.3rem;
}
</style>
