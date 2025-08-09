import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message is required").max(5000),
});

export type MessageInput = z.infer<typeof messageSchema>;
