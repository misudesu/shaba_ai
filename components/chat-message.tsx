import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { format } from 'date-fns'
import { ImageSlider } from './image-slider'
import type { ChatMessage } from "@/types/chat"

interface ChatMessageProps {
  message: ChatMessage
  isLast: boolean
}

export function ChatMessage({ message, isLast }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <Avatar className="h-8 w-8 flex-shrink-0">
        <AvatarImage src={isUser ? "https://thumbs.dreamstime.com/b/vector-illustration-isolated-white-background-user-profile-avatar-black-line-icon-user-profile-avatar-black-solid-icon-121102166.jpg" : "https://t3.ftcdn.net/jpg/08/55/68/44/360_F_855684426_60uykym0JE56Acxcj3mgl7CCZ4Ixbmzg.jpg"} />
        <AvatarFallback>{isUser ? "ME" : "AI"}</AvatarFallback>
      </Avatar>
      <div className={`flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`rounded-lg overflow-hidden max-w-md ${
            isUser
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-100'
          }`}
        >
          {message.attachments && message.attachments.length > 0 && (
            <ImageSlider images={message.attachments} />
          )}
          <div className="px-4 py-2">
            {message.content.split('\n').map((line, i) => (
              <p key={i} className={i > 0 ? 'mt-2' : ''}>
                {line.split(/(\*\*.*?\*\*)/).map((part, j) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={j}>{part.slice(2, -2)}</strong>
                  }
                  return part
                })}
              </p>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          {format(message.timestamp, 'p')}
          {isUser && message.status && (
            <span className="text-blue-400">
              {message.status === 'sent' && '✓'}
              {message.status === 'delivered' && '✓✓'}
              {message.status === 'read' && '✓✓'}
            </span>
          )}
        </div>
        {isLast && message.role === 'assistant' && (
          <div className="text-xs text-gray-500">Typing...</div>
        )}
      </div>
    </div>
  )
}

