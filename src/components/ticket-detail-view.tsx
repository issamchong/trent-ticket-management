"use client";

import { useState, useEffect } from 'react';
import type { Ticket, ChatMessage } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TicketStatusBadge } from './ticket-status-badge';
import { TicketResponseForm } from './ticket-response-form';
import { format, formatDistanceToNow } from 'date-fns';
import { User, Tag, Calendar, Info, MessageSquare, Clock } from 'lucide-react';
import { Separator } from './ui/separator';

function FormattedDate({ dateString }: { dateString: string }) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    setFormattedDate(format(new Date(dateString), "PPP p"));
  }, [dateString]);

  if (!formattedDate) {
    return null; // Or a loading skeleton
  }

  return <>{formattedDate}</>;
}

function DetailItem({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: React.ReactNode }) {
  return (
    <div className="flex items-start text-sm">
      <Icon className="h-4 w-4 mr-3 mt-0.5 shrink-0 text-muted-foreground" />
      <div>
        <p className="font-medium text-muted-foreground">{label}</p>
        <div className="text-foreground">{value}</div>
      </div>
    </div>
  );
}

export function TicketDetailView({ ticket: initialTicket }: { ticket: Ticket }) {
  const [ticket, setTicket] = useState<Ticket>(initialTicket);

  const handleAddResponse = (newMessage: ChatMessage) => {
    setTicket(prevTicket => ({
      ...prevTicket,
      status: 'In Progress',
      chat: [...prevTicket.chat, newMessage],
      updatedAt: new Date().toISOString(),
    }));
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <div className="mb-4">
        <span className="text-sm text-muted-foreground">Ticket #{ticket.id}</span>
        <h1 className="text-3xl font-bold tracking-tight">{ticket.title}</h1>
      </div>
      
      <div className="grid gap-8 md:grid-cols-3">
        {/* Main content: Description and Chat */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Info className="h-5 w-5"/> Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80 whitespace-pre-wrap">{ticket.description}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5" /> Conversation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {ticket.chat.map((msg, index) => (
                <div key={msg.id} className="flex items-start gap-4">
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src={msg.author.avatarUrl} alt={msg.author.name} data-ai-hint="person avatar" />
                    <AvatarFallback>{msg.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 rounded-lg bg-secondary/50 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <p className="font-bold">{msg.author.name}</p>
                      <p className="text-muted-foreground">{formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}</p>
                    </div>
                    <p className="text-sm mt-1 whitespace-pre-wrap">{msg.message}</p>
                  </div>
                </div>
              ))}
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
              <Separator />
              <TicketResponseForm ticketId={ticket.id} onAddResponse={handleAddResponse} />
            </CardFooter>
          </Card>
        </div>
        
        {/* Sidebar: Details Card */}
        <div className="md:col-span-1 space-y-6">
           <Card>
            <CardHeader>
                <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="text-sm">
                    <p className="font-medium text-muted-foreground">Status</p>
                    <TicketStatusBadge status={ticket.status} />
                </div>
                <Separator/>
                <DetailItem icon={User} label="Submitter" value={`${ticket.user.name} (${ticket.user.email})`} />
                <DetailItem icon={Tag} label="Category" value={ticket.category} />
                <DetailItem icon={Calendar} label="Created" value={<FormattedDate dateString={ticket.createdAt} />} />
                <DetailItem icon={Clock} label="Last Updated" value={<FormattedDate dateString={ticket.updatedAt} />} />
            </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
