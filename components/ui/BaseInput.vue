<template>
  <label class="form-control w-full mb-3">
    <div class="label" v-if="label">
      <span class="label-text font-medium">
        {{ label }}
      </span>
    </div>
    <input
      class="input input-bordered w-full"
      :id="inputId"
      :type="type"
      :placeholder="placeholder"
      :required="required"
      :value="modelValue"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
  </label>
</template>

<script lang="ts" setup>
  import { computed } from 'vue';

  const props = withDefaults(
    defineProps<{
      id?: string;
      type?: string;
      label?: string;
      placeholder?: string;
      modelValue: string;
      required?: boolean;
    }>(),
    {
      type: 'text',
      required: false
    }
  );

  const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>();
  const inputId = computed(() => props.id || `inp-${Math.random().toString(36).slice(2)}`);
</script>
