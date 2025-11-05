"use client";

import { useState, useMemo } from 'react';
import type { Ticket } from '@/lib/types';
import { TicketCard } from './ticket-card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { List, Grip, Search, FileWarning } from 'lucide-react';

type SortKey = 'createdAt-desc' | 'createdAt-asc' | 'updatedAt-desc';

export function TicketDashboard({ initialTickets }: { initialTickets: Ticket[] }) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortKey, setSortKey] = useState<SortKey>('createdAt-desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const filteredAndSortedTickets = useMemo(() => {
    let result = initialTickets
      .filter(ticket => filterStatus === 'all' || ticket.status === filterStatus)
      .filter(ticket => filterCategory === 'all' || ticket.category === filterCategory)
      .filter(ticket => 
        ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.user.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

    result.sort((a, b) => {
      switch (sortKey) {
        case 'createdAt-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'updatedAt-desc':
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case 'createdAt-desc':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
    return result;
  }, [initialTickets, filterStatus, filterCategory, sortKey, searchTerm]);

  const categories = useMemo(() => ['all', ...Array.from(new Set(initialTickets.map(t => t.category)))], [initialTickets]);
  const statuses = useMemo(() => ['all', ...['Open', 'In Progress', 'Closed']], []);

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-8">Support Tickets</h1>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search..." 
            className="max-w-sm pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              {statuses.map(status => (
                <SelectItem key={status} value={status}>{status === 'all' ? 'All Statuses' : status}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category === 'all' ? 'All Categories' : category}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortKey} onValueChange={(value) => setSortKey(value as SortKey)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="createdAt-desc">Newest</SelectItem>
              <SelectItem value="createdAt-asc">Oldest</SelectItem>
              <SelectItem value="updatedAt-desc">Last Updated</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center rounded-md border bg-secondary p-1">
              <Button variant={layout === 'grid' ? 'secondary': 'ghost'} size="icon" className="h-8 w-8" onClick={() => setLayout('grid')}>
                  <Grip className="h-4 w-4" />
              </Button>
               <Button variant={layout === 'list' ? 'secondary': 'ghost'} size="icon" className="h-8 w-8" onClick={() => setLayout('list')}>
                  <List className="h-4 w-4" />
              </Button>
          </div>
        </div>
      </div>
      
      {filteredAndSortedTickets.length > 0 ? (
        <div className={layout === 'grid' ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-4"}>
          {filteredAndSortedTickets.map(ticket => (
            <TicketCard key={ticket.id} ticket={ticket} layout={layout} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card/50 p-12 text-center">
            <FileWarning className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Tickets Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              No tickets match your current filters. Try adjusting your search.
            </p>
        </div>
      )}
    </div>
  );
}
