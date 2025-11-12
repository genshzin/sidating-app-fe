import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import axios from 'axios';
import type {
  Reply,
  CreateReplyRequest,
  UpdateReplyRequest,
  DeleteReplyRequest,
  ReplyResponse
} from '@/interfaces/reply.interface';
import { getAuthToken } from '@/lib/auth';

const API_URL = import.meta.env.VITE_BE2_API_URL || 'http://localhost:8081/api';

const getHeaders = () => {
  const token = getAuthToken();
  return {
    Authorization: token ? `Bearer ${token}` : ''
  };
};

export const useReplyStore = defineStore('reply', () => {
  const replies = ref<Reply[]>([]);
  const currentReply = ref<Reply | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const getRepliesByPost = computed(() => (postId: string) => {
    return replies.value.filter(reply => reply.postId === postId);
  });

  async function fetchAllReplies() {
    loading.value = true;
    error.value = null;
    try {
      const response = await axios.get<ReplyResponse>(`${API_URL}/replies`, {
        headers: getHeaders()
      });
      replies.value = Array.isArray(response.data.data) ? response.data.data : [];
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch replies';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function fetchRepliesByPostId(postId: string) {
    loading.value = true;
    error.value = null;
    try {
      const response = await axios.get<ReplyResponse>(`${API_URL}/replies`, {
        params: { postId },
        headers: getHeaders()
      });
      const data = Array.isArray(response.data.data) ? response.data.data : [];
      replies.value = replies.value.filter(r => r.postId !== postId);
      replies.value.push(...data);
      return data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch replies';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function fetchReplyById(id: string) {
    loading.value = true;
    error.value = null;
    try {
      const response = await axios.get<ReplyResponse>(`${API_URL}/replies/${id}`, {
        headers: getHeaders()
      });
      currentReply.value = response.data.data as Reply;
      return currentReply.value;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch reply';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function createReply(request: CreateReplyRequest) {
    loading.value = true;
    error.value = null;
    try {
      const response = await axios.post<ReplyResponse>(`${API_URL}/replies/create`, request, {
        headers: getHeaders()
      });
      const newReply = response.data.data as Reply;
      replies.value.unshift(newReply);
      return newReply;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to create reply';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function updateReply(request: UpdateReplyRequest) {
    loading.value = true;
    error.value = null;
    try {
      const response = await axios.put<ReplyResponse>(`${API_URL}/replies/update`, request, {
        headers: getHeaders()
      });
      const updatedReply = response.data.data as Reply;
      const index = replies.value.findIndex(r => r.id === request.id);
      if (index !== -1) {
        replies.value[index] = updatedReply;
      }
      if (currentReply.value && currentReply.value.id === request.id) {
        currentReply.value = updatedReply;
      }
      return updatedReply;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to update reply';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function deleteReply(request: DeleteReplyRequest) {
    loading.value = true;
    error.value = null;
    try {
      await axios.delete(`${API_URL}/replies/delete`, {
        headers: getHeaders(),
        data: request
      });
      replies.value = replies.value.filter(r => r.id !== request.id);
      if (currentReply.value && currentReply.value.id === request.id) {
        currentReply.value = null;
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to delete reply';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  function clearError() {
    error.value = null;
  }

  return {
    replies,
    currentReply,
    loading,
    error,
    getRepliesByPost,
    fetchAllReplies,
    fetchRepliesByPostId,
    fetchReplyById,
    createReply,
    updateReply,
    deleteReply,
    clearError
  };
});
