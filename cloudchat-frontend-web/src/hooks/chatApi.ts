import { api } from './api';
import type { MessageDTO, SendMessageDTO } from '../dtos/message.dto';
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
};