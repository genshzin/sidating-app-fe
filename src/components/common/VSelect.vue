<script setup lang="ts">
const props = withDefaults(defineProps<{
	id: string;
	label?: string | null;
	name?: string;
	modelValue: string;
}>(), {
	modelValue: '',
})

const { id, label, name, modelValue } = props

const emit = defineEmits(['update:modelValue'])
const handleInput = (e: Event) => {
	const target = e.target as HTMLSelectElement
	if (target) {
		emit('update:modelValue', target.value)
	}
}
</script>

<template>
	<div class="flex flex-col gap-1 w-full">
		<label :for="id" v-if="label">{{ label }}</label>
		<select
			:id="id"
			:name="name"
			:value="modelValue"
			class="rounded-lg"
			@input="handleInput"
		>
			<slot></slot>
		</select>
	</div>
</template>
