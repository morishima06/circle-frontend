import { z } from "zod";

// パスワード再設定
export const passwordResetSchema = z.object({
  email: z
    .string()
    .min(1, "メールアドレスを入力してください。")
    .email("メールアドレスの形式が正しくありません。"),
});

// パスワード更新
export const passwordUpdateSchema = z
  .object({
    password: z.string().min(8, "パスワードは8文字以上で入力してください。"),

    passwordConfirmation: z
      .string()
      .min(1, "確認用パスワードを入力してください。"),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "パスワードが一致しません。",
    path: ["passwordConfirmation"],
  });

// Form Data
export type PasswordResetFormData = z.infer<typeof passwordResetSchema>;

export type PasswordUpdateFormData = z.infer<typeof passwordUpdateSchema>;
