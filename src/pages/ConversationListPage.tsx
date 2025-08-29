import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiEdit } from 'react-icons/fi';
import { conversations } from '../data/messages';
import { users, currentUser } from '../data/users';
import ConversationItem from '../components/ConversationItem';
import Header from '../components/Header';
import Avatar from '../components/Avatar';

interface ConversationListPageProps {
  onSelectConversation: (conversationId: string) => void;
}

const ConversationListPage: React.FC<ConversationListPageProps> = ({ onSelectConversation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = conversations.filter(conv => {
    const user = users.find(u => u.id === conv.participantId);
    return user?.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Header title="Messages" />
      
      <div style={{ padding: '16px', display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'relative', flexGrow: 1, marginRight: '12px' }}>
          <FiSearch 
            size={20} 
            style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: '#999'
            }}
          />
          <motion.input
            type="text"
            placeholder="Rechercher des conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 12px 12px 40px',
              borderRadius: '24px',
              border: '1px solid rgba(0,0,0,0.1)',
              outline: 'none',
              fontSize: '14px'
            }}
            whileFocus={{ boxShadow: '0 0 0 2px rgba(0,123,255,0.25)' }}
          />
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: '#0056b3' }}
          whileTap={{ scale: 0.9 }}
          style={{
            width: '50px',
            height: '50px',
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
          <FiEdit size={24} />
        </motion.button>
      </div>
      
      <div style={{ padding: '0 16px', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#555' }}>En ligne</h3>
        <div style={{ 
          display: 'flex',
          overflowX: 'auto',
          paddingBottom: '8px',
          gap: '16px'
        }}>
          {users
            .filter(user => user.status === 'online')
            .map((user, index) => (
              <motion.div
                key={user.id}
                variants={itemVariants}
                initial="initial"
                animate="animate"
                transition={{ delay: index * 0.05 }}
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: '65px'
                }}
              >
                <Avatar user={user} showStatus={true} size={55} />
                <p style={{ 
                  margin: '8px 0 0', 
                  fontSize: '12px',
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '65px'
                }}>{user.name}</p>
              </motion.div>
            ))}
        </div>
      </div>
      
      <div style={{ 
        overflowY: 'auto',
        flexGrow: 1,
        padding: '0 16px'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#555', marginBottom: '16px' }}>Messages récents</h3>
        
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
        >
          {filteredConversations.length > 0 ? (
            filteredConversations.map((conversation, index) => {
              const user = users.find(u => u.id === conversation.participantId)!;
              return (
                <motion.div 
                  key={conversation.id}
                  variants={itemVariants}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => onSelectConversation(conversation.id)}
                >
                  <ConversationItem
                    conversation={conversation}
                    user={user}
                    isActive={false}
                    onClick={() => onSelectConversation(conversation.id)}
                  />
                </motion.div>
              );
            })
          ) : (
            <motion.div
              variants={itemVariants}
              style={{
                textAlign: 'center',
                padding: '32px',
                color: '#999'
              }}
            >
              Aucune conversation trouvée
            </motion.div>
          )}
        </motion.div>
      </div>
      
      <div style={{ 
        padding: '16px', 
        borderTop: '1px solid rgba(0,0,0,0.05)',
        display: 'flex',
        justifyContent: 'center',
        backgroundColor: 'white'
      }}>
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ 
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
            padding: '8px 16px',
            borderRadius: '24px',
            backgroundColor: '#f5f5f5'
          }}
        >
          <Avatar user={currentUser} showStatus={true} size={40} />
          <div style={{ marginLeft: '12px' }}>
            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>{currentUser.name}</h4>
            <p style={{ margin: 0, fontSize: '12px', color: '#777' }}>{currentUser.status === 'online' ? 'En ligne' : 'Hors ligne'}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ConversationListPage;
