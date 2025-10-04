<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { postService } from '@/services/post.service'
import VPostCard from '@/components/post/VPostCard.vue'
import VPostFilterDropdown from '@/components/post/VPostFilterDropdown.vue'
import VButton from '@/components/common/VButton.vue'

const router = useRouter()
const filter = ref({ userId: '', sort: 'desc' })

const posts = computed(() => {
  let all = postService.getAllPosts()
  if (filter.value.userId) {
    all = all.filter(p => p.userId === filter.value.userId)
  }
  if (filter.value.sort) {
    all = [...all].sort((a, b) =>
      filter.value.sort === 'asc'
        ? a.createdAt.getTime() - b.createdAt.getTime()
        : b.createdAt.getTime() - a.createdAt.getTime()
    )
  }
  return all
})
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 py-10 px-4">
    <div class="max-w-5xl mx-auto flex flex-col gap-6">
      <RouterLink to="/posts/create">
        <VButton class="add-button mb-4">Buat Post Baru</VButton>
      </RouterLink>
      <div class="flex justify-between items-center">
        <VPostFilterDropdown v-model="filter" />
      </div>
      <div v-if="posts.length === 0" class="text-center text-gray-400 py-10">
        Belum ada post.
      </div>
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <VPostCard v-for="post in posts" :key="post.id" :post="post" />
      </div>
    </div>
  </main>
</template>

<style scoped>
@reference "@/assets/main.css";

.add-button { @apply bg-pink-600 hover:bg-pink-800 text-white }
</style>
