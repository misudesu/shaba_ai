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
import {  Send } from 'lucide-react'
const SAMPLE_CONTACTS: ChatContact[] = [
  {
    id: '1',
    name: 'Yotor Church',
    avatar: 'https://i.ibb.co/86Q6xCZ/yotor-cms.png',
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
]

export default function Dashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [activeContactId, setActiveContactId] = useState<string>(SAMPLE_CONTACTS[0].id)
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
   
      const imageurl: { type: string; url: string; name: string }[] = [];
      let attachments = [];
      const response = await sendMessage(message)
      const imageUrls = response.output.match(/https?:\/\/[^\s)]+/g) || [];
  imageUrls.forEach((url: string) => {
    if (/\.(png|jpeg|jpg)$/.test(url)) {
        // If the URL ends with png, jpeg, or jpg, add it to attachments as an image
        imageurl.push({
            type: 'image',
            url: url, // Use the URL directly
            name: 'Image'
        });
    } else {
        // Otherwise, check for video IDs
        const match = url.match(/(?:\?v=|youtu\.be\/)([^&]+)/);
        if (match) {
          imageurl.push( {
            type: 'video',
            url: `https://www.youtube.com/embed/${match[1]}` , // Use the URL directly
            name: 'Video'
        }); // Extract the video ID
        }
      //   videoIds = imageUrls.map((url: string) => {
      //     const match = url.match(/(?:\?v=|youtu\.be\/)([^&]+)/);
      //     return match ? match[1] : null; // Extract the video ID
      // }).filter((id:string )=> id !== null); // Filter out any null values
      
    }
});
      // Process attachments, fixing trailing parentheses or characters
     
      // attachments = videoIds.map((id: string) => ({
      //     type: 'video',
      //     url: `https://www.youtube.com/embed/${id}`,
      //     name: 'video'
      // }));

      attachments=imageurl.map((url)=>({
        type: url.type,
        url: url?.url, // Use the URL directly
        name: url.name
    }));

      console.log("misu",attachments)
      const newAssistantMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.output,
        timestamp: new Date(),
        attachments:  attachments.length > 0 ? attachments : undefined
      }

      setChatHistory(prev => [...prev, newAssistantMessage])
  
    } catch (error) {
      console.error('Error sending message:', error)
      
      const errorMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, Network problam! Please try again.',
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
            <h1 className="text-lg font-semibold">Shaba</h1>
            <span className="text-xs px-2 py-1 rounded-full bg-gray-800">AI Assistant</span>
          </div>
          <div className="flex items-center gap-3">
           
            <Button variant="ghost" size="icon" onClick={logout}>
              {/* <Plus className="h-5 w-5" /> */}
               Logout
            </Button>
          </div>
        </header>
        
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-6 space-y-6"
        >
          {chatHistory?.map((msg, idx) => (
            <>
          
            <ChatMessage 
              key={msg.id} 
              message={msg}
              isTyping={isTyping}
              isLast={idx === chatHistory.length - 1 && isTyping}
            />
            </>
          ))}
            {isTyping && (
        <div className="flex gap-3">
         
          <div className="flex flex-col gap-1 items-start">
            <div className="bg-gray-800 text-gray-100 px-4 py-2 rounded-lg max-w-md animate-pulse">
              Yotor is writing...
            </div>
          </div>
        </div>
      )}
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
