<template>
  <form @submit.prevent="onSubmit" class="space-y-2">
    <BaseInput
      label="Usuario"
      placeholder="Escribe el Usuario"
      v-model="form.usuario"
      required
    />
    <BaseInput
      label="Password"
      placeholder="**********"
      v-model="form.password"
      type="password"
      required
    />
    <!-- No dispares onSubmit por click; ya lo maneja el @submit del form -->
    <BaseButton type="submit" class="mt-2">Entrar</BaseButton>
  </form>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'
import type { LoginPayload } from '@/types/empleado'

const auth = useAuthStore()

const form = reactive<LoginPayload>({
  usuario: '',
  password: ''
})

const onSubmit = async (e: Event) => {
  e.preventDefault()
  console.log('@@@ submit => login', form)
  try {
    await auth.login(form)
    navigateTo('/dashboard');
    console.log('@@@ success => login')
  } catch (error) {
    console.error('@@@ error => login', error)
  }
}
</script>