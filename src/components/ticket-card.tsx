import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import type { Ticket } from '@/lib/types';
import { TicketStatusBadge } from './ticket-status-badge';
import { formatDistanceToNow } from 'date-fns';
import { Tag, Clock, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TicketCard({ ticket, layout }: { ticket: Ticket; layout: 'grid' | 'list' }) {
  const timeAgo = formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true });

  const cardContent = (
    <>
      <CardHeader className={cn("pb-4", layout === 'list' && "p-4")}>
        <div className={cn("flex items-start justify-between gap-2", layout === 'list' && "flex-row-reverse")}>
          <TicketStatusBadge status={ticket.status} />
          <CardTitle className={cn("text-lg leading-tight line-clamp-2", layout === 'list' && "flex-1 text-base")}>{ticket.title}</CardTitle>
        </div>
        {layout === 'grid' && <CardDescription className="flex items-center gap-2 pt-1 text-xs">
          <Tag className="h-3 w-3" /> {ticket.category}
        </CardDescription>}
      </CardHeader>
      <CardContent className={cn(layout === 'list' && "p-4 pt-0 grid grid-cols-3 gap-4 text-xs")}>
        {layout === 'grid' ? (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-3 w-3" /> {ticket.user.name}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3" /> {timeAgo}
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Tag className="h-3 w-3" /> {ticket.category}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="h-3 w-3" /> {ticket.user.name}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-3 w-3" /> {timeAgo}
            </div>
          </>
        )}
      </CardContent>
    </>
  );

  return (
    <Link href={`/ticket/${ticket.id}`} className="block h-full">
      <Card className={cn("flex h-full flex-col transition-all hover:border-primary/50 hover:shadow-md", layout === 'list' && "flex-row items-center")}>
        {cardContent}
      </Card>
    </Link>
  );
}
