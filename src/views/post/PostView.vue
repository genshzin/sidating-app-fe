<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import VPostCard from '@/components/post/VPostCard.vue'
import VPostFilterDropdown from '@/components/post/VPostFilterDropdown.vue'
import VButton from '@/components/common/VButton.vue'
import { usePostStore } from '@/stores/post/post.store'

const router = useRouter()
const postStore = usePostStore()
const filter = ref({ userId: '', sort: 'desc' })

onMounted(async () => {
  await postStore.fetchPosts()
})

const filteredPosts = computed(() => {
  let all = [...postStore.posts]
  
  if (filter.value.userId) {
    all = all.filter(p => p.userProfileId === filter.value.userId)
  }
  
  if (filter.value.sort) {
    all = all.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()
      return filter.value.sort === 'asc'
        ? dateA - dateB
        : dateB - dateA
    })
  }
  
  return all
})
</script>

<template>
  <main class="w-full min-h-screen bg-white pt-24 py-10 px-4">
    <div class="max-w-5xl mx-auto flex flex-col gap-6">
      <RouterLink to="/posts/create">
        <VButton class="add-button mb-4">Buat Post Baru</VButton>
      </RouterLink>
      <div class="flex justify-between items-center">
        <VPostFilterDropdown v-model="filter" />
      </div>
      
      <div v-if="postStore.loading" class="text-center py-10">
        <div class="inline-block animate-spin h-8 w-8 border-4 border-pink-500 border-t-transparent rounded-full"></div>
        <p class="mt-2 text-gray-600">Memuat posts...</p>
      </div>
      
      <div v-else-if="filteredPosts.length === 0" class="text-center text-gray-400 py-10">
        Belum ada post.
      </div>
      
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <VPostCard v-for="post in filteredPosts" :key="post.id" :post="post" />
      </div>
    </div>
  </main>
</template>

<style scoped>
@reference "@/assets/main.css";

.add-button { @apply bg-pink-600 hover:bg-pink-800 text-white }
</style>
