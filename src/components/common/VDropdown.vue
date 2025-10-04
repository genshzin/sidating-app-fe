<template>
  <div>
    <label v-if="label" :for="id" class="block mb-1 text-sm font-medium">{{ label }}</label>
    <select
      :id="id"
      :name="name"
      class="border rounded px-6 py-2 w-full"
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target && ($event.target as HTMLSelectElement).value)"
    >
      <slot />
    </select>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string | number
  label?: string
  id?: string
  name?: string
}>()
defineEmits(['update:modelValue'])
</script>
