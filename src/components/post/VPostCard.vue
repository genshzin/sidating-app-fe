<script setup lang="ts">
import { computed } from 'vue'
import { profileService } from '@/services/profile.service'
import VLikeButton from './VLikeButton.vue'
import VButton from '@/components/common/VButton.vue'
import VDeletePostButton from './VDeletePostButton.vue'
import type { Post } from '@/interfaces/post.inteface'
import { RouterLink } from 'vue-router'

const props = defineProps<{ post: Post }>()

const user = computed(() => profileService.getProfile(props.post.userId))
</script>

<template>
  <div class="rounded-xl shadow bg-white flex flex-col overflow-hidden">
    <img v-if="post.imageUrl" :src="post.imageUrl" class="w-full h-48 object-cover" />
    <div class="p-4 flex flex-col gap-2">
      <div>
        <span class="font-bold text-pink-600">{{ user?.name || 'Unknown User' }}</span>
        <span class="text-xs text-gray-400 ml-2">({{ post.userId }})</span>
      </div>
      <div class="text-sm text-gray-700 break-words">{{ post.caption }}</div>
      <div class="flex items-center justify-between mt-2">
        <span class="text-xs text-gray-400">{{ post.createdAt.toLocaleString() }}</span>
        <VLikeButton :postId="post.id" :likes="post.likes" :readonly="true" />
      </div>
      <div class="flex flex-row gap-2 mt-2">
        <RouterLink :to="`/posts/${post.id}`" class="flex-1">
          <VButton class="detail-button w-full">Lihat Detail</VButton>
        </RouterLink>
        <VDeletePostButton :postId="post.id" class="flex-1" />
      </div>
    </div>
  </div>
</template>

<style scoped>
@reference "@/assets/main.css";

.detail-button { @apply bg-blue-600 hover:bg-blue-800 text-white }
</style>
