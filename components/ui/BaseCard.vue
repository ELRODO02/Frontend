<template>
  <div
    class="card bg-base-100 border border-base-300 p-6 rounded-xl shadow-lg"
    :class="[width, customClass]"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
  defineProps<{
    width?: string;
    customClass?: string;
  }>();
</script>
