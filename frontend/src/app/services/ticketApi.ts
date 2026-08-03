import axios from "axios";
import { Ticket } from "@/types/ticket";

const API = axios.create({
  baseURL: "http://localhost:3003/tickets",
});

export const ticketApi = {
  getTickets: async (): Promise<Ticket[]> => {
    const res = await API.get("/");
    return res.data;
  },

  createTicket: async (data: {
    title: string;
    description: string;
    customer: string;
  }) => {
    const res = await API.post("/", data);
    return res.data;
  },

  updateStatus: async (id: number, status: string): Promise<Ticket> => {
    const res = await API.patch(`/${id}`, {
      status,
    });

    return res.data;
  },
};
