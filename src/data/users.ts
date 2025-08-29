export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: string;
  bio?: string;
}

export const users: User[] = [
  {
    id: '1',
    name: 'Thomas Dupont',
    avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    status: 'online',
    bio: 'Développeur Front-end | Passionné de React et TypeScript'
  },
  {
    id: '2',
    name: 'Sophie Martin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    status: 'online',
    bio: 'Chef de projet UX/UI | Design thinking & expérience utilisateur'
  },
  {
    id: '3',
    name: 'Antoine Leroy',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    status: 'away',
    lastSeen: 'Il y a 30 min',
    bio: 'Développeur Backend | Expert Node.js'
  },
  {
    id: '4',
    name: 'Julie Dubois',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    status: 'offline',
    lastSeen: 'Hier à 20:35',
    bio: 'Designer mobile | Illustratrice freelance'
  },
  {
    id: '5',
    name: 'Maxime Petit',
    avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    status: 'online',
    bio: 'CTO | Spécialiste en cybersécurité'
  }
];

export const currentUser: User = {
  id: '0',
  name: 'Moi',
  avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
  status: 'online',
  bio: 'Développeur d\'applications | React Native enthusiast'
};
