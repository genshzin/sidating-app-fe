<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Post } from '@/interfaces/post.interface'


defineProps<{
  post: Post
}>()
</script>

<template>
  <RouterLink :to="`/posts/${post.id}`" class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
    <div class="h-48 overflow-hidden">
      <img :src="post.imageUrl" class="w-full h-full object-cover" :alt="post.caption" />
    </div>
    <div class="p-4 flex flex-col gap-2">
      <div class="flex justify-between items-start">
        <h3 class="font-medium text-pink-600 truncate">{{ post.userProfileName }}</h3>
        <span class="text-xs text-gray-400">{{ post.timeAgo }}</span>
      </div>
      <p class="text-gray-700 line-clamp-2">{{ post.caption }}</p>
      <div class="flex justify-between items-center mt-2">
        <!-- Like count -->
        <span class="text-pink-600 font-semibold flex items-center gap-1">
          ❤️ {{ post.likeCount }}
        </span>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
@reference "@/assets/main.css";

.detail-button { @apply bg-blue-600 hover:bg-blue-800 text-white }
</style>
