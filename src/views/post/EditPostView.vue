<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { postService } from '@/services/post.service'
import VPostForm from '@/components/post/VPostForm.vue'
import type { PostRequest } from '@/interfaces/post.inteface'
import { toast } from 'vue-sonner'

const route = useRoute()
const router = useRouter()
const postId = route.params.id as string

const postModel = reactive<PostRequest>({
  userId: '',
  imageUrl: '',
  caption: '',
})

onMounted(() => {
  const post = postService.getPost(postId)
  if (post) {
    postModel.userId = post.userId
    postModel.imageUrl = post.imageUrl
    postModel.caption = post.caption
  } else {
    toast.error('Post tidak ditemukan')
    router.replace('/posts')
  }
})

const updatePost = async (bodyRequest: PostRequest) => {
  const updated = postService.updatePost(postId, bodyRequest)
  if (updated) {
    toast.success('Post berhasil diupdate')
    router.push('/posts')
  } else {
    toast.error('Gagal update post')
  }
}
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 py-10 px-4">
    <div class="mx-auto w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6 md:p-8 flex flex-col gap-4">
      <h1 class="text-pink-600 font-bold text-2xl mb-2">Edit Post</h1>
      <VPostForm :postModel="postModel" :action="updatePost" />
    </div>
  </main>
</template>
