import { TicketDashboard } from '@/components/ticket-dashboard';
import { getTickets } from '@/lib/data';

export default async function Home() {
  const tickets = await getTickets();
  
  return (
    <div className="container mx-auto p-4 md:p-8">
      <TicketDashboard initialTickets={tickets} />
    </div>
  );
}
