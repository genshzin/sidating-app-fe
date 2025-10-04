<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { postService } from '@/services/post.service'
import VPostForm from '@/components/post/VPostForm.vue'
import type { PostRequest } from '@/interfaces/post.inteface'
import { toast } from 'vue-sonner'

const router = useRouter();

const postModel = reactive<PostRequest>({
  userId: '',
  imageUrl: '',
  caption: '',
});

const addPost = async (bodyRequest: PostRequest) => {
  if (await postService.createPost(bodyRequest)) {
    router.push('/posts')
  } else {
    toast.error('Failed to create post')
    return
  }
  toast.success('Post created successfully')
}
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 py-10 px-4">
    <div class="mx-auto w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6 md:p-8 flex flex-col gap-4">
      <h1 class="text-pink-600 font-bold text-2xl mb-2">Buat Post Baru</h1>
      <VPostForm :postModel="postModel" :action="addPost" />
    </div>
  </main>
</template>
