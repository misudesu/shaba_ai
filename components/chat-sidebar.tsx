import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ChevronDown, MessageSquare } from 'lucide-react'
import { format } from 'date-fns'

import type { ChatContact } from "@/types/chat"

interface ChatSidebarProps {
  contacts: ChatContact[]
  activeContactId: string
  onSelectContact: (contactId: string) => void
}

export function ChatSidebar({ contacts, activeContactId, onSelectContact }: ChatSidebarProps) {
  return (
    <div className="w-80 border-r border-gray-800 bg-gray-900/95 flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <Button variant="ghost" className="w-full justify-between text-gray-300">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            <span>Cource List </span>
          </div>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2">
          {contacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => onSelectContact(contact.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors
                ${activeContactId === contact.id ? 'bg-gray-800' : 'hover:bg-gray-800/50'}`}
            >
              <div className="relative">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={contact.avatar} alt={contact.name} />
                  <AvatarFallback>{contact.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                {contact.status === 'online' && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 border-2 border-gray-900 bg-green-500 rounded-full" />
                )}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-200">{contact.name}</span>
                  {contact.lastMessageTime && (
                    <span className="text-xs text-gray-500">
                      {format(contact.lastMessageTime, "PPpp")}
                    </span>
                  )}
                </div>
                {contact.lastMessage && (
                  <p className="text-sm text-gray-400 truncate">{contact.lastMessage}</p>
                )}
              </div>
              {contact.unread && (
                <span className="w-5 h-5 rounded-full bg-blue-600 text-xs flex items-center justify-center text-white">
                  {contact.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

