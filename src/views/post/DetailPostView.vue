<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { postService } from '@/services/post.service'
import { profileService } from '@/services/profile.service'
import VLikeButton from '@/components/post/VLikeButton.vue'
import VButton from '@/components/common/VButton.vue'
import VDeletePostButton from '@/components/post/VDeletePostButton.vue'

const route = useRoute()
const router = useRouter()
const post = ref(postService.getPost(route.params.id as string))
const user = computed(() => post.value ? profileService.getProfile(post.value.userId) : null)

const goEdit = () => router.push(`/posts/${post.value?.id}/edit`)
</script>

<template>
  <div v-if="post" class="max-w-xl mx-auto bg-white rounded-xl shadow p-6 mt-10 flex flex-col gap-4">
    <img :src="post.imageUrl" class="w-full h-64 object-cover rounded" />
    <div class="flex flex-col gap-0.5">
      <span>
        <span class="font-bold text-pink-600 text-lg">{{ user?.name || 'Unknown User' }}</span>
        <span class="text-xs text-gray-400 ml-2">({{ post.userId }})</span>
      </span>
      <span class="text-xs text-gray-400">{{ post.createdAt.toLocaleString() }}</span>
    </div>
    <div class="text-lg">{{ post.caption }}</div>
    <div class="flex gap-2 mt-2">
      <VLikeButton :postId="post.id" :likes="post.likes" />
      <VButton @click="router.back()" class="back-button">Back</VButton>
      <VButton @click="goEdit" class="edit-button">Edit</VButton>
      <VDeletePostButton :postId="post.id" />
    </div>
  </div>
  <div v-else class="text-center py-10 text-gray-400">Post tidak ditemukan.</div>
</template>

<style scoped>
@reference "@/assets/main.css";

.back-button { @apply bg-slate-600 hover:bg-slate-800 text-white}
.edit-button { @apply bg-yellow-400 hover:bg-yellow-500 text-white }
</style>
