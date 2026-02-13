"use server";

import z from "zod";
import { redirect } from "next/navigation";

const loginSchema = z.object({
  email: z.string(),
  password: z.string(),
});

export const LoginSubmitAction = async (formData: { [x: string]: string }) => {
  const validateBody = loginSchema.safeParse(formData);
  if (!validateBody.success) {
    return {
      success: false,
      error: z.treeifyError(validateBody.error),
    };
  }

  /* Login user */
  redirect("/dashboard");
};
