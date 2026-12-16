import { useRef, useState } from "react";

import { passwordReset } from "@/api/customers/auth/passwordResets";

import type { PasswordResetFormData } from "@/features/customers/auth/schemas/passwordSchema";

export const usePasswordReset = () => {
  const isLocked = useRef(false);

  console.log(9999999);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submitPasswordReset = async (
    data: PasswordResetFormData,
  ): Promise<void> => {
    if (isLocked.current) return;

    isLocked.current = true;
    setIsSubmitting(true);

    try {
      await passwordReset(data);
      setIsSubmitted(true);
    } finally {
      isLocked.current = false;
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    isSubmitted,
    submitPasswordReset,
  };
};
