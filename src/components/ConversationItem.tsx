import React from 'react';
import { motion } from 'framer-motion';
import Avatar from './Avatar';
import { Conversation } from '../data/messages';
import { User } from '../data/users';

interface ConversationItemProps {
  conversation: Conversation;
  user: User;
  isActive: boolean;
  onClick: () => void;
}

const ConversationItem: React.FC<ConversationItemProps> = ({ 
  conversation, 
  user, 
  isActive, 
  onClick 
}) => {
  return (
    <motion.div
      whileHover={{ backgroundColor: 'rgba(0, 123, 255, 0.05)' }}
      whileTap={{ scale: 0.98 }}
      animate={{ 
        backgroundColor: isActive ? 'rgba(0, 123, 255, 0.1)' : 'transparent',
        x: isActive ? 5 : 0
      }}
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 16px',
        borderRadius: '16px',
        cursor: 'pointer',
        marginBottom: '8px',
        boxShadow: isActive ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 25 
      }}
      layout
    >
      <Avatar user={user} showStatus={true} size={50} />
      
      <div style={{ marginLeft: 16, flexGrow: 1, overflow: 'hidden' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '4px'
        }}>
          <motion.h4 style={{ 
            margin: 0, 
            fontSize: '16px', 
            fontWeight: 600,
            color: '#333'
          }}>
            {user.name}
          </motion.h4>
          <motion.span style={{ 
            fontSize: '12px', 
            color: conversation.unreadCount > 0 ? '#007BFF' : '#999',
            fontWeight: conversation.unreadCount > 0 ? 600 : 400
          }}>
            {conversation.lastMessageTime}
          </motion.span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}>
          <motion.p style={{ 
            margin: 0, 
            fontSize: '14px', 
            color: conversation.unreadCount > 0 ? '#333' : '#777',
            fontWeight: conversation.unreadCount > 0 ? 500 : 400,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: '200px'
          }}>
            {conversation.lastMessage}
          </motion.p>
          
          {conversation.unreadCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{
                minWidth: '20px',
                height: '20px',
                borderRadius: '10px',
                backgroundColor: '#007BFF',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 600,
                marginLeft: '8px'
              }}
            >
              {conversation.unreadCount}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ConversationItem;
