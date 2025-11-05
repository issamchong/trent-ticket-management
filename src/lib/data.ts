import type { Ticket } from './types';

// This is a mock in-memory database.
// In a real application, this would be a database call.

const now = new Date();

let mockTickets: Ticket[] = [
  {
    id: 'TKT-001',
    title: 'Cannot access my account',
    category: 'Technical Support',
    status: 'Open',
    createdAt: new Date(new Date().setDate(now.getDate() - 2)).toISOString(),
    updatedAt: new Date(new Date().setDate(now.getDate() - 1)).toISOString(),
    user: {
      name: 'Alice Johnson',
      email: 'alice.j@example.com',
    },
    description: 'I am unable to log in to my account. I have tried resetting my password, but I am not receiving the password reset email. Please assist.',
    chat: [
      {
        id: 'msg-1',
        author: {
          name: 'Alice Johnson',
          avatarUrl: 'https://picsum.photos/seed/user1/100/100',
        },
        message: 'I am unable to log in to my account. I have tried resetting my password, but I am not receiving the password reset email. Please assist.',
        timestamp: new Date(new Date().setDate(now.getDate() - 2)).toISOString(),
      },
      {
        id: 'msg-2',
        author: {
          name: 'Support Agent',
          avatarUrl: 'https://picsum.photos/seed/agent1/100/100',
        },
        message: 'Hi Alice, I see you\'re having trouble. I\'m looking into your account now. Have you checked your spam folder for the reset email?',
        timestamp: new Date(new Date().setDate(now.getDate() - 1)).toISOString(),
      },
    ],
  },
  {
    id: 'TKT-002',
    title: 'Question about my recent invoice',
    category: 'Billing',
    status: 'In Progress',
    createdAt: new Date(new Date().setDate(now.getDate() - 5)).toISOString(),
    updatedAt: new Date().toISOString(),
    user: {
      name: 'Bob Williams',
      email: 'bob.w@example.com',
    },
    description: 'I was charged twice for my subscription this month. Can you please look into this and issue a refund for the extra charge?',
    chat: [
       {
        id: 'msg-3',
        author: {
          name: 'Bob Williams',
          avatarUrl: 'https://picsum.photos/seed/user2/100/100',
        },
        message: 'I was charged twice for my subscription this month. Can you please look into this and issue a refund for the extra charge?',
        timestamp: new Date(new Date().setDate(now.getDate() - 5)).toISOString(),
      },
       {
        id: 'msg-4',
        author: {
          name: 'Support Agent',
          avatarUrl: 'https://picsum.photos/seed/agent1/100/100',
        },
        message: 'Hello Bob, apologies for the inconvenience. I\'m reviewing your billing history now and will get back to you shortly.',
        timestamp: new Date().toISOString(),
      },
    ],
  },
  {
    id: 'TKT-003',
    title: 'Feature request: Dark mode',
    category: 'General Inquiry',
    status: 'Closed',
    createdAt: new Date(new Date().setDate(now.getDate() - 10)).toISOString(),
    updatedAt: new Date(new Date().setDate(now.getDate() - 8)).toISOString(),
    user: {
      name: 'Charlie Brown',
      email: 'charlie.b@example.com',
    },
    description: 'I love using your service, but my eyes would really appreciate a dark mode option, especially for late-night work sessions.',
    chat: [
      {
        id: 'msg-5',
        author: {
          name: 'Charlie Brown',
          avatarUrl: 'https://picsum.photos/seed/user3/100/100',
        },
        message: 'I love using your service, but my eyes would really appreciate a dark mode option, especially for late-night work sessions.',
        timestamp: new Date(new Date().setDate(now.getDate() - 10)).toISOString(),
      },
      {
        id: 'msg-6',
        author: {
          name: 'Support Agent',
          avatarUrl: 'https://picsum.photos/seed/agent1/100/100',
        },
        message: 'Hi Charlie, thanks for the feedback! Dark mode is a popular request, and I\'ve added your vote to our internal tracker. Our team is actively considering it for a future update.',
        timestamp: new Date(new Date().setDate(now.getDate() - 8)).toISOString(),
      },
    ],
  },
    {
    id: 'TKT-004',
    title: 'API integration help needed',
    category: 'Technical Support',
    status: 'In Progress',
    createdAt: new Date(new Date().setDate(now.getDate() - 1)).toISOString(),
    updatedAt: new Date(new Date().setDate(now.getDate() - 1)).toISOString(),
    user: {
      name: 'Diana Prince',
      email: 'diana.p@example.com',
    },
    description: 'I\'m trying to use your API to pull data into my application, but I\'m getting a 401 Unauthorized error. I have confirmed my API key is correct.',
    chat: [
      {
        id: 'msg-7',
        author: {
          name: 'Diana Prince',
          avatarUrl: 'https://picsum.photos/seed/user4/100/100',
        },
        message: 'I\'m trying to use your API to pull data into my application, but I\'m getting a 401 Unauthorized error. I have confirmed my API key is correct.',
        timestamp: new Date(new Date().setDate(now.getDate() - 1)).toISOString(),
      },
    ],
  },
];

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getTickets(): Promise<Ticket[]> {
  await delay(500);
  return JSON.parse(JSON.stringify(mockTickets));
}

export async function getTicketById(id: string): Promise<Ticket | undefined> {
  await delay(300);
  const ticket = mockTickets.find(ticket => ticket.id === id);
  return ticket ? JSON.parse(JSON.stringify(ticket)) : undefined;
}

export async function updateTicket(updatedTicket: Ticket): Promise<Ticket> {
  await delay(100);
  const index = mockTickets.findIndex(t => t.id === updatedTicket.id);
  if (index !== -1) {
    mockTickets[index] = updatedTicket;
  } else {
    // In a real app, you might throw an error or handle this case differently
    mockTickets.push(updatedTicket);
  }
  return JSON.parse(JSON.stringify(updatedTicket));
}
