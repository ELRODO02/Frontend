<template>
  <BaseCard width="min-w-[800px]" customClass="shadow-xl">
    <div class="flex items-center gap-2 mb-4">
      <IconWarning class="w-6 h-6" />
      <h1 class="text-2xl font-semibold text-neutral">Registrar Usuario</h1>
    </div>
    <AuthRegisterForm />
    <div class="mt-4 text-sm">
      <span>¿Ya tienes cuenta?</span>
      <NuxtLink to="/" class="link link-primary ml-1">Iniciar Sesión</NuxtLink>
    </div>
  </BaseCard>
</template>

<script lang="ts" setup>
  definePageMeta({ layout: 'auth' });
</script>
