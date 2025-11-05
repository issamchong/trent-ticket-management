"use client";

import { useRef, useEffect } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { addResponse } from '@/lib/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { ChatMessage } from '@/lib/types';
import { Send, Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-[150px]">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" /> Send Response
        </>
      )}
    </Button>
  );
}

export function TicketResponseForm({ ticketId, onAddResponse }: { ticketId: string, onAddResponse: (msg: ChatMessage) => void }) {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [state, formAction] = useActionState(addResponse.bind(null, ticketId), null);

  useEffect(() => {
    if (state?.success) {
      const formData = new FormData(formRef.current!);
      const message = formData.get('message') as string;

      if(message) {
        // In a real app, you would get the current logged-in user from context/session.
        const optimisticMessage: ChatMessage = {
          id: `optimistic-${Date.now()}`,
          author: { name: 'Support Agent', avatarUrl: 'https://picsum.photos/seed/agent1/100/100' },
          message: message.trim(),
          timestamp: new Date().toISOString()
        };
        onAddResponse(optimisticMessage);
        formRef.current?.reset();
      }
    }
    if (state?.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
  }, [state, onAddResponse, toast]);

  return (
    <form ref={formRef} action={formAction} className="flex w-full flex-col gap-4">
      <Textarea name="message" placeholder="Type your response here..." required minLength={2} className="min-h-[100px]" />
      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
