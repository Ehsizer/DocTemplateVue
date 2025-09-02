import { defineStore } from 'pinia'

export const useCompanyStore = defineStore('company', {
  state: () => ({
    selectedMyCompanyId: null,
    selectedClientCompanyId: null,
    companies: [
      {
        id: 'my_company',
        name: 'ООО "Ромашка"',
        inn: '7701234567',
        address: 'г. Москва, ул. Ленина, д. 1',
        director: 'Иванов Иван Иванович',
        isMyCompany: true
      },
      {
        id: 'client_company',
        name: 'ООО "Покупатель"',
        inn: '7807654321',
        address: 'г. Санкт-Петербург, ул. Невский проспект, д. 25',
        director: 'Петров Петр Петрович',
        isMyCompany: false
      }
    ]
  }),

  getters: {
    myCompany(state) {
      return state.companies.find(c => c.id === state.selectedMyCompanyId)
    },
    clientCompany(state) {
      return state.companies.find(c => c.id === state.selectedClientCompanyId)
    }
  }
})
