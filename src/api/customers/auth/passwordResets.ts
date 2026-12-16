import client from "@/lib/api/client";

import type {
  PasswordResetFormData,
  PasswordUpdateFormData,
} from "@/features/customers/auth/schemas/passwordSchema";

import type { PasswordResponse } from "@//types/customer/auth/password";

// パスワード再設定メール送信
export const passwordReset = async (
  data: PasswordResetFormData,
): Promise<PasswordResponse> => {
  const response = await client.post<PasswordResponse>(
    "/api/v1/customers/auth/password",
    {
      customer: data,
    },
  );

  return response.data;
};

// リセットトークン検証
export const validatePasswordResetToken = async (
  resetPasswordToken: string,
): Promise<PasswordResponse> => {
  const response = await client.get<PasswordResponse>(
    "/api/v1/customers/auth/password/validate",
    {
      params: {
        resetPasswordToken,
      },
    },
  );

  return response.data;
};

// パスワード更新
export const updatePassword = async (
  data: PasswordUpdateFormData & { resetPasswordToken: string },
): Promise<PasswordResponse> => {
  const response = await client.put<PasswordResponse>(
    "/api/v1/customers/auth/password",
    {
      customer: {
        resetPasswordToken: data.resetPasswordToken,
        password: data.password,
        passwordConfirmation: data.passwordConfirmation,
      },
    },
  );

  return response.data;
};
