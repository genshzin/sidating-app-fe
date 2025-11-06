<script setup lang="ts">
import { reactive, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import VPostForm from '@/components/post/VPostForm.vue';
import { usePostStore } from '@/stores/post/post.store';
import type { PostRequest } from '@/interfaces/post.interface';
import { canAccessPost } from '@/lib/rbac';

const route = useRoute();
const router = useRouter();
const postStore = usePostStore();

const postId = route.params.id as string;

const postModel = reactive<PostRequest>({
  userProfileId: '', 
  imageUrl: '',
  caption: ''
});

onMounted(async () => {
  const existingPost = await postStore.getPostById(postId);
  
  if (!existingPost) {
    router.replace('/posts');
    return;
  }
  if (!canAccessPost(existingPost.userProfileId)) {
    router.replace('/');
    return;
  }
  
  postModel.userProfileId = existingPost.userProfileId;
  postModel.imageUrl = existingPost.imageUrl;
  postModel.caption = existingPost.caption;
});

const updatePost = async (postData: PostRequest) => {
  try {
    console.log('Updating post with data:', postData);
    const result = await postStore.updatePost(postId, postData);
    
    if (result) {
      router.push(`/posts/${postId}`);
    }
  } catch (error) {
    console.error('Error in updatePost:', error);
  }
};
</script>

<template>
  <main class="w-full min-h-screen bg-pink-500/20 pt-24 py-10 px-4 overflow-y-auto">
    <div
      class="mx-auto w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6 md:p-8 flex flex-col gap-4"
    >
      <h1 class="text-pink-600 font-bold text-xl">Edit Post</h1>
      <div v-if="postStore.loading" class="text-center py-4">
        <div class="inline-block animate-spin h-6 w-6 border-4 border-pink-500 border-t-transparent rounded-full"></div>
        <p class="mt-2 text-gray-600">Memuat data post...</p>
      </div>
      <VPostForm v-else :profileModel="postModel" :action="updatePost" />
    </div>
  </main>
</template>

