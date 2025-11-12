import type { UserProfile, UserProfileRequest } from '@/interfaces/profile.interface';
import { defineStore } from 'pinia'
import axios from "axios";
import { toast } from 'vue-sonner';
import type { CommonResponseInterface } from '@/interfaces/common.response.interface';
import { handleAuthError, getAuthToken } from '@/lib/auth';

const baseUserProfileUrl = import.meta.env.VITE_API_URL + '/profile';

export const useUserProfileStore = defineStore('userProfile', {
    state: () => ({
        profiles: [] as UserProfile[],
        loading: false,
        error: null as null | string,
    }),
    actions: {
        async fetchProfiles() {
            this.loading = true;
            this.error = null;
            const token = getAuthToken();
            
            try {
                const response = await axios.get<CommonResponseInterface<UserProfile[]>>(baseUserProfileUrl, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                this.profiles = response.data.data;
                if (this.profiles.length === 0) {
                    toast.warning('Data profil kosong')
                }
                else {
                    toast.success('Data profil berhasil dimuat')
                }
                return response.data.data;
            } catch (error: any) {
                if (axios.isAxiosError(error) && error.response) {
                    const router = (await import('vue-router')).useRouter();
                    await handleAuthError(error.response.status, router);
                }
                this.error = error instanceof Error ? error.message : 'Unknown error';
                toast.error(`Error saat memuat profil: ${this.error}`);
            } finally {
                this.loading = false;
            }
        },

        async getProfileById(profileId: string) {
            this.loading = true;
            this.error = null;
            const token = getAuthToken();
            try {
                const response = await axios.get<CommonResponseInterface<UserProfile>>(`${baseUserProfileUrl}/${profileId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                return response.data.data;
            } catch (error) {
                if (axios.isAxiosError(error) && error.response) {
                    const router = (await import('vue-router')).useRouter();
                    await handleAuthError(error.response.status, router);
                }
                this.error = error instanceof Error ? error.message : 'Unknown error';
                toast.error(`Error saat memuat profil: ${this.error}`);
                return null;
            } finally {
                this.loading = false;
            }
        },

        async createProfile(profileData: UserProfileRequest & { username?: string; password?: string; roleName?: string }) {
            this.loading = true;
            this.error = null;

            try {

                const requestData = {
                    ...profileData,
                    username: profileData.username || '',
                    password: profileData.password || '', 
                    roleName: profileData.roleName || 'User',
                    isActive: true
                };

                const response = await axios.post<CommonResponseInterface<UserProfile>>(`${baseUserProfileUrl}/create`, requestData);
                this.profiles.push(response.data.data);
                
                toast.success('Profil berhasil dibuat');
                return response.data.data;
            } catch (error: any) {
                this.error = error instanceof Error ? error.message : 'Unknown error';
                if (error.response && error.response.status === 400) {
                    const errorMessage = error.response.data?.message || 'Data tidak valid atau ada kesalahan pada permintaan.';
                    toast.warning(`Gagal membuat profil: ${errorMessage}`);
                } else if (error.response && error.response.status === 500) {
                    const errorMessage = error.response.data?.message || 'Username sudah digunakan.';
                    toast.warning(`Gagal membuat profil: ${errorMessage}`);
                } else {
                    toast.error(`Error saat membuat profil: ${this.error}`);
                }
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async updateProfile(profileData: UserProfileRequest, router: any) {
            this.loading = true;
            this.error = null;
            const token = getAuthToken();

            try {
                const response = await axios.put<CommonResponseInterface<UserProfile>>(`${baseUserProfileUrl}/update`, profileData, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                toast.success('Profil berhasil diperbarui');
                return response.data.data;
            } catch (error: any) {
                if (axios.isAxiosError(error) && error.response) {
                    await handleAuthError(error.response.status, router);
                }
                this.error = error instanceof Error ? error.message : 'Unknown error';
                if (error.response && error.response.status === 400) {
                    toast.warning('Gagal memperbarui profil: Data tidak valid atau ada kesalahan pada permintaan.');
                } else if (error.response && error.response.status === 404) {
                    toast.warning('Profil tidak ditemukan: Data profil yang akan diperbarui tidak ditemukan.');
                } else {
                    toast.error(`Error saat memperbarui profil: ${this.error}`);
                }
            } finally {
                this.loading = false;
            }
        },

        async deleteProfile(profileId: string) {
            this.loading = true;
            this.error = null;
            const token = getAuthToken();
            try {
                const response = await axios.delete<CommonResponseInterface<UserProfile>>(`${baseUserProfileUrl}/delete/${profileId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                await this.fetchProfiles();
                toast.success('Profil berhasil dihapus: Data profil telah berhasil dihapus.');
            } catch (error: any) {
                if (axios.isAxiosError(error) && error.response) {
                    const router = (await import('vue-router')).useRouter();
                    await handleAuthError(error.response.status, router);
                }
                this.error = error instanceof Error ? error.message : 'Unknown error';
                if (error.response && error.response.status === 404) {
                    toast.warning('Profil tidak ditemukan: Data profil yang akan dihapus tidak ditemukan.');
                } else {
                    toast.error(`Error saat menghapus profil: ${this.error}`);
                }
            } finally {
                this.loading = false;
            }
        }
    }
})
