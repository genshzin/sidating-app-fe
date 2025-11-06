<script setup lang="ts">
import VDropdown from '../common/VDropdown.vue'
import { ref, watch, onMounted } from 'vue'
import { useUserProfileStore } from '@/stores/profile/profile.store'
import type { UserProfile } from '@/interfaces/profile.interface'
import { isAdmin } from '@/lib/rbac'

const props = defineProps<{
  modelValue: { userId: string, sort: string }
}>()
const emit = defineEmits(['update:modelValue'])

const userProfileStore = useUserProfileStore()
const filter = ref({ ...props.modelValue })

onMounted(async () => {
  if (isAdmin()) {
    await userProfileStore.fetchProfiles()
  }
})

watch(filter, (val) => {
  emit('update:modelValue', val)
}, { deep: true })

</script>

<template>
  <div class="flex gap-4 items-end">
    <VDropdown v-if="isAdmin()" v-model="filter.userId" label="Filter User" id="filter-user">
      <option value="">Semua User</option>
      <option v-for="u in userProfileStore.profiles" :key="u.id" :value="u.id">{{ u.name }}</option>
    </VDropdown>
    <VDropdown v-model="filter.sort" label="Urutkan" id="sort">
      <option value="desc">Terbaru</option>
      <option value="asc">Terlama</option>
    </VDropdown>
  </div>
</template>
