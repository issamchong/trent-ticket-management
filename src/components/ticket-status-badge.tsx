import { cn } from "@/lib/utils";
import type { Ticket } from '@/lib/types';

export function TicketStatusBadge({ status }: { status: Ticket['status'] }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "h-2 w-2 shrink-0 rounded-full",
          status === 'Open' && "bg-primary",
          status === 'In Progress' && "bg-[hsl(var(--chart-4))]",
          status === 'Closed' && "bg-accent"
        )}
        aria-hidden="true"
      />
      <span className="text-xs font-medium">{status}</span>
    </div>
  );
}
