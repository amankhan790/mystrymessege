import { z } from "zod";

export const messegeSchema = z.object({
  messege: z
    .string()
    .min(10, "Messege must be atleast 10 character")
    .max(300, "Messege should not be more than 300 character"),
});
