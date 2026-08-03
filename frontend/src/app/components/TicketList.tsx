import TicketCard from "./TicketCard";
import { Ticket } from "@/types/ticket";

interface Props {
  tickets: Ticket[];
  onStatusChange: (id: number, status: string) => void;
}

const TicketList = ({ tickets, onStatusChange }: Props) => {
  if (!tickets.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 py-16">
        <div className="text-5xl">📭</div>

        <h3 className="mt-4 text-xl font-semibold text-gray-700">
          No Tickets Found
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Create your first support ticket to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default TicketList;
