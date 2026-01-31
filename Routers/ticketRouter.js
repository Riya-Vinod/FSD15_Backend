import express from "express";
import {
  createTicket,
  getAllTickets,
  getUserTickets,
  updateTicketState,
  deleteTicket,
  getTicketById,
  getTicketsByState,
} from "../Controller/ticketControler.js";

import { authMiddleware } from "../Middleware/authMiddleware.js";



const ticketRouter = express.Router();

/* User Routes */
ticketRouter.post("/create", authMiddleware, createTicket);
ticketRouter.get("/my-tickets", authMiddleware, getUserTickets);

/* Admin/Reviewer Routes */
ticketRouter.get("/all", authMiddleware, getAllTickets);
ticketRouter.put("/update/:id", authMiddleware, updateTicketState);

/* Extra */
ticketRouter.get("/:id", authMiddleware, getTicketById);
ticketRouter.get("/state/:state", authMiddleware, getTicketsByState);

/* Admin Only */
ticketRouter.delete("/delete/:id", authMiddleware, deleteTicket);

export default ticketRouter;