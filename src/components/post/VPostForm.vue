<script setup lang="ts">
import VInput from '../common/VInput.vue';
import VTextArea from '../common/VTextArea.vue';
import VButton from '../common/VButton.vue';
import VSelect from '../common/VSelect.vue';
import { type PropType, toRefs, watch, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import type { PostRequest } from '@/interfaces/post.inteface';
import { profileService } from '@/services/profile.service';
import type { UserProfile } from '@/interfaces/profile.interface';

const router = useRouter();

const props = defineProps({
  action: {
    type: Function as PropType<(data: PostRequest) => Promise<void>>,
    required: true,
  },
  postModel: {
    type: Object as PropType<PostRequest>,
    required: true,
  }
});

const model = toRefs(props.postModel);

const emit = defineEmits(['update:modelValue']);

watch(() => model, (newValue) => {
  emit('update:modelValue', newValue);
}, { deep: true });

const profiles = ref<UserProfile[]>([]);

onMounted(() => {
  profiles.value = profileService.getAllProfiles();
});

const handleSubmit = async () => await props.action({
  userId: model.userId.value,
  imageUrl: model.imageUrl.value,
  caption: model.caption.value
});
</script>

<template>
  <form @submit.prevent="handleSubmit" class="flex flex-col gap-6 py-4">
    <VSelect v-model="model.userId.value" id="userId" name="userId" label="Nama User">
      <option value="">Pilih User...</option>
      <option v-for="profile in profiles" :key="profile.id" :value="profile.id">
        {{ profile.name }}
      </option>
    </VSelect>
    <div v-if="model.userId.value" class="text-xs text-gray-400 mb-2 ml-1">
      User ID: {{ model.userId.value }}
    </div>
    <VInput v-model="model.imageUrl.value" id="imageUrl" name="imageUrl" label="URL Gambar" />
    <VTextArea v-model="model.caption.value" id="caption" name="caption" label="Caption" />
    <div class="flex justify-end gap-2 pt-4">
      <VButton @click="router.back()" type="button" class="bg-gray-200 hover:bg-gray-300 text-gray-700">Kembali</VButton>
      <VButton type="submit" class="bg-pink-600 hover:bg-pink-800 text-white">Posting</VButton>
    </div>
  </form>
</template>

<style scoped>
</style>
