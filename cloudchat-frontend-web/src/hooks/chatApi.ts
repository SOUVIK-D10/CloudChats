import { api } from './api';
import type { SendMessageDTO } from '../dtos/message.dto';
import type { DirectMessageThreadLightDTO, DirectMessageThreadHeavyDTO } from '../dtos/thread.dto';

export const chatApi = {
    // GET /api/private/get/all
    async getAllChats(): Promise<DirectMessageThreadLightDTO[]> {
        const res = await api.get<DirectMessageThreadLightDTO[]>('/private/get/all');
        return res.data;
    },

    // GET /api/private/open/{threadId}
    async getChatById(threadId: number): Promise<DirectMessageThreadHeavyDTO> {
        const res = await api.get<DirectMessageThreadHeavyDTO>(`/private/open/${threadId}`);
        return res.data;
    },

    // POST /api/private/connect/{username}
    async createDirectMessageThread(targetUsername: string): Promise<number> {
        const res = await api.post<number>(`/private/connect/${encodeURIComponent(targetUsername)}`);
        return res.data; // Returns Long threadId
    },

    // POST /api/messages/send
    async sendMessage(dto: SendMessageDTO): Promise<void> {
        await api.post('/messages/send', dto);
    },
    async togglePin(threadId: number, id: number): Promise<void> {
        await api.patch(`/messages/pin-toggle/${threadId}/${id}`);
    },
    async toggleStar(threadId: number, id: number): Promise<void> {
        await api.patch(`/messages/star-toggle/${threadId}/${id}`);
    },
    markMessagesRead: async (threadId: number, ids: number[]) => {
        return api.patch('/messages/read', { threadId, ids });
    },
    async editMessage(dto: SendMessageDTO, id: number): Promise<void> {
        await api.put(`/messages/edit/${id}`, dto);
    },
    async deleteMessage(threadId: number, id: number): Promise<void> {
        await api.delete(`messages/delete/${threadId}/${id}`);
    },
};