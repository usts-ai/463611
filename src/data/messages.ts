export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
  media?: {
    type: 'image' | 'video' | 'document';
    url: string;
    name?: string;
  };
}

export interface Conversation {
  id: string;
  participantId: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export const conversations: Conversation[] = [
  {
    id: '1',
    participantId: '1',
    lastMessage: 'Je travaille sur cette nouvelle fonctionnalité, je t\'envoie un prototype dans une heure.',
    lastMessageTime: '10:23',
    unreadCount: 0
  },
  {
    id: '2',
    participantId: '2',
    lastMessage: 'Les maquettes sont prêtes pour validation. Peux-tu les vérifier?',
    lastMessageTime: '09:45',
    unreadCount: 3
  },
  {
    id: '3',
    participantId: '3',
    lastMessage: 'L\'API est maintenant fonctionnelle sur l\'environnement de test',
    lastMessageTime: 'Hier',
    unreadCount: 0
  },
  {
    id: '4',
    participantId: '4',
    lastMessage: 'J\'ai terminé les illustrations pour l\'onboarding',
    lastMessageTime: 'Hier',
    unreadCount: 1
  },
  {
    id: '5',
    participantId: '5',
    lastMessage: 'Réunion demain à 14h pour discuter de la sécurité',
    lastMessageTime: 'Mar',
    unreadCount: 0
  }
];

export const messagesByConversation: {[key: string]: Message[]} = {
  '1': [
    {
      id: '101',
      senderId: '1',
      receiverId: '0',
      content: 'Bonjour ! Comment avance le développement de l\'application ?',
      timestamp: '09:30',
      read: true
    },
    {
      id: '102',
      senderId: '0',
      receiverId: '1',
      content: 'Salut Thomas ! Ça avance bien, je travaille sur le module de messagerie en ce moment.',
      timestamp: '09:35',
      read: true
    },
    {
      id: '103',
      senderId: '1',
      receiverId: '0',
      content: 'Super ! J\'ai quelques questions sur l\'architecture React que nous utilisons.',
      timestamp: '09:42',
      read: true
    },
    {
      id: '104',
      senderId: '0',
      receiverId: '1',
      content: 'Bien sûr, je t\'écoute. Qu\'est-ce qui te préoccupe ?',
      timestamp: '09:45',
      read: true
    },
    {
      id: '105',
      senderId: '1',
      receiverId: '0',
      content: 'Je travaille sur cette nouvelle fonctionnalité, je t\'envoie un prototype dans une heure.',
      timestamp: '10:23',
      read: true
    }
  ],
  '2': [
    {
      id: '201',
      senderId: '2',
      receiverId: '0',
      content: 'Bonjour, j\'ai finalisé les maquettes pour la nouvelle version.',
      timestamp: '09:15',
      read: true
    },
    {
      id: '202',
      senderId: '0',
      receiverId: '2',
      content: 'Merci Sophie ! Je vais les examiner.',
      timestamp: '09:20',
      read: true
    },
    {
      id: '203',
      senderId: '2',
      receiverId: '0',
      content: 'J\'ai également préparé un document explicatif pour le flow utilisateur.',
      timestamp: '09:30',
      read: false,
      media: {
        type: 'document',
        url: '#',
        name: 'user-flow-v2.pdf'
      }
    },
    {
      id: '204',
      senderId: '2',
      receiverId: '0',
      content: 'Voici aussi un aperçu de l\'écran principal',
      timestamp: '09:32',
      read: false,
      media: {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
        name: 'dashboard-preview.jpg'
      }
    },
    {
      id: '205',
      senderId: '2',
      receiverId: '0',
      content: 'Les maquettes sont prêtes pour validation. Peux-tu les vérifier?',
      timestamp: '09:45',
      read: false
    }
  ],
  '3': [
    {
      id: '301',
      senderId: '3',
      receiverId: '0',
      content: 'Je viens de déployer la nouvelle version de l\'API.',
      timestamp: 'Hier, 14:30',
      read: true
    },
    {
      id: '302',
      senderId: '0',
      receiverId: '3',
      content: 'Parfait ! Est-ce que tous les endpoints sont documentés ?',
      timestamp: 'Hier, 14:35',
      read: true
    },
    {
      id: '303',
      senderId: '3',
      receiverId: '0',
      content: 'Oui, j\'ai mis à jour la documentation Swagger.',
      timestamp: 'Hier, 14:40',
      read: true
    },
    {
      id: '304',
      senderId: '3',
      receiverId: '0',
      content: 'L\'API est maintenant fonctionnelle sur l\'environnement de test',
      timestamp: 'Hier, 15:15',
      read: true
    }
  ],
  '4': [
    {
      id: '401',
      senderId: '4',
      receiverId: '0',
      content: 'Voici les nouvelles illustrations pour l\'application',
      timestamp: 'Hier, 11:20',
      read: true,
      media: {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
        name: 'app-illustrations.jpg'
      }
    },
    {
      id: '402',
      senderId: '0',
      receiverId: '4',
      content: 'Ces illustrations sont superbes ! Merci Julie.',
      timestamp: 'Hier, 11:30',
      read: true
    },
    {
      id: '403',
      senderId: '4',
      receiverId: '0',
      content: 'J\'ai terminé les illustrations pour l\'onboarding',
      timestamp: 'Hier, 16:45',
      read: false
    }
  ],
  '5': [
    {
      id: '501',
      senderId: '5',
      receiverId: '0',
      content: 'On devrait revoir le processus d\'authentification.',
      timestamp: 'Mar, 10:15',
      read: true
    },
    {
      id: '502',
      senderId: '0',
      receiverId: '5',
      content: 'Je suis d\'accord. Quelles sont tes suggestions ?',
      timestamp: 'Mar, 10:20',
      read: true
    },
    {
      id: '503',
      senderId: '5',
      receiverId: '0',
      content: 'Je recommande d\'implémenter une authentification à deux facteurs pour renforcer la sécurité.',
      timestamp: 'Mar, 10:25',
      read: true
    },
    {
      id: '504',
      senderId: '5',
      receiverId: '0',
      content: 'Réunion demain à 14h pour discuter de la sécurité',
      timestamp: 'Mar, 15:30',
      read: true
    }
  ]
};
