import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../data/users';
import Avatar from './Avatar';
import { FiArrowLeft, FiMoreVertical } from 'react-icons/fi';

interface HeaderProps {
  selectedUser?: User;
  onBackClick?: () => void;
  showBackButton?: boolean;
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  selectedUser, 
  onBackClick, 
  showBackButton = false,
  title 
}) => {
  return (
    <motion.div
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      style={{
        height: '64px',
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}
    >
      {showBackButton && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            marginRight: '8px'
          }}
          onClick={onBackClick}
        >
          <FiArrowLeft size={24} color="#333" />
        </motion.button>
      )}
      
      {selectedUser ? (
        <React.Fragment>
          <div style={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Avatar user={selectedUser} size={40} showStatus={true} />
            <div style={{ marginLeft: '12px' }}>
              <motion.h3 
                style={{ 
                  margin: 0, 
                  fontSize: '16px', 
                  fontWeight: 600 
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {selectedUser.name}
              </motion.h3>
              <motion.p 
                style={{ 
                  margin: 0, 
                  fontSize: '12px',
                  color: selectedUser.status === 'online' 
                    ? '#4CAF50' 
                    : selectedUser.status === 'away' 
                      ? '#FFC107' 
                      : '#9E9E9E'
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {selectedUser.status === 'online' 
                  ? 'En ligne' 
                  : selectedUser.status === 'away'
                    ? 'Absent' 
                    : selectedUser.lastSeen 
                      ? `Vu ${selectedUser.lastSeen}` 
                      : 'Hors ligne'}
              </motion.p>
            </div>
          </div>
        </React.Fragment>
      ) : (
        <motion.h2 
          style={{ 
            margin: 0, 
            fontSize: '20px', 
            fontWeight: 600, 
            flexGrow: 1 
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {title || 'Messages'}
        </motion.h2>
      )}
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: 'none',
          backgroundColor: 'transparent',
          cursor: 'pointer'
        }}
      >
        <FiMoreVertical size={24} color="#333" />
      </motion.button>
    </motion.div>
  );
};

export default Header;
