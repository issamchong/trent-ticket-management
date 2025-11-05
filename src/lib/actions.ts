"use server";

import { revalidatePath } from 'next/cache';
import { getTicketById, updateTicket } from './data';
import type { Ticket, ChatMessage } from './types';

// A simple utility to simulate getting the current user.
// In a real app, this would come from your authentication system.
const getCurrentUser = () => ({
  name: 'Support Agent',
  avatarUrl: 'https://picsum.photos/seed/agent1/100/100',
});

export async function addResponse(
  ticketId: string, 
  prevState: any, 
  formData: FormData
) {
  const message = formData.get('message') as string;

  if (!message || message.trim().length === 0) {
    return { success: false, error: 'Message cannot be empty.' };
  }
  
  const currentUser = getCurrentUser();
  const ticket = await getTicketById(ticketId);

  if (!ticket) {
    return { success: false, error: 'Ticket not found.' };
  }

  const newChatMessage: ChatMessage = {
    id: `msg-${Date.now()}`,
    author: currentUser,
    message: message.trim(),
    timestamp: new Date().toISOString(),
  };

  const updatedTicket: Ticket = {
    ...ticket,
    chat: [...ticket.chat, newChatMessage],
    status: 'In Progress', // Assume responding puts it back in progress
    updatedAt: new Date().toISOString(),
  };

  try {
    // This would be a DB update call
    await updateTicket(updatedTicket);
    revalidatePath(`/ticket/${ticketId}`);
    return { success: true, error: null };
  } catch (e) {
    return { success: false, error: "Failed to save response." };
  }
}
