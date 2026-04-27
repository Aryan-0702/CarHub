import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api, { getUserConversations, getMessages } from '../services/api';
import { 
  Send, User, Search, MessageSquare, 
  ChevronLeft, Info, MoreVertical, CheckCheck, 
  Clock, Hash, Image as ImageIcon
} from 'lucide-react';
import toast from 'react-hot-toast';

// Socket is managed via SocketContext

const Chat = () => {
  const { user } = useAuth();
  const socket = useSocket();
  const location = useLocation();
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  const activeConversationRef = useRef(null);

  useEffect(() => {
    activeConversationRef.current = activeConversation;
  }, [activeConversation]);

  useEffect(() => {
    fetchConversations();
    
    if (!socket) return;
    
    socket.on('receive_message', (message) => {
      // Use ref to check for active conversation without re-registering the listener
      if (activeConversationRef.current && message.conversationId === activeConversationRef.current._id) {
        setMessages((prev) => [...prev, message]);
      }
      
      // Update last message in conversations list
      setConversations((prev) => 
        prev.map((conv) => 
          conv._id === message.conversationId 
            ? { ...conv, lastMessage: message.text, updatedAt: new Date().toISOString() } 
            : conv
        ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      );
    });

    return () => {
      socket.off('receive_message');
    };
  }, [socket]); // Re-run when socket becomes available

  useEffect(() => {
    if (activeConversation && socket) {
      fetchMessages(activeConversation._id);
      socket.emit('join_room', activeConversation._id);
      console.log('Emitted join_room for:', activeConversation._id);
    }
  }, [activeConversation?._id, socket]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const { data } = await getUserConversations();
      setConversations(data.conversations);
      
      // If navigated from CarDetails with a conversationId, set it as active
      if (location.state?.conversationId) {
        const found = data.conversations.find(c => c._id === location.state.conversationId);
        if (found) setActiveConversation(found);
      } else if (data.conversations.length > 0 && !activeConversation) {
        setActiveConversation(data.conversations[0]);
      }
    } catch (err) {
      toast.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (id) => {
    try {
      const { data } = await getMessages(id);
      setMessages(data.messages);
    } catch (err) {
      toast.error('Failed to load messages');
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation) return;

    const messageData = {
      conversationId: activeConversation._id,
      senderId: user?.id || user?._id,
      text: newMessage,
    };

    if (socket) {
      socket.emit('send_message', messageData);
      setNewMessage('');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredConversations = conversations.filter(conv => {
    const otherParticipant = conv.participants.find(p => p._id !== (user?.id || user?._id));
    return otherParticipant?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           conv.carId?.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
           conv.carId?.model.toLowerCase().includes(searchQuery.toLowerCase());
  });

  if (loading && conversations.length === 0) {
    return (
      <div className="h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 h-[calc(100vh-80px)] flex gap-6 overflow-hidden">
      {/* Sidebar: Conversation List */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full md:w-80 lg:w-96 glass-card rounded-[32px] flex flex-col overflow-hidden border-slate-800/50"
      >
        <div className="p-6 border-b border-slate-800/50">
          <h2 className="text-2xl font-black mb-4 flex items-center gap-2">
            <MessageSquare className="text-primary" />
            Messages
          </h2>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text"
              placeholder="Search conversations..."
              className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-sm focus:border-primary outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-grow overflow-y-auto custom-scrollbar p-2">
          {filteredConversations.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 p-8 text-center">
              <Hash size={40} className="mb-4 opacity-20" />
              <p className="text-sm font-medium">No conversations found</p>
            </div>
          ) : (
            filteredConversations.map((conv) => {
              const otherParticipant = conv.participants.find(p => p._id !== (user?.id || user?._id));
              const isActive = activeConversation?._id === conv._id;
              
              return (
                <button
                  key={conv._id}
                  onClick={() => setActiveConversation(conv)}
                  className={`w-full text-left p-4 rounded-2xl mb-1 transition-all flex gap-4 group ${
                    isActive ? 'bg-primary/10 border border-primary/20' : 'hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-xl font-bold text-primary shadow-inner">
                      {otherParticipant?.name[0]}
                    </div>
                  </div>
                  <div className="flex-grow overflow-hidden">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-slate-100 truncate">{otherParticipant?.name}</h4>
                      <span className="text-[10px] text-slate-500 font-bold whitespace-nowrap">
                        {new Date(conv.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-primary font-black uppercase tracking-widest mb-1 truncate">
                      {conv.carId?.brand} {conv.carId?.model}
                    </p>
                    <p className="text-sm text-slate-400 truncate group-hover:text-slate-300 transition-colors">
                      {conv.lastMessage || 'Start a new conversation'}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-grow glass-card rounded-[32px] flex flex-col overflow-hidden border-slate-800/50"
      >
        {activeConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-6 border-b border-slate-800/50 flex items-center justify-between bg-slate-900/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-xl font-black text-primary">
                  {activeConversation.participants.find(p => p._id !== (user?.id || user?._id))?.name[0]}
                </div>
                <div>
                  <h3 className="font-bold text-lg">
                    {activeConversation.participants.find(p => p._id !== (user?.id || user?._id))?.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">
                    Interested in <span className="text-primary font-bold">{activeConversation.carId?.brand} {activeConversation.carId?.model}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-3 hover:bg-slate-800 rounded-xl text-slate-400 transition-all">
                  <Info size={20} />
                </button>
                <button className="p-3 hover:bg-slate-800 rounded-xl text-slate-400 transition-all">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4 custom-scrollbar bg-slate-950/20">
              {messages.map((msg, idx) => {
                const isMine = msg.senderId === (user?.id || user?._id);
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    key={msg._id || idx}
                    className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] group relative ${isMine ? 'items-end' : 'items-start'}`}>
                      <div className={`
                        px-5 py-3 rounded-2xl shadow-lg relative
                        ${isMine 
                          ? 'bg-primary text-white font-medium rounded-tr-none' 
                          : 'bg-slate-800 text-slate-100 font-medium rounded-tl-none border border-slate-700/50'}
                      `}>
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                      </div>
                      <div className={`flex items-center gap-2 mt-1 px-1 ${isMine ? 'justify-end' : 'justify-start'}`}>
                        <span className="text-[10px] text-slate-500 font-bold">
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {isMine && <CheckCheck size={12} className="text-primary" />}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-slate-800/50 bg-slate-900/10">
              <form onSubmit={handleSendMessage} className="flex items-center gap-4">
                <button type="button" className="p-4 hover:bg-slate-800 rounded-2xl text-slate-400 transition-all flex-shrink-0">
                  <ImageIcon size={20} />
                </button>
                <div className="flex-grow relative">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl py-4 px-6 text-sm focus:border-primary outline-none transition-all pr-24"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 text-white p-3 rounded-xl transition-all disabled:opacity-50 disabled:grayscale shadow-lg shadow-primary/20"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-slate-500 p-12 text-center">
            <div className="w-24 h-24 bg-slate-900 rounded-[32px] flex items-center justify-center mb-6 border border-slate-800">
              <MessageSquare size={40} className="text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-slate-300 mb-2">Select a conversation</h3>
            <p className="max-w-xs text-sm">Choose a contact from the list to start chatting and negotiate your next car deal.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Chat;
