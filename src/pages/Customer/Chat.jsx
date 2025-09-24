"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { useAuth } from "../../contexts/AuthContext"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const Chat = () => {
  const [orderId, setOrderId] = useState("12345") // Mock order ID for demo
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")
  const [loading, setLoading] = useState(true)
  const [orderInfo, setOrderInfo] = useState(null)
  const messagesEndRef = useRef(null)
  const { user } = useAuth()

  useEffect(() => {
    fetchOrderInfo()
    fetchMessages()
    // Setup WebSocket connection for real-time messages
    const interval = setInterval(fetchMessages, 3000) // Poll every 3 seconds
    return () => clearInterval(interval)
  }, [orderId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const fetchOrderInfo = async () => {
    try {
      const response = await api.get(`/orders/${orderId}`)
      setOrderInfo(response.data)
    } catch (error) {
      console.error("Error fetching order info:", error)
    }
  }

  const fetchMessages = async () => {
    try {
      const response = await api.get(`/chat/${orderId}`)
      setMessages(response.data)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching messages:", error)
      setLoading(false)
    }
  }

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    try {
      const messageData = {
        order_id: orderId,
        sender_id: user.id,
        sender_type: user.role,
        message: newMessage.trim(),
        timestamp: new Date().toISOString(),
      }

      await api.post("/chat/send", messageData)
      setMessages((prev) => [...prev, messageData])
      setNewMessage("")
    } catch (error) {
      console.error("Error sending message:", error)
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("uz-UZ", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-24 max-w-4xl">
        {/* Order Info Header */}
        {orderInfo && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-cyan-500/30"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-cyan-400">Buyurtma #{orderInfo.id}</h2>
                <p className="text-gray-400">{orderInfo.restaurant_name}</p>
              </div>
              <div className="text-right">
                <div className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full text-sm font-medium">
                  {orderInfo.status}
                </div>
                <p className="text-gray-400 text-sm mt-1">{orderInfo.total_amount?.toLocaleString()} so'm</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden"
          style={{ height: "calc(100vh - 300px)" }}
        >
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ height: "calc(100% - 80px)" }}>
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <div className="text-4xl mb-2">💬</div>
                <p>Hozircha xabarlar yo'q</p>
                <p className="text-sm">Kuryer bilan muloqot qilish uchun xabar yozing</p>
              </div>
            ) : (
              messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex ${message.sender_id === user.id ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                      message.sender_id === user.id
                        ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                        : "bg-gray-800 text-gray-100"
                    }`}
                  >
                    <p className="text-sm mb-1">{message.message}</p>
                    <p className={`text-xs ${message.sender_id === user.id ? "text-gray-200" : "text-gray-400"}`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </motion.div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="border-t border-gray-700/50 p-4">
            <form onSubmit={sendMessage} className="flex gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Xabar yozing..."
                className="flex-1 bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />
              <button
                type="submit"
                disabled={!newMessage.trim()}
                className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Yuborish
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Chat
