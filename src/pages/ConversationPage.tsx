import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import MessageBubble from '../components/MessageBubble';
import MessageInput from '../components/MessageInput';
import { messagesByConversation } from '../data/messages';
import { users, currentUser } from '../data/users';

interface ConversationPageProps {
  conversationId: string;
  onBack: () => void;
}

const ConversationPage: React.FC<ConversationPageProps> = ({ conversationId, onBack }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messages = messagesByConversation[conversationId] || [];
  const user = users.find(u => {
    if (!messages.length) return false;
    return u.id === (messages[0].senderId === currentUser.id ? messages[0].receiverId : messages[0].senderId);
  });
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleSendMessage = (content: string) => {
    // Dans une application réelle, cela enverrait un message au backend
    // Pour cette démo, nous simulons juste l'envoi
    console.log(`Message envoyé: ${content}`);
    scrollToBottom();
  };
  
  if (!user) return null;
  
  return (
    <div style={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column' 
    }}>
      <Header 
        selectedUser={user}
        onBackClick={onBack}
        showBackButton={true}
      />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ 
          flexGrow: 1,
          overflowY: 'auto',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#F9F9F9'
        }}
      >
        <AnimatePresence>
          <motion.div
            style={{
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end'
            }}
          >
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                isOwn={message.senderId === currentUser.id}
              />
            ))}
          </motion.div>
          <div ref={messagesEndRef} />
        </AnimatePresence>
      </motion.div>
      
      <MessageInput onSend={handleSendMessage} />
    </div>
  );
};

export default ConversationPage;
