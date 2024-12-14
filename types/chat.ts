export interface ChatMessage {
    id: string
    role: 'user' | 'assistant'
    content: string
    timestamp: Date
    status?: 'sent' | 'delivered' | 'read'
    attachments?: {
      type: 'image' | 'file'
      url: string
      name: string
    }[]
  }
  
  export interface ChatContact {
    id: string
    name: string
    avatar: string
    status: 'online' | 'offline' | 'away'
    lastMessage?: string
    lastMessageTime?: Date
    unread?: number
  }
  
  