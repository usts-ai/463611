import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiImage, FiPaperclip, FiMic } from 'react-icons/fi';

interface MessageInputProps {
  onSend: (message: string) => void;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSend }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(message);
      setMessage('');
    }
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      style={{
        padding: '12px 16px',
        backgroundColor: 'white',
        borderTop: '1px solid rgba(0,0,0,0.05)',
        position: 'sticky',
        bottom: 0,
        zIndex: 100
      }}
    >
      <form 
        onSubmit={handleSubmit} 
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <div style={{ display: 'flex', marginRight: '8px' }}>
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.05)' }}
            whileTap={{ scale: 0.9 }}
            type="button"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#007BFF'
            }}
          >
            <FiPaperclip size={20} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.05)' }}
            whileTap={{ scale: 0.9 }}
            type="button"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#007BFF'
            }}
          >
            <FiImage size={20} />
          </motion.button>
        </div>
        
        <motion.input
          type="text"
          placeholder="Tapez votre message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            flexGrow: 1,
            padding: '12px 16px',
            borderRadius: '24px',
            border: '1px solid rgba(0,0,0,0.1)',
            outline: 'none',
            fontSize: '14px'
          }}
          whileFocus={{ boxShadow: '0 0 0 2px rgba(0,123,255,0.25)' }}
        />
        
        <div style={{ display: 'flex', marginLeft: '8px' }}>
          {message.trim() ? (
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: '#0056b3' }}
              whileTap={{ scale: 0.9 }}
              type="submit"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#007BFF',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                boxShadow: '0 2px 10px rgba(0,123,255,0.3)'
              }}
            >
              <FiSend size={20} />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.05)' }}
              whileTap={{ scale: 0.9 }}
              type="button"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#007BFF'
              }}
            >
              <FiMic size={20} />
            </motion.button>
          )}
        </div>
      </form>
    </motion.div>
  );
};

export default MessageInput;
