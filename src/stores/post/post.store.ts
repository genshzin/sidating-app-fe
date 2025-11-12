import type { Post, PostRequest } from '../../interfaces/post.interface';
import { defineStore } from 'pinia';
import axios from 'axios';
import { toast } from 'vue-sonner';
import type { CommonResponseInterface } from '@/interfaces/common.response.interface';
import { getAuthToken, handleAuthError } from '@/lib/auth';

const basePostUrl = import.meta.env.VITE_API_URL + '/posts';

export const usePostStore = defineStore('post', {
  state: () => ({
    posts: [] as Post[],
    loading: false,
    error: null as null | string,
  }),
  actions: {
    async fetchPosts() {
      this.loading = true;
      this.error = null;

      try {
        const token = getAuthToken();
        const response = await axios.get<CommonResponseInterface<Post[]>>(basePostUrl, {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.posts = response.data.data;
        if (this.posts.length === 0) {
          toast.warning('Data post kosong');
        }
        else {
          toast.success('Data post berhasil dimuat');
        }
        return response.data.data;
      } catch (error: any) {
        if (axios.isAxiosError(error) && error.response) {
          const router = (await import('vue-router')).useRouter();
          await handleAuthError(error.response.status, router);
        }
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error saat memuat post: ${this.error}`);
      } finally {
        this.loading = false;
      }
    },

    async getPostById(postId: string) {
      this.loading = true;
      this.error = null;
      try {
        const token = getAuthToken();

        const response = await axios.get<CommonResponseInterface<Post>>(`${basePostUrl}/${postId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
  
        return response.data.data;
      } catch (error: any) {
        
        if (axios.isAxiosError(error) && error.response) {
          const router = (await import('vue-router')).useRouter();
          await handleAuthError(error.response.status, router);
        }
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error saat memuat post: ${this.error}`);
        return null;
      } finally {
        this.loading = false;
      }
    },

    async createPost(postData: PostRequest) {
      this.loading = true;
      this.error = null;

      try {        
        const token = getAuthToken();
        const response = await axios.post<CommonResponseInterface<Post>>(`${basePostUrl}/create`, postData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        this.posts.push(response.data.data);
        toast.success('Post berhasil dibuat');
        return response.data.data;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';

        if (axios.isAxiosError(error) && error.response) {
          const router = (await import('vue-router')).useRouter();
          await handleAuthError(error.response.status, router);
        }
        if (error.response) {          
          if (error.response.status === 400) {
            toast.warning(`Gagal membuat post: ${error.response.data.message || 'Data tidak valid atau ada kesalahan pada permintaan.'}`);
          } else {
            toast.error(`Error saat membuat post: ${this.error}`);
          }
        } else {
          toast.error(`Error saat membuat post: ${this.error}`);
        }
        return null;
      } finally {
        this.loading = false;
      }
    },

    async updatePost(postId: string, postData: PostRequest) {
      this.loading = true;
      this.error = null;

      try {
        const token = getAuthToken();
        const response = await axios.put<CommonResponseInterface<Post>>(`${basePostUrl}/update`, {
          id: postId,
          ...postData
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Post berhasil diperbarui');
        return response.data.data;

      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        if (axios.isAxiosError(error) && error.response) {
          const router = (await import('vue-router')).useRouter();
          await handleAuthError(error.response.status, router);
        }
        if (error.response && error.response.status === 400) {
          toast.warning('Gagal memperbarui post: Data tidak valid atau ada kesalahan pada permintaan.');
        } else if (error.response && error.response.status === 404) {
          toast.warning('Post tidak ditemukan: Data post yang akan diperbarui tidak ditemukan.');
        } else {
          toast.error(`Error saat memperbarui post: ${this.error}`);
        }
      } finally {
        this.loading = false;
      }
    },

    async deletePost(postId: string) {
      this.loading = true;
      this.error = null;
      try {
        const token = getAuthToken();
        await axios.delete<CommonResponseInterface<void>>(`${basePostUrl}/delete`, {
          data: { id: postId },
          headers: { Authorization: `Bearer ${token}` }
        });
        await this.fetchPosts();
        toast.success('Post berhasil dihapus');
        return true;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        if (axios.isAxiosError(error) && error.response) {
          const router = (await import('vue-router')).useRouter();
          await handleAuthError(error.response.status, router);
        }
        if (error.response && error.response.status === 404) {
          toast.warning('Post tidak ditemukan: Data post yang akan dihapus tidak ditemukan.');
        } else {
          toast.error(`Error saat menghapus post: ${this.error}`);
        }
        return false;
      } finally {
        this.loading = false;
      }
    },

    async likePost(postId: string, userId: string) {
      this.loading = true;
      this.error = null;
      try {
        const token = getAuthToken();
        await axios.post<CommonResponseInterface<void>>(`${basePostUrl}/like`, {
          id: postId,
          userProfileId: userId
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        await this.fetchPosts();
        toast.success('Post berhasil disukai');
        return true;
      } catch (error: any) {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        if (axios.isAxiosError(error) && error.response) {
          const router = (await import('vue-router')).useRouter();
          await handleAuthError(error.response.status, router);
        }
        toast.error(`Error saat menyukai post: ${this.error}`);
        return false;
      } finally {
        this.loading = false;
      }
    }
  }
});
