export interface ChatMessage {
  id: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  message: string;
  timestamp: string;
}

export interface Ticket {
  id: string;
  title: string;
  category: 'Billing' | 'Technical Support' | 'General Inquiry';
  status: 'Open' | 'In Progress' | 'Closed';
  createdAt: string;
  updatedAt: string;
  user: {
    name: string;
    email: string;
  };
  description: string;
  chat: ChatMessage[];
}
