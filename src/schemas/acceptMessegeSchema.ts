import { email, z } from "zod";

export const acceptMessegeSchema = z.object({
  isAcceptingMessages: z.boolean(),
});
