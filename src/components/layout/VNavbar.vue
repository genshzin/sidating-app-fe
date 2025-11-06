<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import VLogoutButton from '../auth/VLogoutButton.vue'
import VButton from '../common/VButton.vue'
import { getCurrentUser, getAuthToken } from '@/lib/auth'
import { useAuthStore } from '@/stores/auth/auth.store'

const route = useRoute()
const authStore = useAuthStore()

const currentUser = computed(() => authStore.user ?? getCurrentUser())
const isAuth = computed(() => Boolean((authStore.token ?? getAuthToken()) && currentUser.value))
const isAdminUser = computed(() => {
  const role = currentUser.value?.roleName
  return role === 'Admin' || role?.toUpperCase() === 'ADMIN'
})
const userId = computed(() => currentUser.value?.id)

const getLinkClass = (path: string) =>
  route.path === path ? 'text-pink-600' : 'text-black hover:text-pink-600'
</script>

<template>
  <header class="fixed top-0 left-0 flex items-center w-full gap-4 px-3 py-4 bg-white z-50">
    <RouterLink to="/" class="text-xl font-bold text-pink-600">SiDating</RouterLink>
    <div v-if="isAuth" class="flex flex-1 items-center">
      <nav class="flex gap-4">
        <RouterLink to="/profiles" :class="getLinkClass('/profiles')" v-if="isAdminUser">Profiles</RouterLink>
        <RouterLink to="/posts" :class="getLinkClass('/posts')">Post</RouterLink>
        <RouterLink
          v-if="userId"
          :to="`/profiles/${userId}`"
          :class="getLinkClass(`/profiles/${userId}`)"
        >
          My Profile
        </RouterLink>
      </nav>
    </div>
    <div class="ml-auto">
      <div v-if="isAuth">
        <VLogoutButton />
      </div>
      <RouterLink v-else to="/login" :class="getLinkClass('/login')">
        <VButton class="bg-pink-600 hover:bg-pink-800 text-white px-4 py-2 rounded-xs">
          Login
        </VButton>
      </RouterLink>
    </div>
  </header>
</template>
