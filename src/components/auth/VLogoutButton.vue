<script setup lang="ts">
import VButton from '../common/VButton.vue'
import { useAuthStore } from '@/stores/auth/auth.store'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <VButton @click="handleLogout" class="bg-red-600 hover:bg-red-800 text-white px-6 py-2 rounded-xs">
    Logout
  </VButton>
</template>
