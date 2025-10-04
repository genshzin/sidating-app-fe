<script setup lang="ts">
const props = defineProps<{
	id: string;
	label?: string | null;
	name?: string;
	modelValue: string;
}>()

// const { id, label, name, modelValue } = props

const emit = defineEmits(['update:modelValue'])
const handleInput = (e: Event) => {
    const target = e.target as HTMLTextAreaElement
    if (target) {
        emit('update:modelValue', target.value)
    }
}
</script>

<template>
    <div class="flex flex-col gap-1 w-full">
        <label :for="props.id" v-if="props.label">{{ props.label }}</label>
        <textarea
            :id="props.id"
            :name="props.name"
            :value="props.modelValue"
            class="rounded-lg"
            @input="handleInput"
        ></textarea>
    </div>
</template>
