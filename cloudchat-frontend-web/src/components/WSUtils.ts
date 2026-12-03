import { Client } from '@stomp/stompjs';
import { WS_URL } from '../config';
import { isDev } from '../config';


export function createStompClient(accessToken: string): Client {
  return new Client({
    brokerURL: WS_URL,
    connectHeaders: {
      Authorization: `Bearer ${accessToken}`,
    },
    reconnectDelay: 5000,
    heartbeatIncoming: 4000,
    heartbeatOutgoing: 4000,
    debug: (msg) => {
      if (isDev) {
        console.debug('[STOMP]', msg);
      }
    },
    onWebSocketError: (event) => {
      if (isDev) {
        console.warn('[WS Error]', event);
      }
    },
    onStompError: (frame) => {
      if (isDev) {
        console.warn('[STOMP Error]', frame.headers['message']);
      }
    },
  });
}