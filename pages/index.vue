<template>
  <BaseCard width="min-w-[500px]" customClass="shadow-xl">
    <div class="flex items-center gap-2 mb-4">
      <IconUser class="w-6 h-6" />
      <h1 class="text-2xl font-semibold text-neutral">Iniciar Sesión</h1>
    </div>
    <AuthLoginForm />
    <div class="mt-4 text-sm">
      <span>¿No tienes cuenta?</span>
      <NuxtLink to="/register" class="link link-primary ml-1">Crear una cuenta</NuxtLink>
    </div>
  </BaseCard>
</template>

<script lang="ts" setup>
  definePageMeta({
    layout: 'auth'
  });
</script>
