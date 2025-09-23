<template>
  <button
    class="btn w-full"
    :type="type || 'button'"
    :class="[variant ? `btn-${variant}` : 'btn-primary', loading ? 'loading' : '']"
  >
    <slot />
  </button>
</template>

<script lang="ts" setup>
  defineProps<{
    type?: 'button' | 'submit' | 'reset';
    loading?: boolean;
    variant?: 'primary' | 'secondary' | 'accent' | 'neutral';
  }>();
</script>
