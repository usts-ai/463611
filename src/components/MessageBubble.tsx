import React from 'react';
import { motion } from 'framer-motion';
import { Message } from '../data/messages';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn }) => {
  const bubbleVariants = {
    initial: { 
      opacity: 0, 
      y: 20, 
      scale: 0.8 
    },
    animate: { 
      opacity: 1, 
      y: 0, 
      scale: 1
    }
  };
  
  const transition = { 
    type: 'spring' as const, 
    stiffness: 400, 
    damping: 20 
  };

  return (
    <motion.div
      variants={bubbleVariants}
      initial="initial"
      animate="animate"
      transition={transition}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isOwn ? 'flex-end' : 'flex-start',
        marginBottom: '8px',
        maxWidth: '100%'
      }}
    >
      <div
        style={{
          maxWidth: '80%',
          minWidth: '120px',
          backgroundColor: isOwn ? '#007BFF' : '#F0F2F5',
          color: isOwn ? 'white' : '#333',
          borderRadius: isOwn ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          padding: '12px 16px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          position: 'relative'
        }}
      >
        {message.media && message.media.type === 'image' && (
          <div style={{ marginBottom: '8px' }}>
            <motion.img
              src={message.media.url}
              alt="Image partagée"
              style={{ 
                width: '100%', 
                borderRadius: '8px', 
                maxHeight: '200px', 
                objectFit: 'cover' 
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            />
          </div>
        )}
        
        {message.media && message.media.type === 'document' && (
          <motion.div
            style={{
              backgroundColor: 'rgba(0,0,0,0.05)',
              borderRadius: '8px',
              padding: '8px 12px',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center'
            }}
            whileHover={{ backgroundColor: 'rgba(0,0,0,0.08)' }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#007BFF',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '14px',
              marginRight: '8px'
            }}>
              PDF
            </div>
            <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
              <div style={{ 
                fontSize: '14px', 
                fontWeight: 500,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {message.media.name}
              </div>
              <div style={{ fontSize: '12px', color: '#777' }}>Document</div>
            </div>
          </motion.div>
        )}
        
        <div style={{ wordBreak: 'break-word' }}>
          {message.content}
        </div>
        
        <div
          style={{
            fontSize: '11px',
            marginTop: '4px',
            textAlign: 'right',
            opacity: 0.7,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end'
          }}
        >
          {message.timestamp}
          {isOwn && message.read && (
            <span style={{ marginLeft: '4px', color: isOwn ? 'white' : '#777' }}>✓✓</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;
