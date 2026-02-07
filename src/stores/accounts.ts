import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export interface LabelItem {
    text: string
}

export interface Account {
    id: string
    label: LabelItem[]
    type: 'LDAP' | 'Local'
    login: string
    password: string | null
}

export const useAccountsStore = defineStore('accounts', () => {
    const accounts = ref<Account[]>([])

    // Загрузка данных с fallback на моки
    const loadAccounts = () => {
        const saved = localStorage.getItem('accounts')

        if (saved) {
            try {
                const parsed = JSON.parse(saved)
                // Проверяем валидность данных
                if (Array.isArray(parsed) && parsed.length > 0) {
                    accounts.value = parsed
                    return
                }
            } catch (e) {
                console.warn('Некорректные данные в localStorage, загружаем моки:', e)
            }
        }

        // Загружаем моковые данные если нет сохраненных или они некорректны
        loadMockData()
    }

    // Моковые данные (точно как на макете)
    const loadMockData = () => {
        accounts.value = [
            {
                id: '1',
                label: [{ text: 'XXX' }],
                type: 'Local',
                login: 'Значение',
                password: 'password1'
            },
            {
                id: '2',
                label: [
                    { text: 'XXX' },
                    { text: 'YYYYYYYYYY' },
                    { text: '||||||||' },
                    { text: 'MMMMMMMMM' }
                ],
                type: 'Local',
                login: 'Значение',
                password: 'password2'
            },
            {
                id: '3',
                label: [{ text: 'XXX' }],
                type: 'Local',
                login: 'Значение',
                password: 'password3'
            },
            {
                id: '4',
                label: [{ text: 'Значение' }],
                type: 'LDAP',
                login: 'Значение',
                password: `gfd`
            },
            {
                id: '5',
                label: [{ text: 'Значение' }],
                type: 'LDAP',
                login: 'Значение',
                password: `jhg`
            }
        ]
        // Сохраняем моки в localStorage
        localStorage.setItem('accounts', JSON.stringify(accounts.value))
    }

    // Автосохранение при изменениях
    watch(accounts, (newVal) => {
        localStorage.setItem('accounts', JSON.stringify(newVal))
    }, { deep: true })

    // Публичные методы
    const addAccount = () => {
        accounts.value.push({
            id: Date.now().toString(),
            label: [],
            type: 'Local',
            login: '',
            password: ''
        })
    }

    const deleteAccount = (id: string) => {
        accounts.value = accounts.value.filter(acc => acc.id !== id)
    }

    const updateAccount = (id: string, updates: Partial<Account>) => {
        const index = accounts.value.findIndex(acc => acc.id === id)
        if (index !== -1) {
            accounts.value[index] = {
                ...accounts.value[index],
                ...updates
            }
        }
    }

    // Экспортируем метод для ручной загрузки моков (для отладки)
    return {
        accounts,
        addAccount,
        deleteAccount,
        updateAccount,
        loadAccounts,
        loadMockData
    }
})