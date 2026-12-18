import { Client } from '@stomp/stompjs';
import { useAuthStore } from '../state/useAuthStore';
import { useMessageStore } from '../state/useMessageStore';
import type { MessageDTO } from '../dtos/message.dto';
import { useThreadStore } from '../state/useThreadStore';
import type { DirectMessageThreadLightDTO } from '../dtos/thread.dto';
import { createStompClient } from '../components/WSUtils';


class WebSocketService {
  private client: Client | null = null;
  private currentSubscription: any = null;
  private newThreadSubscription: any = null;


  public connect() {
    if (this.client && this.client.active) return;

    const token = useAuthStore.getState().token;
    if (token === null) {
      console.warn('Cannot connect to WebSocket: No auth token available.');
      return;
    }
    this.client = createStompClient(token);
    this.client.activate();
  }

  // Subscribe dynamically to any thread topic when opened
  public subscribeToThread(threadId: number) {
    if (!this.client || !this.client.connected) {
      console.warn('STOMP client not connected yet. Waiting for connection...');
      // Retry subscription once connected
      setTimeout(() => this.subscribeToThread(threadId), 1000);
      return;
    }

    // Clean up previous subscription when switching threads
    if (this.currentSubscription) {
      this.currentSubscription.unsubscribe();
    }

    
    this.currentSubscription = this.client.subscribe(`/topic/thread/${threadId}`, (message) => {
      try {
        const messageDTO: MessageDTO = JSON.parse(message.body);

        // Push live incoming message directly into your message store
        useMessageStore.getState().addMessage(threadId, messageDTO);
        //console.log(`[LIVE MESSAGE RECEIVED] on thread #${threadId}:`, messageDTO);
      } catch (error) {
        console.error('Failed to parse incoming WebSocket message body:', error);
      }
    });

    //console.log(`Subscribed to live updates for thread #${threadId}`);
  }
  public subscribeForNewThreads() {
    const username = useAuthStore.getState().username;

    if (!this.client || !this.client.connected || !username) {
      console.warn('STOMP client or username not ready. Retrying new thread subscription...');
      setTimeout(() => this.subscribeForNewThreads(), 1000);
      return;
    }

    if (this.newThreadSubscription) {
      this.newThreadSubscription.unsubscribe();
    }

    this.newThreadSubscription = this.client.subscribe(`/topic/${username}/new/thread`, (message) => {
      try {
        const threadDTO: DirectMessageThreadLightDTO = JSON.parse(message.body);
        useThreadStore.getState().addThread(threadDTO);
        console.log('[ALERT] New Thread Connection');
      } catch (error) {
        console.error('Failed to parse incoming WebSocket message body:', error);
      }
    });
  }
  // "/topic/thread/" + threadId +"/updates"
  // public subscribeForReadUpdates(){

  // }


  public disconnect() {
    if (this.client) {
      if (this.currentSubscription) {
        this.currentSubscription.unsubscribe();
      }
      this.client.deactivate();
      this.client = null;
      //console.log('Disconnected from WebSocket server.');
    }
  }
}

export const wsService = new WebSocketService();