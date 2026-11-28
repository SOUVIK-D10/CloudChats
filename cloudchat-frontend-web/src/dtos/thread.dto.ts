import type { MessageDTO } from './message.dto';

export interface DirectMessageThreadLightDTO {
  id: number;
  name: string;
}

export interface DirectMessageThreadHeavyDTO {
  id: number;
  name: string;
  messages: MessageDTO[];
}