"use client";

import { useEffect, useState } from "react";

import TicketForm from "@/app/components/TicketForm";
import TicketList from "@/app/components/TicketList";
import StatusFilter from "@/app/components/StatusFilter";
import Loading from "@/app/components/Loading";
import Error from "@/app/components/Error";

import { ticketApi } from "@/app/services/ticketApi";
import { Ticket } from "@/types/ticket";

export default function HomePage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTickets = async () => {
    try {
      setLoading(true);
      const data = await ticketApi.getTickets();
      setTickets(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const handleCreateTicket = async (
    title: string,
    description: string,
    customer: string,
  ) => {
    try {
      await ticketApi.createTicket({
        title,
        description,
        customer,
      });

      loadTickets();
    } catch (err) {
      console.error(err);
      setError("Failed to create ticket.");
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await ticketApi.updateStatus(id, status);
      loadTickets();
    } catch (err) {
      console.error(err);
      setError("Failed to update ticket.");
    }
  };

  const filteredTickets =
    filter === "All"
      ? tickets
      : tickets.filter((ticket) => ticket.status === filter);

  const open = tickets.filter((t) => t.status === "Open").length;
  const progress = tickets.filter((t) => t.status === "In Progress").length;
  const resolved = tickets.filter((t) => t.status === "Resolved").length;

  return (
    <main className="min-h-screen bg-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 shadow-lg">
        <div className="mx-auto max-w-7xl px-8 py-10">
          <h1 className="text-4xl font-bold text-white">
            🎫 Support Ticket Dashboard
          </h1>

          <p className="mt-2 text-blue-100">
            Manage customer issues with AI priority suggestions.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-8 py-8">
        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Tickets"
            value={tickets.length}
            color="text-blue-600"
          />

          <StatCard title="Open" value={open} color="text-red-500" />

          <StatCard
            title="In Progress"
            value={progress}
            color="text-yellow-500"
          />

          <StatCard title="Resolved" value={resolved} color="text-green-600" />
        </div>

        {/* Main Layout */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Panel */}
          <div className="rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-6 text-xl font-bold text-slate-800">
              Create Ticket
            </h2>

            <TicketForm onSubmit={handleCreateTicket} />
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  Ticket List
                </h2>

                <p className="text-sm text-slate-500">
                  Total {filteredTickets.length} Tickets
                </p>
              </div>

              <StatusFilter value={filter} onChange={setFilter} />
            </div>

            {loading && <Loading />}

            {!loading && error && <Error message={error} />}

            {!loading && !error && (
              <TicketList
                tickets={filteredTickets}
                onStatusChange={handleStatusChange}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

interface StatProps {
  title: string;
  value: number;
  color: string;
}

function StatCard({ title, value, color }: StatProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
      <p className="text-sm font-medium text-slate-500">{title}</p>

      <h2 className={`mt-3 text-4xl font-bold ${color}`}>{value}</h2>
    </div>
  );
}
