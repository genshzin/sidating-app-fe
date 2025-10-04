<script setup lang="ts">
import { postService } from '@/services/post.service'
import { toast } from 'vue-sonner'
import { useRouter } from 'vue-router'
import VButton from '@/components/common/VButton.vue'

const props = defineProps<{ postId: string }>()
const emit = defineEmits(['deleted'])
const router = useRouter()

const handleDelete = () => {
  if (postService.deletePost(props.postId)) {
    toast.success('Post berhasil dihapus')
    emit('deleted', props.postId)
    // Optional: redirect jika di detail
    if (router.currentRoute.value.name === 'detail-post') {
      router.push('/posts')
    }
  } else {
    toast.error('Gagal menghapus post')
  }
}
</script>

<template>
  <VButton @click="handleDelete" class="delete-button">Hapus</VButton>
</template>

<style scoped>
@reference "@/assets/main.css";

.delete-button { @apply bg-red-500 hover:bg-red-700 text-white }
</style>
