import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConversationListPage from './pages/ConversationListPage';
import ConversationPage from './pages/ConversationPage';
import './App.css';

function App() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [isMobileView, setIsMobileView] = useState<boolean>(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSelectConversation = (conversationId: string) => {
    setSelectedConversation(conversationId);
  };

  const handleBack = () => {
    setSelectedConversation(null);
  };

  return (
    <div className="App" style={{
      height: '100vh',
      display: 'flex',
      overflow: 'hidden',
      backgroundColor: '#f5f5f5',
      maxWidth: '100%'
    }}>
      <div style={{
        maxWidth: '500px',
        width: '100%',
        height: '100%',
        margin: '0 auto',
        borderRadius: isMobileView ? '0' : '20px',
        overflow: 'hidden',
        boxShadow: isMobileView ? 'none' : '0 10px 30px rgba(0,0,0,0.1)',
        border: isMobileView ? 'none' : '1px solid rgba(0,0,0,0.05)',
        backgroundColor: 'white',
        position: 'relative'
      }}>
        <AnimatePresence mode="wait">
          {selectedConversation ? (
            <motion.div
              key="conversation"
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{ height: '100%' }}
            >
              <ConversationPage 
                conversationId={selectedConversation} 
                onBack={handleBack} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{ height: '100%' }}
            >
              <ConversationListPage onSelectConversation={handleSelectConversation} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
