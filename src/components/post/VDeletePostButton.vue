<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePostStore } from '@/stores/post/post.store'
import VButton from '@/components/common/VButton.vue'
const props = defineProps<{ postId: string }>()
const emit = defineEmits(['deleted'])
const router = useRouter()
const postStore = usePostStore()

const handleDelete = async () => {
  const success = await postStore.deletePost(props.postId)
  if (success) {
    emit('deleted', props.postId)
    router.push('/posts')
  }
}
</script>

<template>
  <VButton 
    @click="handleDelete" 
    :disabled="postStore.loading" 
    class="delete-button"
  >
    <span v-if="postStore.loading" class="inline-block animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></span>
    Hapus
  </VButton>
</template>

<style scoped>
@reference "@/assets/main.css";
.delete-button { @apply bg-red-500 hover:bg-red-700 text-white }
</style>
      