export interface MessageDTO {
  id: number;
  threadId: number;
  content: string;
  sender_username: string;
  timestamp: string;
  isEdited: boolean;
  isPinned: boolean;
  isRead: boolean;
  isStarred: boolean;
}

export interface SendMessageDTO{
    threadId: number;
    content: string;
}
