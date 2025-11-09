<script setup lang="ts">
import VInput from '../common/VInput.vue';
import VTextArea from '../common/VTextArea.vue';
import VButton from '../common/VButton.vue';
import VSelect from '../common/VSelect.vue';
import { type PropType, toRefs, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import type { PostRequest } from '@/interfaces/post.interface';
import { useUserProfileStore } from '@/stores/profile/profile.store';
import { canSelectAnyUserForPost, getEnforcedUserIdForPost } from '@/lib/rbac';

const router = useRouter();
const userProfileStore = useUserProfileStore();

const props = defineProps({
  action: {
    type: Function as PropType<(data: PostRequest) => Promise<void>>,
    required: true,
  },
  profileModel: {
    type: Object as PropType<PostRequest>,
    required: true,
  }
});

const model = toRefs(props.profileModel);

const emit = defineEmits(['update:modelValue']);

watch(() => model, (newValue) => {
  emit('update:modelValue', newValue);
}, { deep: true });

onMounted(async () => {
  if (canSelectAnyUserForPost()) {
    await userProfileStore.fetchProfiles();
  }
  const enforcedId = getEnforcedUserIdForPost();
  if (enforcedId && !canSelectAnyUserForPost()) {
    model.userProfileId.value = enforcedId;
  }
});

const handleSubmit = async () => {
  const postData: PostRequest = {
    userProfileId: canSelectAnyUserForPost() ? model.userProfileId.value : (getEnforcedUserIdForPost() || ''), 
    imageUrl: model.imageUrl.value,
    caption: model.caption.value
  };
  
  
  await props.action(postData);
};
</script>

<template>
  <div v-if="userProfileStore.loading" class="text-center py-4">
    <div class="inline-block animate-spin h-6 w-6 border-4 border-pink-500 border-t-transparent rounded-full"></div>
    <p class="mt-2 text-gray-600">Memuat data profile...</p>
  </div>
  
  <form v-else @submit.prevent="handleSubmit" class="flex flex-col gap-6 py-4">
    <template v-if="canSelectAnyUserForPost()">
      <VSelect v-model="model.userProfileId.value" id="userProfileId" name="userProfileId" label="Nama User" required>
        <option value="">Pilih User...</option>
        <option v-for="profile in userProfileStore.profiles" :key="profile.id" :value="profile.id">
          {{ profile.name }}
        </option>
      </VSelect>
      <div v-if="model.userProfileId.value" class="text-xs text-gray-400 mb-2 ml-1">
        User ID: {{ model.userProfileId.value }}
      </div>
    </template>
    <VInput v-model="model.imageUrl.value" id="imageUrl" name="imageUrl" label="URL Gambar" required />
    <VTextArea v-model="model.caption.value" id="caption" name="caption" label="Caption" required />
    <div class="flex justify-end gap-2 pt-4">
      <VButton @click="router.back()" type="button" class="bg-gray-200 hover:bg-gray-300 text-gray-700">Kembali</VButton>
      <VButton type="submit" class="bg-pink-600 hover:bg-pink-800 text-white">Posting</VButton>
    </div>
  </form>
</template>

<style scoped>
</style>
