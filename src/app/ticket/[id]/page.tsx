import { getTicketById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { TicketDetailView } from '@/components/ticket-detail-view';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props) {
  const ticket = await getTicketById(params.id);
  return {
    title: ticket ? `Ticket: ${ticket.title}` : 'Ticket Not Found',
  };
}

export default async function TicketPage({ params }: Props) {
  const ticket = await getTicketById(params.id);

  if (!ticket) {
    notFound();
  }

  return <TicketDetailView ticket={ticket} />;
}
