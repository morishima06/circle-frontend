import { useState } from "react";

import { updatePassword } from "@/api/customers/auth/passwordResets";
import type { PasswordUpdateFormData } from "@/features/customers/auth/schemas/passwordSchema";

export const usePasswordUpdate = (resetPasswordToken: string) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submitPasswordUpdate = async (data: PasswordUpdateFormData) => {
    if (!resetPasswordToken) return;

    setIsSubmitting(true);

    try {
      await updatePassword({
        ...data,
        resetPasswordToken,
      });

      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    isSubmitted,
    submitPasswordUpdate,
  };
};
