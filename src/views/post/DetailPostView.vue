<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostStore } from '@/stores/post/post.store'
import { useUserProfileStore } from '@/stores/profile/profile.store'
import VButton from '@/components/common/VButton.vue'
import VDeletePostButton from '@/components/post/VDeletePostButton.vue'
import VSelect from '@/components/common/VSelect.vue'
import VReplySection from '@/components/Reply.vue'
import type { Post } from '@/interfaces/post.interface'
import { canAccessPost, canSelectAnyUserForPost, getEnforcedUserIdForPost } from '@/lib/rbac'

const route = useRoute()
const router = useRouter()
const postStore = usePostStore()
const userProfileStore = useUserProfileStore()
const postId = route.params.id as string
const post = ref<Post | null>(null)

const selectedUserId = ref('')

const getPost = async () => {
  post.value = await postStore.getPostById(postId)
}

onMounted(async () => {
  if (canSelectAnyUserForPost()) {
    await userProfileStore.fetchProfiles()
  }
  await getPost()

  if (!post.value) {
    router.replace('/posts')
  }
  const enforcedId = getEnforcedUserIdForPost()
  if (enforcedId) {
    selectedUserId.value = enforcedId
  }
})
console.log(post)

// Like button logic
const likeLoading = ref(false)
const likePost = async () => {
  if (!post.value) return
  likeLoading.value = true
  const userId = canSelectAnyUserForPost() ? selectedUserId.value : (getEnforcedUserIdForPost() || '')
  if (userId) {
    await postStore.likePost(post.value.id, userId)
    await getPost()
  }
  likeLoading.value = false
}

const goEdit = () => router.push(`/posts/${post.value?.id}/edit`)
</script>

<template>
  <div v-if="postStore.loading" class="max-w-xl mx-auto bg-white rounded-xl shadow p-6 mt-10 text-center">
    <div class="inline-block animate-spin h-8 w-8 border-4 border-pink-500 border-t-transparent rounded-full"></div>
    <p class="mt-2 text-gray-600">Memuat post...</p>
  </div>

  <div v-else-if="post" class="max-w-xl mx-auto bg-white rounded-xl shadow p-6 mt-10 flex flex-col gap-4">
    <img :src="post.imageUrl" class="w-full h-64 object-cover rounded" />
    <div class="flex flex-col gap-0.5">
      <span>
        <span class="font-bold text-pink-600 text-lg">{{ post.userProfileName }}</span>
        <span class="text-xs text-gray-400 ml-2">({{ post.userProfileId }})</span>
      </span>
      <span class="text-xs text-gray-400">{{ post.timeAgo }}</span>
    </div>
    <div class="text-lg">{{ post.caption }}</div>
    <!-- Like user select, button and count -->
    <div class="flex items-center gap-2 mt-2">
      <template v-if="canSelectAnyUserForPost()">
        <VSelect v-model="selectedUserId" id="like-user" name="like-user" required style="min-width: 160px;">
          <option value="">Pilih User...</option>
          <option v-for="profile in userProfileStore.profiles" :key="profile.id" :value="profile.id">
            {{ profile.name }}
          </option>
        </VSelect>
      </template>
      <VButton @click="likePost" :disabled="likeLoading" class="like-button">
        <span v-if="likeLoading"
          class="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-1"></span>
        ♥ Like
      </VButton>
      <span class="text-pink-600 font-semibold">{{ post.likeCount }}</span>
      <span class="text-gray-500 text-sm">likes</span>
    </div>
    <div class="flex gap-2 mt-2">
      <VButton @click="router.back()" class="back-button">Back</VButton>
      <VButton v-if="canAccessPost(post.userProfileId)" @click="goEdit" class="edit-button">Edit</VButton>
      <VDeletePostButton v-if="canAccessPost(post.userProfileId)" :postId="post.id" />
    </div>
    <!-- Reply Section -->
    <div class="mt-8 pt-8 border-t border-gray-200">
      <VReplySection :postId="postId" />
    </div>
  </div>
  <div v-else class="text-center py-10 text-gray-400">Post tidak ditemukan.</div>
</template>

<style scoped>
@reference "@/assets/main.css";

.back-button {
  @apply bg-slate-600 hover:bg-slate-800 text-white
}

.edit-button {
  @apply bg-yellow-400 hover:bg-yellow-500 text-white
}

.like-button {
  @apply bg-pink-500 hover:bg-pink-600 text-white
}
</style>
