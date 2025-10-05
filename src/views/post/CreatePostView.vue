<script setup lang="ts">
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import VPostForm from '@/components/post/VPostForm.vue';
import { usePostStore } from '@/stores/post/post.store';
import type { PostRequest } from '@/interfaces/post.interface';

const router = useRouter();
const postStore = usePostStore();

const postModel = reactive<PostRequest>({
  userProfileId: '', 
  imageUrl: '',
  caption: ''
});

const createPost = async (postData: PostRequest) => {
  try {
    console.log('Creating post with data:', postData);
    const result = await postStore.createPost(postData);
    
    if (result) {
      router.push('/posts');
    }
  } catch (error) {
    console.error('Error in createPost:', error);
  }
};
</script>

<template>
  <main class="w-full min-h-screen bg-whitept-24 py-10 px-4 overflow-y-auto">
    <div class="mx-auto w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6 md:p-8 flex flex-col gap-4">
      <h1 class="text-pink-600 font-bold text-xl">Buat Post Baru</h1>
      <VPostForm :profileModel="postModel" :action="createPost" />
    </div>
  </main>
</template>

