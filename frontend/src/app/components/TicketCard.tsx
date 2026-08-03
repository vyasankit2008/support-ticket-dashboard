import { Ticket } from "@/types/ticket";

interface Props {
  ticket: Ticket;
  onStatusChange: (id: number, status: string) => void;
}

const priorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "high":
      return "bg-red-100 text-red-700";

    case "medium":
      return "bg-yellow-100 text-yellow-700";

    default:
      return "bg-green-100 text-green-700";
  }
};

const statusColor = (status: string) => {
  switch (status) {
    case "Open":
      return "bg-red-100 text-red-700";

    case "In Progress":
      return "bg-yellow-100 text-yellow-700";

    case "Resolved":
      return "bg-green-100 text-green-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
};

const TicketCard = ({ ticket, onStatusChange }: Props) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {ticket.title}
          </h3>

          <p className="mt-1 text-sm text-gray-500">Ticket #{ticket.id}</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityColor(
            ticket.priority,
          )}`}
        >
          {ticket.priority} Priority
        </span>
      </div>

      <p className="mt-5 text-gray-700 leading-7">{ticket.description}</p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Customer
          </p>

          <p className="mt-1 font-medium text-gray-800">{ticket.customer}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Created
          </p>

          <p className="mt-1 text-gray-700">
            {new Date(ticket.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Status
          </p>

          <span
            className={`mt-1 inline-flex rounded-full px-3 py-1 text-sm font-medium ${statusColor(
              ticket.status,
            )}`}
          >
            {ticket.status}
          </span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
        <span className="text-sm font-semibold text-slate-700">
          Update Status
        </span>

        <div className="relative">
          <select
            value={ticket.status}
            onChange={(e) => onStatusChange(ticket.id, e.target.value)}
            className="
        appearance-none
        rounded-lg
        border
        border-slate-300
        bg-white
        py-2
        pl-4
        pr-10
        text-sm
        font-medium
        text-slate-700
        shadow-sm
        outline-none
        transition
        hover:border-slate-400
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-100
      "
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            <svg
              className="h-4 w-4 text-slate-500"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
