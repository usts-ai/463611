import React from 'react';
import { motion } from 'framer-motion';
import StatusIndicator from './StatusIndicator';
import { User } from '../data/users';

interface AvatarProps {
  user: User;
  size?: number;
  showStatus?: boolean;
  onClick?: () => void;
}

const Avatar: React.FC<AvatarProps> = ({ 
  user, 
  size = 50, 
  showStatus = true,
  onClick
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{ 
        position: 'relative',
        width: size, 
        height: size,
        cursor: onClick ? 'pointer' : 'default'
      }}
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <img
        src={user.avatar}
        alt={`Avatar de ${user.name}`}
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          objectFit: 'cover',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}
      />
      {showStatus && (
        <StatusIndicator 
          status={user.status} 
          size={size * 0.25}
        />
      )}
    </motion.div>
  );
};

export default Avatar;
