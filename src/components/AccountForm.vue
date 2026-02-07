<template>
  <tr class="account-row">
    <!-- Метки -->
    <td>
      <div class="form-group">
        <input
            v-model="localLabel"
            type="text"
            class="input"
            :class="{ 'input-error': labelError }"
            maxlength="50"
            @blur="validateAndSave"
            placeholder="Введите метки"
        />
        <div v-if="labelError" class="error-text">Макс. 50 символов</div>
      </div>
    </td>

    <!-- Тип записи -->
    <td>
      <div class="form-group">
        <select
            v-model="localType"
            class="select"
            @change="handleTypeChange"
        >
          <option value="Local">Локальная</option>
          <option value="LDAP">LDAP</option>
        </select>
      </div>
    </td>

    <!-- Логин -->
    <td>
      <div class="form-group">
        <input
            v-model="localLogin"
            type="text"
            class="input"
            :class="{ 'input-error': loginError }"
            maxlength="100"
            @blur="validateAndSave"
            placeholder="Введите логин"
        />
        <div v-if="loginError" class="error-text">Обязательное поле</div>
      </div>
    </td>

    <!-- Пароль -->
    <td>
      <div class="form-group" v-if="showPassword">
        <div class="password-field">
          <input
              v-model="localPassword"
              :type="passwordVisible ? 'text' : 'password'"
              class="input"
              :class="{ 'input-error': passwordError }"
              maxlength="100"
              @blur="validateAndSave"
              placeholder="Введите пароль"
          />
          <button
              type="button"
              @click="togglePasswordVisibility"
              class="password-toggle"
          >
            {{ passwordVisible ? '🙈' : '👁️' }}
          </button>
        </div>
        <div v-if="passwordError" class="error-text">Обязательное поле</div>
      </div>
      <div class="form-group" v-else>
        <span class="disabled-text">-</span>
      </div>
    </td>

    <!-- Действия -->
    <td>
      <button @click="deleteAccount" class="btn btn-delete" title="Удалить">
        🗑️
      </button>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useAccountsStore } from '@/stores/accounts'
import type { Account, LabelItem } from '@/stores/accounts'

const props = defineProps<{ account: Account }>()
const accountsStore = useAccountsStore()

// Локальное состояние формы
const localLabel = ref('')
const localType = ref<'Local' | 'LDAP'>('Local')
const localLogin = ref('')
const localPassword = ref('')
const passwordVisible = ref(false)

// Состояние валидации
const labelError = ref(false)
const loginError = ref(false)
const passwordError = ref(false)

// Вычисляемые свойства
const showPassword = computed(() => localType.value === 'Local')

// Синхронизация с пропсами при изменении
watch(() => props.account, (acc) => {
  localLabel.value = acc.label.map(i => i.text).join(';')
  localType.value = acc.type
  localLogin.value = acc.login
  localPassword.value = acc.password ?? ''
}, { immediate: true, deep: true })

// Обработчик изменения типа записи
const handleTypeChange = () => {
  if (localType.value === 'LDAP') {
    localPassword.value = ''
    validateAndSave()
  }
}

// Переключение видимости пароля
const togglePasswordVisibility = () => {
  passwordVisible.value = !passwordVisible.value
}

// Валидация и сохранение
const validateAndSave = () => {
  // Сброс ошибок
  labelError.value = false
  loginError.value = false
  passwordError.value = false

  // Валидация метки (только длина)
  if (localLabel.value.length > 50) {
    labelError.value = true
  }

  // Валидация логина
  if (!localLogin.value.trim() || localLogin.value.length > 100) {
    loginError.value = true
  }

  // Валидация пароля (только для локального типа)
  if (showPassword.value && (!localPassword.value.trim() || localPassword.value.length > 100)) {
    passwordError.value = true
  }

  // Сохранение при валидных данных
  if (!labelError.value && !loginError.value && !passwordError.value) {
    // Преобразование метки в массив объектов
    const label: LabelItem[] = localLabel.value
        .split(';')
        .map(text => text.trim())
        .filter(text => text !== '')
        .map(text => ({ text }))

    accountsStore.updateAccount(props.account.id, {
      label,
      type: localType.value,
      login: localLogin.value.trim(),
      password: localType.value === 'Local' ? localPassword.value : null
    })
  }
}

// Удаление записи
const deleteAccount = () => {
  accountsStore.deleteAccount(props.account.id)
}
</script>

<style scoped>
.account-row {
  transition: background-color 0.2s;
}

.form-group {
  min-width: 120px;
}

.input,
.select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.input:focus,
.select:focus {
  outline: none;
  border-color: #1976d2;
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.2);
}

.input-error {
  border-color: #f44336 !important;
}

.error-text {
  color: #f44336;
  font-size: 11px;
  margin-top: 4px;
}

.password-field {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: #666;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-toggle:hover {
  color: #333;
}

.disabled-text {
  color: #999;
  font-style: italic;
}

.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
  background: none;
}

.btn-delete {
  color: #f44336;
  font-size: 18px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-delete:hover {
  background-color: #fdeeee;
  border-radius: 50%;
}
</style>