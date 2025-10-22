import { projectSchema } from "@/schemas/project";
import z from "zod";

export async function createProject(unsafeDate: z.infer<typeof projectSchema>) {
  const data = projectSchema.safeParse(unsafeDate);

  if (!data.success) return { success: false };

  // Save to DB

  return { success: true };
}
