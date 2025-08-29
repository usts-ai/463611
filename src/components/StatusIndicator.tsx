import React from 'react';
import { motion } from 'framer-motion';

type StatusType = 'online' | 'offline' | 'away';

interface StatusIndicatorProps {
  status: StatusType;
  size?: number;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, size = 10 }) => {
  const getStatusColor = (status: StatusType) => {
    switch (status) {
      case 'online':
        return '#4CAF50';
      case 'offline':
        return '#9E9E9E';
      case 'away':
        return '#FFC107';
      default:
        return '#9E9E9E';
    }
  };

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: getStatusColor(status),
        border: '2px solid #fff',
        boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
        position: 'absolute',
        bottom: 0,
        right: 0
      }}
      whileHover={{ scale: 1.2 }}
      transition={{ type: 'spring', stiffness: 300 }}
    />
  );
};

export default StatusIndicator;
