import { useEffect, useState } from "react";

import { validatePasswordResetToken } from "@/api/customers/auth/passwordResets";

export const usePasswordToken = (resetPasswordToken?: string) => {
  const [isValidating, setIsValidating] = useState(false);
  const [isTokenValid, setIsTokenValid] = useState<boolean | null>(null);

  useEffect(() => {
    if (resetPasswordToken === undefined) return;

    if (!resetPasswordToken) {
      setIsTokenValid(false);
      return;
    }

    let isMounted = true;

    const validateToken = async () => {
      setIsValidating(true);
      setIsTokenValid(null);

      try {
        await validatePasswordResetToken(resetPasswordToken);

        if (isMounted) {
          setIsTokenValid(true);
        }
      } catch {
        if (isMounted) {
          setIsTokenValid(false);
        }
      } finally {
        if (isMounted) {
          setIsValidating(false);
        }
      }
    };

    validateToken();

    return () => {
      isMounted = false;
    };
  }, [resetPasswordToken]);

  return {
    isValidating,
    isTokenValid,
  };
};
