<template>
<h1 class="text-2xl font-bold">
    Bienvenido al Dashboard {{ user?.nombre }}</h1>
    <p class="mt-2">Rol: {{ user?.rol }}</p>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
});

import { useAuthStore } from '~/stores/auth';
const auth = useAuthStore();
const user = auth.user;
</script>