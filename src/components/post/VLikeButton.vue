<script setup lang="ts">
import { ref } from 'vue'
import { postService } from '@/services/post.service'
import { profileService } from '@/services/profile.service'
import type { UserProfile } from '@/interfaces/profile.interface'

const props = defineProps<{ postId: string, likes: string[], readonly?: boolean }>()

const users = profileService.getAllProfiles()
const selectedUser = ref('')

const liked = ref(false)

const handleLike = () => {
  if (!selectedUser.value) return
  if (!props.likes.includes(selectedUser.value)) {
    postService.likePost(props.postId, selectedUser.value)
    liked.value = true
  }
}
</script>

<template>
  <div v-if="props.readonly" class="flex items-center gap-1">
    <span class="text-pink-600 text-xl">♥</span>
    <span class="text-base">{{ props.likes.length }}</span>
  </div>
  <div v-else class="flex items-center gap-1">
    <select v-model="selectedUser" class="border rounded px-2 py-1 text-base">
      <option value="">Pilih User</option>
      <option v-for="u in users" :key="u.id" :value="u.id">{{ u.name }}</option>
    </select>
    <button
      @click="handleLike"
      :class="['flex items-center gap-1', liked ? 'text-pink-600' : 'text-gray-400', 'text-xl', 'px-4', 'py-2', 'rounded']"
      :disabled="!selectedUser"
    >
      <span>♥</span>
      <span>{{ props.likes.length }}</span>
    </button>
  </div>
</template>
