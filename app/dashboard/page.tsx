'use client'

import { useState, useEffect, useRef } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { sendMessage } from '@/utils/api'
import { ChatSidebar } from '@/components/chat-sidebar'
import { ChatMessage } from '@/components/chat-message'
import type { ChatMessage as ChatMessageType, ChatContact } from '@/types/chat'
import { Plus, Send, Video } from 'lucide-react'
const SAMPLE_CONTACTS: ChatContact[] = [
  {
    id: '1',
    name: 'AI Assistant',
    avatar: '/placeholder-ai.jpg',
    status: 'online',
    lastMessage: 'How can I help you today?',
    lastMessageTime: new Date(),
  },
  // Add more sample contacts as needed
]

const SAMPLE_MESSAGES: ChatMessageType[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Hello! How can I assist you today?',
    timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
  },
  {
    id: '2',
    role: 'user',
    content: 'Can you show me some sample images?',
    timestamp: new Date(Date.now() - 1000 * 60 * 4), // 4 minutes ago
    status: 'read',
  },
  {
    id: '3',
    role: 'assistant',
    content: 'Here are some sample images for you:',
    timestamp: new Date(Date.now() - 1000 * 60 * 3), // 3 minutes ago
    attachments: [
      { type: 'image', url: '/placeholder.svg?height=400&width=600', name: 'Sample Image 1' },
      { type: 'image', url: '/placeholder.svg?height=400&width=600&text=Image 2', name: 'Sample Image 2' },
      { type: 'image', url: '/placeholder.svg?height=400&width=600&text=Image 3', name: 'Sample Image 3' },
    ],
  },
  {
    id: '4',
    role: 'user',
    content: 'These look great! Can you explain more about **image processing**?',
    timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    status: 'delivered',
  },
  {
    id: '5',
    role: 'assistant',
    content: 'Of course! **Image processing** is a method to perform some operations on an image, in order to get an enhanced image or to extract some useful information from it. It is a type of signal processing in which input is an image and output may be image or characteristics/features associated with that image.\n\nSome common image processing techniques include:\n\n1. **Image resizing**\n2. **Color adjustments**\n3. **Noise reduction**\n4. **Edge detection**\n5. **Image segmentation**',
    timestamp: new Date(Date.now() - 1000 * 60), // 1 minute ago
  },
]
export default function Dashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [activeContactId, setActiveContactId] = useState(SAMPLE_CONTACTS[0].id)
  const [message, setMessage] = useState('')
  const [chatHistory, setChatHistory] = useState<ChatMessageType[]>(SAMPLE_MESSAGES)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push('/login')
    }
  }, [user, router])

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [chatHistory])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    const newUserMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
      status: 'sent'
    }

    setChatHistory(prev => [...prev, newUserMessage])
    setMessage('')
    setIsTyping(true)

    try {
      const response = await sendMessage(message)

      const newAssistantMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.output,
        timestamp: new Date(),
        attachments: response.output.toLowerCase().includes('image') 
          ? [{ type: 'image', url: '/placeholder.svg?height=400&width=600&text=AI Generated Image', name: 'AI Generated Image' }] 
          : undefined
      }

      setChatHistory(prev => [...prev, newAssistantMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }
      setChatHistory(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  if (!user) return null

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100">
      <ChatSidebar
        contacts={SAMPLE_CONTACTS}
        activeContactId={activeContactId}
        onSelectContact={setActiveContactId}
      />
      <div className="flex-1 flex flex-col">
        <header className="h-16 flex items-center justify-between px-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold">Simple Chat</h1>
            <span className="text-xs px-2 py-1 rounded-full bg-gray-800">AI Assistant</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon">
              <Video className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={logout}>
              <Plus className="h-5 w-5" />
            </Button>
          </div>
        </header>
        
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-6 space-y-6"
        >
          {chatHistory.map((msg, idx) => (
            <ChatMessage 
              key={msg.id} 
              message={msg}
              isLast={idx === chatHistory.length - 1 && isTyping}
            />
          ))}
        </div>

        <footer className="p-4 border-t border-gray-800">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type something..."
              className="flex-1 bg-gray-800 border-gray-700 focus-visible:ring-gray-700"
            />
            <Button type="submit" size="icon" disabled={!message.trim()}>
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </footer>
      </div>
    </div>
  )
}
