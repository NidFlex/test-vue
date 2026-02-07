<template>
  <div class="container">
    <div class="header">
      <h1>Учетные записи</h1>
      <button @click="addAccount" class="btn btn-primary">
        <span>+</span>
      </button>
    </div>

    <div v-if="accounts.length === 0" class="empty-state">
      <div class="empty-icon">👤</div>
      <h3>Нет учетных записей</h3>
      <p>Нажмите кнопку выше, чтобы добавить первую запись</p>
    </div>

    <div v-else class="table-container">
      <table class="accounts-table">
        <thead>
        <tr>
          <th>Метки</th>
          <th>Тип записи</th>
          <th>Логин</th>
          <th>Пароль</th>
          <th>Действия</th>
        </tr>
        </thead>
        <tbody>
        <AccountForm
            v-for="account in accounts"
            :key="account.id"
            :account="account"
        />
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useAccountsStore } from '@/stores/accounts'
import AccountForm from './AccountForm.vue'

const accountsStore = useAccountsStore()

// Загружаем данные при монтировании
onMounted(() => {
  accountsStore.loadAccounts()
})

const accounts = computed(() => accountsStore.accounts)

const addAccount = () => {
  accountsStore.addAccount()
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
}

h1 {
  margin: 0;
  font-size: 24px;
  color: #333;
  font-weight: 500;
}

.btn {
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
  width: 40px;
  height: 40px;
  justify-content: center;
  font-weight: bold;
}

.btn-primary {
  background-color: #1976d2;
  color: white;
  font-size: 20px;
}

.btn-primary:hover {
  background-color: #1565c0;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-top: 24px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  color: #999;
}

.empty-state h3 {
  color: #666;
  margin-bottom: 8px;
  font-size: 18px;
}

.empty-state p {
  color: #999;
  font-size: 14px;
}

.table-container {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.accounts-table {
  width: 100%;
  border-collapse: collapse;
}

.accounts-table th {
  background-color: #f5f7fa;
  padding: 16px 12px;
  text-align: left;
  font-weight: 600;
  color: #333;
  font-size: 14px;
  border-bottom: 2px solid #e0e0e0;
}

.accounts-table td {
  padding: 16px 12px;
  border-bottom: 1px solid #eee;
  vertical-align: top;
}

.accounts-table tr:last-child td {
  border-bottom: none;
}

.accounts-table tr:hover {
  background-color: #f9f9f9;
}

/* Адаптивность для мобильных */
@media (max-width: 768px) {
  .accounts-table {
    display: block;
    overflow-x: auto;
  }
}
</style>